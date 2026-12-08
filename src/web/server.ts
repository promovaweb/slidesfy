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
import { campoDePagina, checkPageEmbedding, isRemotePage, resolvePageFile, type PageEmbedding } from "../slides/pagina.ts";
import type { ServerWebSocket } from "bun";
import pagina from "./app/index.html";
import { carregarApresentacao, carregarColecao, listarPastas, montarDoProjeto, pastaDaApresentacao, temaPadrao } from "../slides/content.ts";
import { FALA_DA_LOUSA, FUNDO_PADRAO_DA_LOUSA, LAYOUT_LOUSA } from "../slides/lousa.ts";
import { ARQUIVO_DO_PROJETO, gravarProjetoJson, lerProjetoJson, temProjetoJson, type ProjetoJson } from "../slides/projeto.ts";
import { createProjectFromTemplate, listTemplates, rootTemplates, type TemplateEntry } from "../slides/templates.ts";
import { resolveThemeId, temas, themeFamily } from "../slides/themes/definicoes.ts";
import { themePalette } from "../slides/themes/palette.ts";
import { isRatio, type Proporcao } from "../slides/themes/tipos.ts";
import type { Continuacao, Desenhos, Estado, FerramentaDeTraco, Rolagens, Traco } from "../slides/types.ts";
import { remapPosition } from "./app/navegacao.ts";

/** Tools accepted in a stroke message. */
const ferramentas = new Set<FerramentaDeTraco>(["caneta", "marcador", "seta", "circulo", "retangulo", "check", "xis", "texto"]);

/** Fonts embedded in the binary. Logos and colors come from the project, in slidesfy.json. */
import manropeFont from "../../brand/fonts/manrope-latin.woff2" with { type: "file" };
import interFont from "../../brand/fonts/inter-latin.woff2" with { type: "file" };

const marca: Record<string, string> = {
  "manrope.woff2": manropeFont,
  "inter.woff2": interFont,
};

/** Milliseconds a page embedding check stays cached. */
const PAGE_CHECK_TTL_MS = 60_000;

/**
 * Small script added to project HTML pages: Esc inside the page tells the presentation, which
 * takes the focus back so the arrows change slides again (spec 0014).
 */
const ESCAPE_BRIDGE = `<script>addEventListener("keydown",function(e){if(e.key==="Escape")parent.postMessage({slidesfy:"escape"},"*")},true)</script>`;

/** Serves a project page file. HTML gets the Esc bridge and a sandbox policy, even when opened alone. */
async function servePageFile(file: string): Promise<Response> {
  const blob = Bun.file(file);
  if (!/\.html?$/i.test(file)) return new Response(blob, { headers: { "cache-control": "no-cache" } });
  const html = await blob.text();
  const at = html.search(/<\/body>/i);
  const body = at >= 0 ? html.slice(0, at) + ESCAPE_BRIDGE + html.slice(at) : html + ESCAPE_BRIDGE;
  return new Response(body, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-cache",
      // Same sandbox as the iframe: the page never runs with the origin of the presentation.
      "content-security-policy": "sandbox allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox",
    },
  });
}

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
  /** Temporary ratio for a static render. Never written to the project. */
  ratio?: Proporcao;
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

/** Three colors that represent a theme in the catalog: background, title and main highlight. */
export interface CoresDoTema { fundo: string; titulo: string; destaque: string }

/** One theme a template accepts, as the catalog shows it. `cores` is absent when the theme has no palette block. */
export interface TemaDoTemplate { id: string; nome: string; cores?: CoresDoTema }

/**
 * Themes a template accepts (spec 0015), each with its name and the swatch colors read from the
 * CSS defaults of the theme. A theme whose palette cannot be read is listed without colors.
 */
