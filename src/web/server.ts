/**
 * Presentation server of Slidesfy: serves the React app (library, audience window,
 * presenter panel and print view), the presentation API, brand files, media from the
 * presentation folders and the WebSocket channel that keeps every window in sync.
 */
import { existsSync, watch } from "node:fs";
import { resolve } from "node:path";
import { projectFile, resolveMedia } from "../slides/media.ts";
import type { ServerWebSocket } from "bun";
import pagina from "./app/index.html";
import { arquivosDeSlides, carregarApresentacao, carregarColecao, listarPastas, pastaDaApresentacao } from "../slides/content.ts";
import { gravarLousa, inserirLousa, LAYOUT_LOUSA, lerLousa } from "../slides/lousa.ts";
import { temas } from "../slides/themes/definicoes.ts";
import type { Desenhos, Estado, FerramentaDeTraco, Traco } from "../slides/types.ts";

/** Tools accepted in a stroke message. */
const ferramentas = new Set<FerramentaDeTraco>(["caneta", "marcador", "seta", "circulo", "retangulo", "check", "xis", "texto"]);

/** Fonts embedded in the binary. Logos and colors come from the project, in slidesfy.toml. */
import manropeFont from "../../brand/fonts/manrope-latin.woff2" with { type: "file" };
import interFont from "../../brand/fonts/inter-latin.woff2" with { type: "file" };

const marca: Record<string, string> = {
  "manrope.woff2": manropeFont,
  "inter.woff2": interFont,
};

/** Port of the presentation server. Slidesfy serves one project at a time, always on the same address. */
export const DEFAULT_PORT = 4321;

/** Options for {@link startServer}. */
export interface ServerOptions {
  /** Slides directory: holds `slidesfy.toml` and the Markdown presentations. */
  dir: string;
  /** TCP port. Defaults to 4321: Slidesfy serves one project at a time. */
  port?: number;
  /** Enables Bun hot reload. Only accepts the `localhost` host name. */
  dev?: boolean;
}

/** A running presentation server. */
export interface RunningServer {
  dir: string;
  port: number;
  /** Local URL of the library page. */
  url: string;
  title: string;
  presentations: number;
  /** Stops the HTTP server and the file watcher. */
  stop: () => void;
}

/** Thrown when the directory has no presentation to serve. */
export class NoPresentationsError extends Error {}

/**
 * Starts the presentation server for a slides directory: library, audience window,
 * presenter panel, print view, WebSocket sync and live reload when Markdown changes.
 * Accepts any host name, so the panel opens by IP, machine name or Tailscale.
 */
