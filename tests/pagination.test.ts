/** Tests pagination, its navigation boundaries and persisted drawings through the presentation server. */
import { afterEach, beforeEach, expect, test } from "bun:test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { montarDoProjeto } from "../src/slides/content.ts";
import { diagnoseSlides } from "../src/slides/doctor.ts";
import { gravarProjetoJson, lerProjetoJson } from "../src/slides/projeto.ts";
import { temas } from "../src/slides/themes/definicoes.ts";
import { tamanhos } from "../src/slides/themes/tipos.ts";
import type { Apresentacao, Desenhos, Estado } from "../src/slides/types.ts";
import { avancar, voltar } from "../src/web/app/navegacao.ts";
import { startServer } from "../src/web/server.ts";

const fixture = "test-pagination";
let dir: string;

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "slidesfy-pagination-"));
  temas[fixture] = {
    id: fixture, nome: "Test", proporcoes: ["16:9"], tamanhos,
    descricao: "", aparencia: "", quandoUsar: [], cuidados: [], roteiro: [],
    layouts: [{
      nome: "topics", descricao: "", quandoUsar: "", exemplo: {},
      campos: [
        { nome: "titulo", tipo: "texto", obrigatorio: true, descricao: "" },
        { nome: "itens", tipo: "lista", porPagina: 2, passos: true, descricao: "" },
        { nome: "cartoes", tipo: "objetos", porPagina: 1, descricao: "" },
        { nome: "coluna", tipo: "lista", porPagina: 2, repetirPrimeiro: true, descricao: "" },
        { nome: "notas", tipo: "lista", descricao: "" },
      ],
    }],
  };
});

afterEach(() => {
  delete temas[fixture];
  rmSync(dir, { recursive: true, force: true });
});

test.each([
  { count: 5, limit: 4, sizes: [3, 2], offsets: [0, 3] },
  { count: 3, limit: 2, sizes: [2, 1], offsets: [0, 2] },
  { count: 9, limit: 4, sizes: [3, 3, 3], offsets: [0, 3, 6] },
  { count: 10, limit: 4, sizes: [4, 3, 3], offsets: [0, 4, 7] },
])("balances $count items with a page limit of $limit", ({ count, limit, sizes, offsets }) => {
  const field = temas[fixture]!.layouts[0]!.campos.find(({ nome }) => nome === "itens")!;
  field.porPagina = limit;
  const items = Array.from({ length: count }, (_, index) => String(index + 1));
  gravarProjetoJson(dir, { tema: fixture, slides: [{ layout: "topics", titulo: "Passos", itens: items }] });

  const pages = montarDoProjeto(basename(dir), dir).slides;
  const pageItems = pages.map((slide) => slide.campos.itens as string[]);
  expect(pageItems.map((items) => items.length)).toEqual([...sizes]);
  expect(pageItems.flat()).toEqual(items);
  expect(pages.map((slide) => slide.itemOffsets?.itens)).toEqual([...offsets]);
});

test("slices arrays by field, preserves the part and fields, and resets steps per page", () => {
  gravarProjetoJson(dir, { titulo: "Curso", tema: fixture, slides: [
    { layout: "lousa", fala: "Introdução" },
    { layout: "topics", titulo: "Passos", rotulo: "Tutorial", parte: "Ferramenta", fala: "Explique a ordem", corpo: "Apoio",
      itens: ["A", "B", "C", "D", "E"], cartoes: [{ texto: "A" }],
      coluna: ["Cabeçalho", "A", "B"], notas: ["X", "Y", "Z"] },
    { layout: "lousa", fala: "Esboço" },
  ] });
  const presentation = montarDoProjeto(basename(dir), dir);
  expect(presentation.slides.map((slide) => slide.continuacao)).toEqual([
    { pagina: 1, total: 1, origem: 0 },
    { pagina: 1, total: 3, origem: 1 }, { pagina: 2, total: 3, origem: 1 }, { pagina: 3, total: 3, origem: 1 },
    { pagina: 1, total: 1, origem: 2 },
  ]);
  const pages = presentation.slides.slice(1, 4);
  expect(pages.map((slide) => slide.campos.itens)).toEqual([["A", "B"], ["C", "D"], ["E"]]);
  expect(pages.map((slide) => slide.campos.cartoes)).toEqual([[{ texto: "A" }], [], []]);
  expect(pages.map((slide) => slide.campos.coluna)).toEqual([["Cabeçalho", "A"], ["Cabeçalho", "B"], ["Cabeçalho"]]);
  expect(pages.map((slide) => slide.itemOffsets)).toEqual([
    { itens: 0, cartoes: 0, coluna: 0 }, { itens: 2, cartoes: 1, coluna: 1 }, { itens: 4, cartoes: 1, coluna: 2 },
  ]);
  for (const page of pages) {
    expect(page).toMatchObject({ parte: 0, rotulo: "Tutorial", corpo: "Apoio", campos: { titulo: "Passos", notas: ["X", "Y", "Z"] } });
  }
  expect(presentation.partes).toEqual(["Ferramenta"]);
  expect(pages.map((slide) => slide.fala)).toEqual(["Explique a ordem", "", ""]);
  expect(pages.map((slide) => slide.passos)).toEqual([2, 2, 1]);
  expect(avancar(presentation, { i: 1, p: 2 })).toEqual({ i: 2, p: 0 });
  expect(voltar(presentation, { i: 2, p: 0 })).toEqual({ i: 1, p: 2 });
  const report = diagnoseSlides(dir).presentations[0]!;
  expect(report.slidePages).toEqual([{ slide: 1, pages: 1, layout: "lousa" }, { slide: 2, pages: 3, layout: "topics" }, { slide: 3, pages: 1, layout: "lousa" }]);
  expect(report.issues).toEqual([]);
});