export function temasDoTemplate(template: Pick<TemplateEntry, "themes">): TemaDoTemplate[] {
  return template.themes.map((id) => {
    const nome = temas[id]?.nome ?? id;
    try {
      const cor = (papel: string) => themePalette(id).colors.find((c) => c.name === papel)?.value ?? "";
      const cores = { fundo: cor("fundo"), titulo: cor("titulo"), destaque: cor("acento-forte") };
      return cores.fundo && cores.titulo && cores.destaque ? { id, nome, cores } : { id, nome };
    } catch {
      return { id, nome };
    }
  });
}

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
  const ratio = options.renderOnly ? options.ratio : undefined;
  const colecao = carregarColecao(pasta, ratio);
  /** A root (no slidesfy.json of its own) lists templates and creates projects from them (spec 0013). */
  const raiz = !temProjetoJson(pasta);
  // A root with its own templates opens even before its first project, to create it from the catalog.
  if (!colecao.apresentacoes.length && !(raiz && rootTemplates(pasta).length)) throw new NoPresentationsError(`No presentation in ${pasta}. Slidesfy looks for slidesfy.json in the directory or in its subdirectories; run slidesfy init to start a project.`);
  /** Posição de cada apresentação, guardada para a janela que abre depois já entrar no slide certo. */
  const estados = new Map<string, Estado>();
  /** Drawings of each presentation, indexed by source slide for persistence. */
  const desenhos = new Map<string, Desenhos>();
  const pageKeys = new Map<string, Continuacao[]>();
  type Conexao = ServerWebSocket<{ id: string }>;

  /** Projects whose saved drawings are already in memory, and the time of the last write of each one. */
  const carregados = new Set<string>();
  const ultimaGravacao = new Map<string, number>();
  /** Pending writes of slidesfy.json, one per project: a moving pen writes the file once. */
  const gravacoes = new Map<string, ReturnType<typeof setTimeout>>();
  const exportacoes = new Set<string>();
  /** Scroll offset of the full page screenshots of each presentation, by rendered slide. */
  const rolagens = new Map<string, Rolagens>();
  /** Embedding checks of remote pages, by address. */
  const paginasConferidas = new Map<string, { at: number; check: Promise<PageEmbedding> }>();

  /** Loads the drawings saved in slidesfy.json: annotations and whiteboard strokes, by slide. */
  function carregarDoProjeto(id: string, base: string) {
    const daApresentacao: Desenhos = {};
    try {
      lerProjetoJson(base)?.slides.forEach((slide, i) => {
        if (Array.isArray(slide?.anotacoes) && slide.anotacoes.length) daApresentacao[i] = slide.anotacoes;
      });
      pageKeys.set(id, montarDoProjeto(id, base).slides.map((slide) => slide.continuacao!));
    } catch {
      // An invalid file keeps the drawings in memory; the doctor reports the error.
      return;
    }
    desenhos.set(id, daApresentacao);
    carregados.add(id);
  }

  /** Projects stored strokes to the rendered page indexes used by every open window. */
  function drawingsByPage(id: string): Desenhos {
    const stored = desenhos.get(id);
    const drawings: Desenhos = {};
    pageKeys.get(id)?.forEach(({ origem, pagina }, index) => {
      const strokes = stored?.[origem]?.filter((stroke) => stroke && (stroke.pagina ?? 1) === pagina);
      if (strokes?.length) drawings[index] = strokes;
    });
    return drawings;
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
      "/api/colecao": () => Response.json(carregarColecao(pasta, ratio)),
      "/api/templates": () => Response.json({
        raiz,
        podeCriar: raiz && !options.renderOnly,
        templates: raiz ? listTemplates(pasta).map((t) => ({ ...t, themeOptions: temasDoTemplate(t) })) : [],
      }),
      "/api/templates/projetos": {
        // Creates <root>/<pasta>/ from a template, like slidesfy init --template, and answers with its addresses.
        POST: async (pedido: Request) => {
          if (options.renderOnly) return new Response(null, { status: 404 });
          if (pedido.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() !== "application/json") {
            return Response.json({ erro: "Envie o pedido em JSON." }, { status: 415 });
          }
          const corpo = (await pedido.json().catch(() => null)) as { template?: unknown; pasta?: unknown; titulo?: unknown; theme?: unknown } | null;
          if (!corpo || typeof corpo.template !== "string" || typeof corpo.pasta !== "string" || (corpo.titulo !== undefined && typeof corpo.titulo !== "string")
            || (corpo.theme !== undefined && typeof corpo.theme !== "string")) {
            return Response.json({ erro: "Informe o template, o nome da pasta e o título." }, { status: 400 });
          }
          let resultado: ReturnType<typeof createProjectFromTemplate>;
          try {
            resultado = createProjectFromTemplate(pasta, corpo.template, corpo.pasta, corpo.titulo ?? "", corpo.theme ?? "");
          } catch {
            return Response.json({ erro: "Não foi possível gravar o projeto na pasta." }, { status: 500 });
          }
          if (!resultado.ok) {
            const status = { "not-root": 409, exists: 409, "invalid-name": 400, "unknown-template": 404, "invalid-template": 400, "invalid-theme": 400 }[resultado.reason];
            const erro = {
              "not-root": "Este servidor abre um projeto só: crie projetos rodando o Slidesfy na raiz.",
              exists: "Já existe um projeto com esse nome nesta raiz.",
              "invalid-name": "Use um nome de pasta sem /, \\ ou .., que não comece com _ nem com ponto.",
              "unknown-template": "Template não encontrado.",
              "invalid-template": "O slidesfy.json deste template é inválido. Rode slidesfy doctor na raiz.",
              "invalid-theme": "Este template não aceita esse tema. Escolha um dos temas da família dele.",
            }[resultado.reason];
            return Response.json({ erro, motivo: resultado.reason }, { status });
          }
          const base = `/${encodeURIComponent(resultado.id)}`;
          return Response.json({ id: resultado.id, pasta: resultado.dir, template: resultado.template.id, theme: resultado.theme, painel: `${base}/painel`, publico: base }, { status: 201 });
        },
      },
      "/api/apresentacoes/:id": (pedido: Bun.BunRequest<"/api/apresentacoes/:id">) => {
        const apresentacao = carregarApresentacao(pasta, pedido.params.id, ratio);
        return apresentacao ? Response.json(apresentacao) : Response.json({ erro: "Apresentação não encontrada" }, { status: 404 });
      },
      // Whether this server writes: the static render server never does, and the panel hides its editing controls.
      "/api/servidor": () => Response.json({ editavel: !options.renderOnly }),
      "/api/apresentacoes/:id/tema": {
        // Switches the project theme within its theme family (spec 0015), like the ratio switch below.
        POST: async (pedido: Bun.BunRequest<"/api/apresentacoes/:id/tema">) => {
          if (options.renderOnly) return new Response(null, { status: 404 });
          if (pedido.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() !== "application/json") {
            return Response.json({ erro: "Envie o tema em JSON." }, { status: 415 });
          }
          const corpo = await pedido.json().catch(() => null) as { tema?: unknown } | null;
          const id = pedido.params.id;
          const base = pastaDaApresentacao(pasta, id);
          const projeto = base ? lerProjetoJson(base) : null;
          if (!base || !projeto) return Response.json({ erro: "Apresentação não encontrada." }, { status: 404 });
          const atual = resolveThemeId(projeto.tema || temaPadrao);
          const pedidoDeTema = typeof corpo?.tema === "string" ? resolveThemeId(corpo.tema.trim()) : "";
          if (!Object.hasOwn(temas, pedidoDeTema)) return Response.json({ erro: "Tema desconhecido.", motivo: "unknown-theme" }, { status: 400 });
          if (!themeFamily(atual).includes(pedidoDeTema)) {
            return Response.json({ erro: "Escolha um tema da mesma família do tema do projeto.", motivo: "outside-family", temas: themeFamily(atual) }, { status: 400 });
          }

          const anterior = montarDoProjeto(id, base);
          // Only the top-level theme changes: slides with a theme of their own keep it.
          projeto.tema = pedidoDeTema;
          gravar(id, base, gravacoes.has(id) ? comDesenhos(id, projeto) : projeto);
          clearTimeout(gravacoes.get(id));
          gravacoes.delete(id);
          carregarDoProjeto(id, base);

          const apresentacao = montarDoProjeto(id, base);
          const estado = remapPosition(anterior, apresentacao, estados.get(id) ?? { i: 0, p: 0 });
          estados.set(id, estado);
          const update = { tipo: "tema", apresentacao, estado, desenhos: drawingsByPage(id) };
          servidor.publish(id, JSON.stringify(update));
          return Response.json(update);
        },
      },
      "/api/apresentacoes/:id/proporcao": {
        POST: async (pedido: Bun.BunRequest<"/api/apresentacoes/:id/proporcao">) => {
          if (options.renderOnly) return new Response(null, { status: 404 });
          if (pedido.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() !== "application/json") {
            return Response.json({ erro: "Envie a proporção em JSON." }, { status: 415 });
          }
          const corpo = await pedido.json().catch(() => null) as { proporcao?: unknown } | null;
          const proporcao = corpo?.proporcao;
          const id = pedido.params.id;
          const base = pastaDaApresentacao(pasta, id);
          const projeto = base ? lerProjetoJson(base) : null;
          if (!base || !projeto) return Response.json({ erro: "Apresentação não encontrada." }, { status: 404 });
          const tema = resolveThemeId(projeto.tema || temaPadrao);
          if (!isRatio(proporcao) || !Object.hasOwn(temas, tema) || !temas[tema]!.proporcoes.includes(proporcao)) {
            return Response.json({ erro: "Escolha uma proporção disponível no tema." }, { status: 400 });
          }

          const anterior = montarDoProjeto(id, base);
          projeto.proporcao = proporcao;
          // A pending pen stroke belongs to the source slide, independently of the new page breaks.
          gravar(id, base, gravacoes.has(id) ? comDesenhos(id, projeto) : projeto);
          clearTimeout(gravacoes.get(id));
          gravacoes.delete(id);
          carregarDoProjeto(id, base);

          const apresentacao = montarDoProjeto(id, base);
          const estado = remapPosition(anterior, apresentacao, estados.get(id) ?? { i: 0, p: 0 });
          estados.set(id, estado);
          const update = { tipo: "proporcao", apresentacao, estado, desenhos: drawingsByPage(id) };
          servidor.publish(id, JSON.stringify(update));
          return Response.json(update);
        },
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
          if (!carregados.has(id)) carregarDoProjeto(id, base);
          const pages = pageKeys.get(id) ?? [];
          const last = pages.length - 1;
          const depois = Number.isInteger(corpo.depois) ? Math.max(-1, Math.min(Number(corpo.depois), last)) : last;
          const sourceIndex = (pages[depois]?.origem ?? -1) + 1;
          comDesenhos(id, projeto).slides.splice(sourceIndex, 0, { layout: LAYOUT_LOUSA, fundo: FUNDO_PADRAO_DA_LOUSA, fala: FALA_DA_LOUSA });
          gravar(id, base, projeto);
          carregarDoProjeto(id, base);
          const indice = pageKeys.get(id)?.findIndex(({ origem }) => origem === sourceIndex) ?? 0;
          servidor.publish(id, JSON.stringify({ tipo: "desenhos", desenhos: drawingsByPage(id) }));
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
          if (!carregados.has(id)) carregarDoProjeto(id, base);
          const sourceIndex = pageKeys.get(id)?.[indice]?.origem ?? -1;
          if (projeto.slides[sourceIndex]?.layout !== LAYOUT_LOUSA) return Response.json({ erro: "Esse slide não é uma lousa." }, { status: 400 });
          comDesenhos(id, projeto).slides.splice(sourceIndex, 1);
          gravar(id, base, projeto);
          carregarDoProjeto(id, base);
          servidor.publish(id, JSON.stringify({ tipo: "desenhos", desenhos: drawingsByPage(id) }));
          return Response.json({ removido: indice });
        },
      },
      "/api/apresentacoes/:id/paginas/:indice": async (pedido: Bun.BunRequest<"/api/apresentacoes/:id/paginas/:indice">) => {
        // Embedding check of the page of one slide. Only addresses written in the project are requested.
        const apresentacao = carregarApresentacao(pasta, pedido.params.id, ratio);
        const slide = apresentacao?.slides[Number(pedido.params.indice)];
        const page = slide?.layout === "pagina" ? campoDePagina(slide.campos["pagina"]) : null;
        if (!apresentacao || !page) return Response.json({ erro: "Página não encontrada" }, { status: 404 });
        if (!isRemotePage(page.src)) {
          const base = pastaDaApresentacao(pasta, apresentacao.id);
          return Response.json({ estado: base && resolvePageFile(pasta, base, page.src) ? "local" : "missing" });
        }
        let cached = paginasConferidas.get(page.src);
        if (!cached || Date.now() - cached.at > PAGE_CHECK_TTL_MS) {
          cached = { at: Date.now(), check: checkPageEmbedding(page.src, { embedderOrigin: new URL(pedido.url).origin }) };
          paginasConferidas.set(page.src, cached);
        }
        const { status, reason } = await cached.check;
        return Response.json({ estado: status, motivo: reason });
      },
      "/paginas/:id/*": async (pedido: Bun.BunRequest<"/paginas/:id/*">) => {
        // Project HTML pages and their relative files: presentation folder, project root and assets/pages.
        const base = pastaDaApresentacao(pasta, pedido.params.id);
        let relativo = "";
        try { relativo = decodeURIComponent(new URL(pedido.url).pathname.split("/").slice(3).join("/")); } catch { /* malformed */ }
        const arquivo = base && relativo ? resolvePageFile(pasta, base, relativo) : null;
        return arquivo ? servePageFile(arquivo) : new Response("Não encontrado", { status: 404 });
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
        ws.send(JSON.stringify({ tipo: "desenhos", desenhos: drawingsByPage(ws.data.id) }));
        ws.send(JSON.stringify({ tipo: "rolagens", rolagens: rolagens.get(ws.data.id) ?? {} }));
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
          if (dados.tipo === "rolagem") {
            // Scroll of a full page screenshot: kept in memory, so a window opened later starts at the same line.
            if (!Number.isInteger(dados.s) || dados.s < 0 || dados.s > 10_000 || typeof dados.y !== "number" || !Number.isFinite(dados.y)) return;
            const y = Math.max(0, Math.min(1_000_000, Math.round(dados.y)));
            const daApresentacao = rolagens.get(ws.data.id) ?? {};
            daApresentacao[dados.s] = y;
            rolagens.set(ws.data.id, daApresentacao);
            ws.publish(ws.data.id, JSON.stringify({ tipo: "rolagem", s: dados.s, y }));
            return;
          }
          if (!Number.isInteger(dados.s) || dados.s < 0) return;
          const key = pageKeys.get(ws.data.id)?.[dados.s];
          if (!key) return;
          const { origem, pagina } = key;
          const onPage = (stroke: Traco) => stroke && (stroke.pagina ?? 1) === pagina;
          const daApresentacao = desenhos.get(ws.data.id) ?? {};
          desenhos.set(ws.data.id, daApresentacao);
          if (dados.tipo === "traco" && tracoValido(dados.traco)) {
            // Atualiza o traço que já existe (o mouse ainda está se movendo) ou acrescenta um novo.
            const tracos = (daApresentacao[origem] ??= []);
            const k = tracos.findIndex((t) => onPage(t) && t.id === dados.traco.id);
            const { id, pontos, ferramenta, cor, espessura, texto } = dados.traco as Traco;
            const traco: Traco = { id, pontos, ferramenta, cor, espessura, texto };
            if (pagina > 1) traco.pagina = pagina;
            if (k >= 0) tracos[k] = traco;
            else tracos.push(traco);
            ws.publish(ws.data.id, JSON.stringify({ tipo: "traco", s: dados.s, traco }));
            salvarDesenhos(ws.data.id);
          } else if (dados.tipo === "apaga" && typeof dados.id === "string") {
            // Eraser: removes one stroke of the slide.
            daApresentacao[origem] = (daApresentacao[origem] ?? []).filter((t) => !onPage(t) || t.id !== dados.id);
            ws.publish(ws.data.id, JSON.stringify({ tipo: "apaga", s: dados.s, id: dados.id }));
            salvarDesenhos(ws.data.id);
          } else if (dados.tipo === "limpa") {
            daApresentacao[origem] = (daApresentacao[origem] ?? []).filter((t) => !onPage(t));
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
          servidor.publish(id, JSON.stringify({ tipo: "desenhos", desenhos: drawingsByPage(id) }));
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