export function startServer(options: ServerOptions): RunningServer {
  const pasta = resolve(options.dir);
  if (!existsSync(pasta) || listarPastas(pasta).length === 0) {
    throw new NoPresentationsError(`No presentation in ${pasta}. Slidesfy looks for Markdown files with frontmatter in the directory and its subdirectories.`);
  }
  /** Posição de cada apresentação, guardada para a janela que abre depois já entrar no slide certo. */
  const estados = new Map<string, Estado>();
  /** Desenhos de cada apresentação, por slide, guardados enquanto o servidor roda. */
  const desenhos = new Map<string, Desenhos>();
  type Conexao = ServerWebSocket<{ id: string }>;

  /** Whiteboard slides of a presentation: slide index to file, board size and background. */
  function lousasDe(id: string) {
    const lousas = new Map<number, { arquivo: string; largura: number; altura: number; fundo: string }>();
    const apresentacao = carregarApresentacao(pasta, id);
    const base = pastaDaApresentacao(pasta, id);
    if (!apresentacao || !base) return lousas;
    apresentacao.slides.forEach((slide, i) => {
      const nome = String(slide.campos["lousa"] ?? "");
      if (slide.layout !== LAYOUT_LOUSA || !nome) return;
      const arquivo = resolve(base, nome);
      if (!arquivo.startsWith(resolve(base) + "/")) return;
      const def = temas[slide.tema];
      lousas.set(i, { arquivo, largura: def?.largura ?? 1920, altura: def?.altura ?? 1080, fundo: String(slide.campos["fundo"] ?? "preto") });
    });
    return lousas;
  }

  /** Loads the saved strokes of each whiteboard that has no drawing in memory yet. */
  function carregarLousas(id: string) {
    const daApresentacao = desenhos.get(id) ?? {};
    for (const [i, lousa] of lousasDe(id)) if (daApresentacao[i] === undefined) daApresentacao[i] = lerLousa(lousa.arquivo);
    desenhos.set(id, daApresentacao);
  }

  /** Saves a whiteboard to disk a moment after the last stroke, so a moving pen writes the file once. */
  const gravacoes = new Map<string, ReturnType<typeof setTimeout>>();
  function salvarLousa(id: string, s: number) {
    const chave = `${id}:${s}`;
    clearTimeout(gravacoes.get(chave));
    gravacoes.set(chave, setTimeout(() => {
      gravacoes.delete(chave);
      const lousa = lousasDe(id).get(s);
      if (lousa) gravarLousa(lousa.arquivo, desenhos.get(id)?.[s] ?? [], lousa.largura, lousa.altura, lousa.fundo);
    }, 300));
  }

  /** Confere se a mensagem traz um traço válido: identificador curto e pontos numéricos em pares. */
  function tracoValido(traco: unknown): traco is Traco {
    const t = traco as Traco;
    return !!t && typeof t.id === "string" && t.id.length <= 64 && Array.isArray(t.pontos) && t.pontos.length % 2 === 0
      && t.pontos.length <= 20_000 && t.pontos.every((n) => typeof n === "number" && Number.isFinite(n))
      && (t.ferramenta === undefined || ferramentas.has(t.ferramenta))
      && (t.cor === undefined || (typeof t.cor === "string" && /^#[0-9a-f]{3,8}$/i.test(t.cor)))
      && (t.espessura === undefined || (typeof t.espessura === "number" && t.espessura > 0 && t.espessura <= 80))
      && (t.texto === undefined || (typeof t.texto === "string" && t.texto.length <= 500));
  }

  const servidor = Bun.serve<{ id: string }, never>({
    port: options.port ?? DEFAULT_PORT,
    hostname: "0.0.0.0",
    development: options.dev ?? false,
    routes: {
      "/": pagina,
      // Addresses from 0.1.0 (/a/<id>/...) move to /<id>/....
      "/a/*": (pedido: Request) => Response.redirect(new URL(pedido.url).pathname.slice(2) + new URL(pedido.url).search, 301),
      "/:id": pagina,
      "/:id/painel": pagina,
      "/:id/imprimir": pagina,
      "/api/colecao": () => Response.json(carregarColecao(pasta)),
      "/api/apresentacoes/:id": (pedido: Bun.BunRequest<"/api/apresentacoes/:id">) => {
        const apresentacao = carregarApresentacao(pasta, pedido.params.id);
        return apresentacao ? Response.json(apresentacao) : Response.json({ erro: "Apresentação não encontrada" }, { status: 404 });
      },
      "/api/apresentacoes/:id/lousas": {
        // Inserts a whiteboard after the slide `depois` and moves the drawings of the next slides one place ahead.
        POST: async (pedido: Bun.BunRequest<"/api/apresentacoes/:id/lousas">) => {
          const id = pedido.params.id;
          const base = pastaDaApresentacao(pasta, id);
          const apresentacao = carregarApresentacao(pasta, id);
          if (!base || !apresentacao) return Response.json({ erro: "Apresentação não encontrada" }, { status: 404 });
          const corpo = (await pedido.json().catch(() => ({}))) as { depois?: unknown };
          const depois = Number.isInteger(corpo.depois) ? Math.max(-1, Math.min(Number(corpo.depois), apresentacao.slides.length - 1)) : apresentacao.slides.length - 1;
          const def = temas[apresentacao.slides[Math.max(0, depois)]?.tema ?? ""];
          try {
            const { indice, lousa } = inserirLousa(arquivosDeSlides(base), base, depois, def?.largura ?? 1920, def?.altura ?? 1080);
            const antigos = desenhos.get(id) ?? {};
            const novos: Desenhos = {};
            for (const [k, tracos] of Object.entries(antigos)) novos[Number(k) >= indice ? Number(k) + 1 : Number(k)] = tracos;
            novos[indice] = [];
            desenhos.set(id, novos);
            servidor.publish(id, JSON.stringify({ tipo: "desenhos", desenhos: novos }));
            return Response.json({ indice, lousa });
          } catch (erro) {
            return Response.json({ erro: (erro as Error).message }, { status: 500 });
          }
        },
      },
      "/arquivos/:id/*": (pedido: Bun.BunRequest<"/arquivos/:id/*">) => {
        // Media named by a slide: presentation folder, project root, assets/images, assets/videos.
        const base = pastaDaApresentacao(pasta, pedido.params.id);
        const relativo = decodeURIComponent(new URL(pedido.url).pathname.split("/").slice(3).join("/"));
        const arquivo = base ? resolveMedia(pasta, base, relativo) : null;
        return arquivo ? new Response(Bun.file(arquivo)) : new Response("Não encontrado", { status: 404 });
      },
      "/projeto/*": (pedido: Request) => {
        // Project files referenced by slidesfy.toml, such as the logos in assets/brand.
        const relativo = decodeURIComponent(new URL(pedido.url).pathname.slice("/projeto/".length));
        const arquivo = projectFile(pasta, relativo);
        return arquivo ? new Response(Bun.file(arquivo)) : new Response("Não encontrado", { status: 404 });
      },
      "/marca/:arquivo": (pedido: Bun.BunRequest<"/marca/:arquivo">) => {
        const caminho = marca[pedido.params.arquivo];
        return caminho ? new Response(Bun.file(caminho)) : new Response("Não encontrado", { status: 404 });
      },
    },
    fetch(pedido, srv) {
      const url = new URL(pedido.url);
      if (url.pathname === "/ws") {
        const id = url.searchParams.get("a") ?? "";
        if (srv.upgrade(pedido, { data: { id } })) return undefined;
        return new Response("Conexão recusada", { status: 400 });
      }
      return new Response("Não encontrado", { status: 404 });
    },
    websocket: {
      open(ws: Conexao) {
        ws.subscribe(ws.data.id);
        ws.send(JSON.stringify({ tipo: "vai", ...(estados.get(ws.data.id) ?? { i: 0, p: 0 }) }));
        carregarLousas(ws.data.id);
        ws.send(JSON.stringify({ tipo: "desenhos", desenhos: desenhos.get(ws.data.id) ?? {} }));
      },
      message(ws: Conexao, mensagem) {
        try {
          const dados = JSON.parse(String(mensagem));
          // Laser and magnifier pass through without being stored: they live while the mouse is pressed.
          if (dados.tipo === "ponteiro") {
            const p = dados.ponteiro;
            const valido = p === null || (p && (p.modo === "laser" || p.modo === "lupa") && Number.isFinite(p.x) && Number.isFinite(p.y));
            if (valido) ws.publish(ws.data.id, JSON.stringify({ tipo: "ponteiro", ponteiro: p ? { modo: p.modo, x: p.x, y: p.y } : null }));
            return;
          }
          if (dados.tipo === "vai" && Number.isInteger(dados.i) && Number.isInteger(dados.p)) {
            estados.set(ws.data.id, { i: dados.i, p: dados.p });
            ws.publish(ws.data.id, JSON.stringify({ tipo: "vai", i: dados.i, p: dados.p }));
            return;
          }
          if (!Number.isInteger(dados.s) || dados.s < 0) return;
          const daApresentacao = desenhos.get(ws.data.id) ?? {};
          desenhos.set(ws.data.id, daApresentacao);
          if (dados.tipo === "traco" && tracoValido(dados.traco)) {
            // Atualiza o traço que já existe (o mouse ainda está se movendo) ou acrescenta um novo.
            const tracos = (daApresentacao[dados.s] ??= []);
            const k = tracos.findIndex((t) => t.id === dados.traco.id);
            const { id, pontos, ferramenta, cor, espessura, texto } = dados.traco as Traco;
            const traco: Traco = { id, pontos, ferramenta, cor, espessura, texto };
            if (k >= 0) tracos[k] = traco;
            else tracos.push(traco);
            ws.publish(ws.data.id, JSON.stringify({ tipo: "traco", s: dados.s, traco }));
            salvarLousa(ws.data.id, dados.s);
          } else if (dados.tipo === "apaga" && typeof dados.id === "string") {
            // Eraser: removes one stroke of the slide.
            daApresentacao[dados.s] = (daApresentacao[dados.s] ?? []).filter((t) => t.id !== dados.id);
            ws.publish(ws.data.id, JSON.stringify({ tipo: "apaga", s: dados.s, id: dados.id }));
            salvarLousa(ws.data.id, dados.s);
          } else if (dados.tipo === "limpa") {
            delete daApresentacao[dados.s];
            ws.publish(ws.data.id, JSON.stringify({ tipo: "limpa", s: dados.s }));
            salvarLousa(ws.data.id, dados.s);
          }
        } catch {
          // Mensagem fora do formato é ignorada.
        }
      },
    },
  });

  /** Avisa as janelas abertas quando um conteudo.md ou o slidesfy.toml muda, para lerem o conteúdo de novo. */
  let aviso: ReturnType<typeof setTimeout> | undefined;
  const observador = watch(pasta, { recursive: true }, (_evento, arquivo) => {
    // Markdown, settings and whiteboard files: a saved whiteboard refreshes thumbnails and print.
    if (!arquivo || !/\.(md|toml|svg)$/.test(String(arquivo))) return;
    clearTimeout(aviso);
    aviso = setTimeout(() => {
      for (const { id } of listarPastas(pasta)) servidor.publish(id, JSON.stringify({ tipo: "conteudo" }));
    }, 120);
  });

  const colecao = carregarColecao(pasta);
  return {
    dir: pasta,
    port: servidor.port ?? 0,
    url: `http://localhost:${servidor.port}/`,
    title: colecao.titulo,
    presentations: colecao.apresentacoes.length,
    stop: () => {
      observador.close();
      servidor.stop(true);
    },
  };
}
