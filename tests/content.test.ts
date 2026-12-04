import { afterAll, expect, test } from "bun:test";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { carregarApresentacao, carregarColecao, montarDoProjeto } from "../src/slides/content.ts";
import { gravarProjetoJson, type ProjetoJson } from "../src/slides/projeto.ts";
import type { Apresentacao } from "../src/slides/types.ts";
import { avancar, proximaParte, voltar } from "../src/web/app/navegacao.ts";
import { temas } from "../src/slides/themes/definicoes.ts";

/** Writes a project in a temporary folder and returns its presentation. */
function projeto(dados: ProjetoJson): Apresentacao {
  const dir = mkdtempSync(join(tmpdir(), "content-"));
  pastas.push(dir);
  gravarProjetoJson(dir, dados);
  return montarDoProjeto("aula-03", dir);
}
const pastas: string[] = [];
afterAll(() => pastas.forEach((p) => rmSync(p, { recursive: true, force: true })));

const aula: ProjetoJson = {
  titulo: "Título da aula",
  etiqueta: "Aula 03",
  tema: "editorial",
  slides: [
    { layout: "capa", titulo: "Abertura", fala: "Receba a turma." },
    { layout: "abertura", parte: "Primeira parte", titulo: "Primeira parte" },
    { layout: "lista", titulo: "Lista", itens: ["Um", "Dois"] },
    { tema: "poster", layout: "frase", parte: "Segunda parte", frase: "Uma frase" },
    { layout: "texto", titulo: "Texto livre", corpo: "Um parágrafo com **negrito**." },
    { layout: "nao-existe" },
  ],
};

test("resolve o tema de cada slide, as partes, os passos, o corpo e os avisos", () => {
  const a = projeto(aula);
  expect(a.titulo).toBe("Título da aula");
  expect(a.etiqueta).toBe("Aula 03");
  expect(a.slides.map((s) => s.tema)).toEqual(["editorial", "editorial", "editorial", "poster", "editorial", "editorial"]);
  expect(a.partes).toEqual(["Primeira parte", "Segunda parte"]);
  expect(a.slides.map((s) => s.parte)).toEqual([-1, 0, 0, 1, 1, 1]);
  expect(a.slides[0]!.fala).toBe("Receba a turma.");
  expect(a.slides[2]!.passos).toBe(2);
  expect(a.slides[2]!.avisos).toEqual([]);
  expect(a.slides[4]!.corpo).toBe("Um parágrafo com **negrito**.");
  expect(a.slides[5]!.avisos[0]).toContain("não tem o layout");
});

test("avisa quando falta um campo obrigatório e usa o tema do projeto sem outro tema", () => {
  const a = projeto({ tema: "dark", rotulos: { historia: "Caso" }, slides: [{ layout: "historia", titulo: "Só o título" }] });
  expect(a.slides[0]!.tema).toBe("dark");
  expect(a.slides[0]!.rotulo).toBe("Caso");
  expect(a.slides[0]!.avisos).toEqual(["Falta o campo cena", "Falta o campo licao"]);
});

test("avança item por item, volta e pula para a parte seguinte", () => {
  const a = projeto(aula);
  expect(avancar(a, { i: 2, p: 0 })).toEqual({ i: 2, p: 1 });
  expect(avancar(a, { i: 2, p: 2 })).toEqual({ i: 3, p: 0 });
  expect(voltar(a, { i: 3, p: 0 })).toEqual({ i: 2, p: 2 });
  expect(proximaParte(a, { i: 1, p: 0 })).toEqual({ i: 3, p: 0 });
});

test("todo exemplo de layout cumpre a estrutura do próprio tema", () => {
  for (const id of Object.keys(temas)) {
    const pasta = resolve(import.meta.dir, "../themes", id);
    expect(carregarColecao(pasta).apresentacoes).toHaveLength(1);
    const a = carregarApresentacao(pasta, id)!;
    expect(a.slides.filter((slide) => slide.continuacao?.pagina === 1)).toHaveLength(temas[id]!.layouts.length);
    expect(a.slides.flatMap((s) => s.avisos)).toEqual([]);
  }
});

const founders = resolve(import.meta.dir, "../../formacoes/founders/slides");

// Runs only inside the Promovaweb Hub, where the Founders slides live next to this repository.
test.skipIf(!existsSync(founders))("carrega cada encontro do Founders, um projeto por encontro, sem avisos de estrutura", () => {
  for (let n = 1; n <= 16; n++) {
    const colecao = carregarColecao(resolve(founders, `encontro-${String(n).padStart(2, "0")}`));
    expect(colecao.apresentacoes).toHaveLength(1);
    expect(colecao.apresentacoes[0]!.avisos).toBe(0);
  }
  const aula1 = carregarApresentacao(resolve(founders, "encontro-01"), "encontro-01")!;
  // Whiteboards created during a class do not count: they come and go with the encontro.
  // Count source slides: a long list becomes continuation pages (spec 0010).
  expect(aula1.slides.filter((s) => s.layout !== "lousa" && (s.continuacao?.pagina ?? 1) === 1)).toHaveLength(22);
  expect(aula1.partes).toHaveLength(5);
  expect(carregarApresentacao(resolve(founders, "encontro-16"), "encontro-16")!.slides.at(-1)!.rotulo).toBe("Fechamento");
});
