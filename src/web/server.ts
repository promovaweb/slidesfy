/**
 * Presentation server of Slidesfy: serves the React app (library, audience window,
 * presenter panel and print view), the presentation API, brand files, media from the
 * presentation folders and the WebSocket channel that keeps every window in sync.
 */
import { existsSync, watch } from "node:fs";
import { basename, relative, resolve, sep } from "node:path";
import { AppError } from "../app/errors.ts";
import { ExitCode } from "../app/exit-codes.ts";
import { browserInstallCommand, exportSlides, findExportDownload } from "../slides/export.ts";
import { projectFile, resolveMedia } from "../slides/media.ts";
import type { ServerWebSocket } from "bun";
import pagina from "./app/index.html";
import { carregarApresentacao, carregarColecao, listarPastas, pastaDaApresentacao } from "../slides/content.ts";
import { FALA_DA_LOUSA, FUNDO_PADRAO_DA_LOUSA, LAYOUT_LOUSA } from "../slides/lousa.ts";
import { ARQUIVO_DO_PROJETO, gravarProjetoJson, lerProjetoJson, type ProjetoJson } from "../slides/projeto.ts";
import { temas } from "../slides/themes/definicoes.ts";
import type { Desenhos, Estado, FerramentaDeTraco, Traco } from "../slides/types.ts";

/** Tools accepted in a stroke message. */
const ferramentas = new Set<FerramentaDeTraco>(["caneta", "marcador", "seta", "circulo", "retangulo", "check", "xis", "texto"]);