test("balances items below a repeated heading across pages required by another field", () => {
  const field = temas[fixture]!.layouts[0]!.campos.find(({ nome }) => nome === "coluna")!;
  field.porPagina = 4;
  gravarProjetoJson(dir, { tema: fixture, slides: [{
    layout: "topics", titulo: "Passos", cartoes: [{ texto: "A" }, { texto: "B" }, { texto: "C" }],
    coluna: ["Cabeçalho", "A", "B", "C", "D", "E"],
  }] });

  const pages = montarDoProjeto(basename(dir), dir).slides;
  expect(pages.map((slide) => slide.campos.coluna)).toEqual([
    ["Cabeçalho", "A", "B"], ["Cabeçalho", "C", "D"], ["Cabeçalho", "E"],
  ]);
  expect(pages.map((slide) => slide.itemOffsets?.coluna)).toEqual([0, 2, 4]);
});

test("changelog section titles open parts and explicit part labels take precedence", () => {
  gravarProjetoJson(dir, { titulo: "Release", tema: "changelog", slides: [
    { layout: "lousa" }, { layout: "secao", titulo: "Mudanças" }, { layout: "lousa" },
    { layout: "secao", titulo: "Outro título", parte: "Testes" }, { layout: "lousa" },
    { layout: "secao", titulo: "Instalação" },
  ] });
  const presentation = montarDoProjeto(basename(dir), dir);
  expect(presentation.partes).toEqual(["Mudanças", "Testes", "Instalação"]);
  expect(presentation.slides.map((slide) => slide.parte)).toEqual([-1, 0, 0, 1, 1, 2]);
});

/** Sets distinct page limits so ratio switching tests can exercise an actual page break. */
function writeRatioProject() {
  const theme = temas[fixture]!;
  theme.proporcoes = ["16:9", "6:5"];
  const field = theme.layouts[0]!.campos.find(({ nome }) => nome === "itens")!;
  field.porPagina = { "16:9": 4, "6:5": 5 };
  gravarProjetoJson(dir, { tema: fixture, proporcao: "16:9", slides: [
    { layout: "topics", titulo: "Passos", itens: ["A", "B", "C", "D", "E"] }, { layout: "lousa" },
  ] });
}

test("a layout can set a different page limit for each ratio", () => {
  writeRatioProject();
  const id = basename(dir);
  expect(montarDoProjeto(id, dir, "16:9").slides.map(({ passos }) => passos)).toEqual([3, 2, 0]);
  expect(montarDoProjeto(id, dir, "6:5").slides.map(({ passos }) => passos)).toEqual([5, 0]);
});

interface ServerMessage {
  tipo: string;
  i?: number;
  p?: number;
  desenhos?: Desenhos;
  s?: number;
  apresentacao?: Apresentacao;
  estado?: Estado;
}

/** Waits for a message from the presentation's WebSocket channel. */
function message(socket: WebSocket, type: string): Promise<ServerMessage> {
  return new Promise((resolve) => {
    function next(event: MessageEvent) {
      const data = JSON.parse(event.data);
      if (data.tipo !== type) return;
      socket.removeEventListener("message", next);
      resolve(data);
    }
    socket.addEventListener("message", next);
  });
}