/** Fonts embedded in the binary. Logos and colors come from the project, in slidesfy.json. */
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
  /** Project directory with slidesfy.json, or a directory whose subdirectories are projects. */
  dir: string;
  /** TCP port. Defaults to 4321: Slidesfy serves one project at a time. */
  port?: number;
  /** Enables Bun hot reload. Only accepts the `localhost` host name. */
  dev?: boolean;
  /** Loopback server for static rendering, without write routes or file watchers. */
  renderOnly?: boolean;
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
  if (!existsSync(pasta)) {
    throw new NoPresentationsError(`No presentation in ${pasta}. Slidesfy looks for slidesfy.json in the directory or in its subdirectories; run slidesfy init to start a project.`);
  }
  const colecao = carregarColecao(pasta);
  if (!colecao.apresentacoes.length) throw new NoPresentationsError(`No presentation in ${pasta}. Slidesfy looks for slidesfy.json in the directory or in its subdirectories; run slidesfy init to start a project.`);
  /** Posição de cada apresentação, guardada para a janela que abre depois já entrar no slide certo. */
  const estados = new Map<string, Estado>();
  /** Desenhos de cada apresentação, por slide, guardados enquanto o servidor roda. */
  const desenhos = new Map<string, Desenhos>();
  type Conexao = ServerWebSocket<{ id: string }>;

  /** Projects whose saved drawings are already in memory, and the time of the last write of each one. */
  const carregados = new Set<string>();
  const ultimaGravacao = new Map<string, number>();
  /** Pending writes of slidesfy.json, one per project: a moving pen writes the file once. */
  const gravacoes = new Map<string, ReturnType<typeof setTimeout>>();
  const exportacoes = new Set<string>();

  /** Loads the drawings saved in slidesfy.json: annotations and whiteboard strokes, by slide. */
  function carregarDoProjeto(id: string, base: string) {
    const daApresentacao: Desenhos = {};
    try {
      lerProjetoJson(base)?.slides.forEach((slide, i) => {
        if (Array.isArray(slide?.anotacoes) && slide.anotacoes.length) daApresentacao[i] = slide.anotacoes;
      });
    } catch {
      // An invalid file keeps the drawings in memory; the doctor reports the error.
      return;
    }
    desenhos.set(id, daApresentacao);
    carregados.add(id);
  }

  /** Copies the drawings in memory into the slides of a project read from disk. */
  function comDesenhos(id: string, projeto: ProjetoJson): ProjetoJson {
    // Nothing in memory yet means no window drew: the file already holds every drawing.
    if (!carregados.has(id)) return projeto;
    const daApresentacao = desenhos.get(id) ?? {};
    projeto.slides.forEach((slide, i) => {
      if (daApresentacao[i]?.length) slide.anotacoes = daApresentacao[i];
      else delete slide.anotacoes;
    });
    return projeto;
  }

  /** Writes the project, remembering the time so the file watcher does not reload our own write. */
  function gravar(id: string, base: string, projeto: ProjetoJson) {
    ultimaGravacao.set(id, Date.now());
    gravarProjetoJson(base, projeto);
  }

  /** Writes the drawings of a presentation into slidesfy.json now. */
  function gravarDesenhosAgora(id: string) {
    clearTimeout(gravacoes.get(id));
    gravacoes.delete(id);
    const base = pastaDaApresentacao(pasta, id);
    const projeto = base ? lerProjetoJson(base) : null;
    if (base && projeto) gravar(id, base, comDesenhos(id, projeto));
  }

  /** Saves the drawings of a presentation into slidesfy.json, a moment after the last stroke. */
  function salvarDesenhos(id: string) {
    clearTimeout(gravacoes.get(id));
    gravacoes.set(id, setTimeout(() => gravarDesenhosAgora(id), 300));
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
    hostname: options.renderOnly ? "127.0.0.1" : "0.0.0.0",
    development: options.dev ?? false,
    routes: {
      "/": pagina,
      // Addresses from 0.1.0 (/a/<id>/...) move to /<id>/....
      "/a/*": (pedido: Request) => Response.redirect(new URL(pedido.url).pathname.slice(2) + new URL(pedido.url).search, 301),
      "/:id": pagina,
      "/:id/painel": pagina,
      "/:id/imprimir": pagina,
      "/api/apresentacoes/:id/imprimir": pagina,
      "/api/colecao": () => Response.json(carregarColecao(pasta)),
      "/api/apresentacoes/:id": (pedido: Bun.BunRequest<"/api/apresentacoes/:id">) => {
        const apresentacao = carregarApresentacao(pasta, pedido.params.id);
        return apresentacao ? Response.json(apresentacao) : Response.json({ erro: "Apresentação não encontrada" }, { status: 404 });
      },
      "/api/apresentacoes/:id/exportar": {
        POST: async (pedido: Bun.BunRequest<"/api/apresentacoes/:id/exportar">) => {
          if (options.renderOnly) return new Response(null, { status: 404 });
          if (pedido.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() !== "application/json") {
            return Response.json({ erro: "Envie o formato em JSON." }, { status: 415 });
          }
          const id = pedido.params.id;
          const base = pastaDaApresentacao(pasta, id);
          if (!base) return Response.json({ erro: "Apresentação não encontrada." }, { status: 404 });
          const corpo = (await pedido.json().catch(() => null)) as { formato?: unknown } | null;
          const formato = corpo?.formato;
          if (formato !== "png" && formato !== "pdf" && formato !== "all") {
            return Response.json({ erro: "Escolha PNG, PDF ou ambos." }, { status: 400 });
          }
          if (exportacoes.has(id)) return Response.json({ erro: "Já há uma exportação em andamento." }, { status: 409 });
          exportacoes.add(id);
          servidor.timeout(pedido, 0);
          try {
            if (gravacoes.has(id)) gravarDesenhosAgora(id);
            const resultado = await exportSlides({
              dir: pasta, format: formato, source: { id, url: `http://127.0.0.1:${servidor.port}/` }, signal: pedido.signal,
            });
            const arquivos = resultado.presentations[0]!.files.map((arquivo) => ({
              nome: basename(arquivo),
              url: `/api/apresentacoes/${encodeURIComponent(id)}/exportar/arquivos/${relative(resultado.out, arquivo).split(sep).map(encodeURIComponent).join("/")}`,
            }));
            return Response.json({ arquivos });
          } catch (cause) {
            if (cause instanceof AppError && cause.code === ExitCode.BROWSER_UNAVAILABLE) {
              return Response.json({ erro: `Não foi possível iniciar o Chrome ou o Chromium. Execute ${browserInstallCommand} no servidor.` }, { status: 503 });
            }
            return Response.json({ erro: "Não foi possível exportar os slides." }, { status: 500 });
          } finally {
            exportacoes.delete(id);
          }
        },
      },
      "/api/apresentacoes/:id/exportar/arquivos/*": {
        GET: async (pedido: Bun.BunRequest<"/api/apresentacoes/:id/exportar/arquivos/*">) => {
          if (options.renderOnly) return new Response(null, { status: 404 });
          const base = pastaDaApresentacao(pasta, pedido.params.id);
          const caminho = new URL(pedido.url).pathname.split("/").slice(6).join("/");
          const arquivo = base ? await findExportDownload(base, caminho) : null;
          if (!arquivo) return new Response("Não encontrado", { status: 404 });
          return new Response(Bun.file(arquivo), {
            headers: {
              "content-disposition": `attachment; filename="${basename(caminho)}"`,
              "cache-control": "no-store",
              "x-content-type-options": "nosniff",
            },
          });
        },
      },
      "/api/apresentacoes/:id/lousas": {
        // Inserts a whiteboard after the slide `depois`, keeping the drawings of the other slides in place.
        POST: async (pedido: Bun.BunRequest<"/api/apresentacoes/:id/lousas">) => {
          if (options.renderOnly) return new Response(null, { status: 404 });
          const id = pedido.params.id;
          const base = pastaDaApresentacao(pasta, id);
          const projeto = base ? lerProjetoJson(base) : null;
          if (!base || !projeto) return Response.json({ erro: "Apresentação não encontrada" }, { status: 404 });
          const corpo = (await pedido.json().catch(() => ({}))) as { depois?: unknown };
          const ultimo = projeto.slides.length - 1;
          const depois = Number.isInteger(corpo.depois) ? Math.max(-1, Math.min(Number(corpo.depois), ultimo)) : ultimo;
          const indice = depois + 1;
          comDesenhos(id, projeto).slides.splice(indice, 0, { layout: LAYOUT_LOUSA, fundo: FUNDO_PADRAO_DA_LOUSA, fala: FALA_DA_LOUSA });
          gravar(id, base, projeto);
          carregarDoProjeto(id, base);
          servidor.publish(id, JSON.stringify({ tipo: "desenhos", desenhos: desenhos.get(id) ?? {} }));
          return Response.json({ indice });
        },
      },
      "/api/apresentacoes/:id/lousas/:indice": {
        // Removes a whiteboard slide and its drawing, moving the drawings of the next slides one place back.
        DELETE: (pedido: Bun.BunRequest<"/api/apresentacoes/:id/lousas/:indice">) => {
          if (options.renderOnly) return new Response(null, { status: 404 });
          const id = pedido.params.id;
          const indice = Number(pedido.params.indice);
          const base = pastaDaApresentacao(pasta, id);
          const projeto = base ? lerProjetoJson(base) : null;
          if (!base || !projeto || !Number.isInteger(indice)) return Response.json({ erro: "Apresentação não encontrada" }, { status: 404 });
          if (projeto.slides[indice]?.layout !== LAYOUT_LOUSA) return Response.json({ erro: "Esse slide não é uma lousa." }, { status: 400 });
          comDesenhos(id, projeto).slides.splice(indice, 1);
          gravar(id, base, projeto);
          carregarDoProjeto(id, base);
          servidor.publish(id, JSON.stringify({ tipo: "desenhos", desenhos: desenhos.get(id) ?? {} }));
          return Response.json({ removido: indice });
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
        // Project files referenced by slidesfy.json, such as the logos in assets/brand.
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
      if (!options.renderOnly && url.pathname === "/ws") {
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
        if (!carregados.has(ws.data.id)) {
          const base = pastaDaApresentacao(pasta, ws.data.id);
          if (base) carregarDoProjeto(ws.data.id, base);
        }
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
            salvarDesenhos(ws.data.id);
          } else if (dados.tipo === "apaga" && typeof dados.id === "string") {
            // Eraser: removes one stroke of the slide.
            daApresentacao[dados.s] = (daApresentacao[dados.s] ?? []).filter((t) => t.id !== dados.id);
            ws.publish(ws.data.id, JSON.stringify({ tipo: "apaga", s: dados.s, id: dados.id }));
            salvarDesenhos(ws.data.id);
          } else if (dados.tipo === "limpa") {
            delete daApresentacao[dados.s];
            ws.publish(ws.data.id, JSON.stringify({ tipo: "limpa", s: dados.s }));
            salvarDesenhos(ws.data.id);
          }
        } catch {
          // Mensagem fora do formato é ignorada.
        }
      },
    },
  });

  /** Tells the open windows when a slidesfy.json changes, so they read the project again. */
  let aviso: ReturnType<typeof setTimeout> | undefined;
  const observador = options.renderOnly ? undefined : watch(pasta, { recursive: true }, (_evento, arquivo) => {
    // Only the project file matters: slides, settings and saved drawings live in it.
    if (!arquivo || !String(arquivo).endsWith(ARQUIVO_DO_PROJETO)) return;
    const nome = String(arquivo);
    clearTimeout(aviso);
    aviso = setTimeout(() => {
      // The folder may be gone (a deleted project, or a test that cleaned up): nothing to tell.
      let projetos: { id: string }[] = [];
      try { projetos = listarPastas(pasta); } catch { return; }
      for (const { id } of projetos) {
        // An agent changed slidesfy.json: drawings follow the file, since slides may have moved.
        const base = pastaDaApresentacao(pasta, id);
        if (base && nome.endsWith(ARQUIVO_DO_PROJETO) && Date.now() - (ultimaGravacao.get(id) ?? 0) > 1000 && !gravacoes.has(id)) {
          carregarDoProjeto(id, base);
          servidor.publish(id, JSON.stringify({ tipo: "desenhos", desenhos: desenhos.get(id) ?? {} }));
        }
        servidor.publish(id, JSON.stringify({ tipo: "conteudo" }));
      }
    }, 120);
  });

  return {
    dir: pasta,
    port: servidor.port ?? 0,
    url: `http://${options.renderOnly ? "127.0.0.1" : "localhost"}:${servidor.port}/`,
    title: colecao.titulo,
    presentations: colecao.apresentacoes.length,
    stop: () => {
      clearTimeout(aviso);
      // Strokes still waiting for the write are saved before the server stops.
      for (const id of [...gravacoes.keys()]) {
        try { gravarDesenhosAgora(id); } catch { /* folder gone */ }
      }
      observador?.close();
      servidor.stop(true);
    },
  };
}