test("the ratio endpoint saves the project and broadcasts the remapped position to both windows", async () => {
  writeRatioProject();
  const id = basename(dir);
  const server = startServer({ dir, port: 0 });
  const ws = new URL(`/ws?a=${encodeURIComponent(id)}`, server.url.replace("http:", "ws:"));
  const sender = new WebSocket(ws);
  const receiver = new WebSocket(ws);
  const endpoint = new URL(`/api/apresentacoes/${id}/proporcao`, server.url);
  const post = (proporcao: string) => fetch(endpoint, {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ proporcao }),
  });
  try {
    await Promise.all([message(sender, "desenhos"), message(receiver, "desenhos")]);
    const moved = message(receiver, "vai");
    sender.send(JSON.stringify({ tipo: "vai", i: 1, p: 1 }));
    expect(await moved).toMatchObject({ i: 1, p: 1 });
    const drawn = message(receiver, "traco");
    const traco = { id: "pending", pontos: [1, 2, 3, 4] };
    sender.send(JSON.stringify({ tipo: "traco", s: 1, traco }));
    await drawn;

    expect((await post("1:1")).status).toBe(400);
    expect((await post("4:3")).status).toBe(400);
    const updates = [message(sender, "proporcao"), message(receiver, "proporcao")];
    const response = await post("6:5");
    expect(response.status).toBe(200);
    for (const update of await Promise.all(updates)) {
      expect(update.estado).toEqual({ i: 0, p: 4 });
      expect(update.apresentacao).toMatchObject({ tema: fixture, proporcao: "6:5" });
      expect(update.apresentacao?.slides.map(({ proporcao }) => proporcao)).toEqual(["6:5", "6:5"]);
    }
    expect(lerProjetoJson(dir)).toMatchObject({ tema: fixture, proporcao: "6:5", slides: [
      { anotacoes: [{ ...traco, pagina: 2 }] }, { layout: "lousa" },
    ] });
    const late = new WebSocket(ws);
    try {
      expect(await message(late, "vai")).toMatchObject({ i: 0, p: 4 });
    } finally {
      late.close();
    }
  } finally {
    sender.close();
    receiver.close();
    server.stop();
  }
});

test("saves and reloads continuation drawings and maps whiteboard actions to source slides", async () => {
  const legacy = { id: "older", pontos: [1, 1, 2, 2] };
  const first = { id: "first", pontos: [3, 3, 4, 4] };
  const second = { id: "second", pontos: [5, 5, 6, 6] };
  gravarProjetoJson(dir, { tema: fixture, slides: [
    { layout: "topics", titulo: "Paginação", itens: ["A", "B", "C", "D", "E"], anotacoes: [legacy] },
    { layout: "lousa" },
  ] });
  const server = startServer({ dir, port: 0 });
  const id = basename(dir);
  const url = new URL(`/ws?a=${encodeURIComponent(id)}`, server.url.replace("http:", "ws:"));
  const sender = new WebSocket(url);
  const receiver = new WebSocket(url);
  try {
    const [, snapshot] = await Promise.all([message(sender, "desenhos"), message(receiver, "desenhos")]);
    expect(snapshot.desenhos).toEqual({ 0: [legacy] });
    const send = async (data: { tipo: string; s: number; [key: string]: unknown }) => {
      const update = message(receiver, data.tipo);
      sender.send(JSON.stringify(data));
      expect((await update).s).toBe(data.s);
    };
    await send({ tipo: "traco", s: 0, traco: first });
    await send({ tipo: "traco", s: 1, traco: { ...second, pagina: 9 } });
    await send({ tipo: "apaga", s: 1, id: first.id });
    const endpoint = new URL(`/api/apresentacoes/${id}/lousas`, server.url);
    const inserted = await fetch(endpoint, { method: "POST", body: JSON.stringify({ depois: 1 }) });
    expect(await inserted.json()).toEqual({ indice: 3 });
    expect(lerProjetoJson(dir)!.slides.map((slide) => slide.layout)).toEqual(["topics", "lousa", "lousa"]);
    expect(lerProjetoJson(dir)!.slides[0]!.anotacoes).toEqual([legacy, first, { ...second, pagina: 2 }]);
    expect((await fetch(`${endpoint}/3`, { method: "DELETE" })).status).toBe(200);
    await send({ tipo: "limpa", s: 0 });
  } finally {
    sender.close();
    receiver.close();
    server.stop();
  }
  expect(lerProjetoJson(dir)!.slides[0]!.anotacoes).toEqual([{ ...second, pagina: 2 }]);
  expect(montarDoProjeto(id, dir).slides.map((slide) => slide.anotacoes)).toEqual([undefined, [{ ...second, pagina: 2 }], undefined, undefined]);
});
