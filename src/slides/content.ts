/**
 * Reading of Slidesfy projects. A project is a folder with `slidesfy.json` (see projeto.ts):
 * the whole presentation in one file, written by agents. A folder whose subfolders are
 * projects opens as a library, with one presentation per subfolder.
 * Everything is read from disk on each request, so an edit shows when the page reloads.
 */
import { readdirSync, statSync } from "node:fs";
import { basename, join } from "node:path";
import { resolveThemeId, temas } from "./themes/definicoes.ts";
import { normalizeRatio, type Proporcao } from "./themes/tipos.ts";
import { universais } from "./universais.ts";
import { lerProjetoJson, temProjetoJson } from "./projeto.ts";
import { isHexColor, resolveProjectStyle, type ProjectStyle } from "./style.ts";
import type { Apresentacao, Colecao, Marca, Slide } from "./types.ts";

export { resolveThemeId };

/** Project settings: every key of slidesfy.json but the slides. All optional. */
export interface Configuracao {
  titulo?: string;
  descricao?: string;
  etiqueta?: string;
  acento?: string;
  /** Theme of the slides that set no other. */
  tema?: string;
  proporcao?: Proporcao;
  duracao_minutos?: number;
  /** Camera corner: `direita` (default), `esquerda` or `false`. `true` counts as `direita`. */
  camera?: boolean | string;
  /** Label of each layout, shown above the title. */
  rotulos?: Record<string, string>;
  /** Part of each layout when no slide declares parts. */
  partes_por_layout?: Record<string, string>;
  /** Brand of the project: logos in assets/brand and the colors applied to every theme. */
  marca?: { nome?: string; logo?: string; logo_escuro?: string; cores?: Record<string, string> };
  estilo?: ProjectStyle;
}

/**
 * Brand of a project, ready for the web app: file addresses and colors by role. With the
 * presentation id, logos are served from that project folder, which also works in a library.
 */
export function marcaDoProjeto(config: Configuracao, id?: string): Marca {
  const m = config.marca ?? {};
  const base = id ? `/arquivos/${encodeURIComponent(id)}` : "/projeto";
  const endereco = (f?: string) => (f ? (/^(https?:)?\/\//.test(f) ? f : `${base}/${f.split("/").map(encodeURIComponent).join("/")}`) : "");
  const cores: Record<string, string> = {};
  for (const [papel, valor] of Object.entries(m.cores ?? {})) if (/^#[0-9a-f]{3,8}$/i.test(String(valor))) cores[papel] = String(valor);
  return { nome: m.nome ?? "", logo: endereco(m.logo), logoEscuro: endereco(m.logo_escuro ?? m.logo), cores };
}

/** Theme used when neither the slide nor the project sets one. */
export const temaPadrao = "default";

/** Settings of the project in a folder, or empty settings when the folder has no slidesfy.json. */
export function lerConfiguracao(pasta: string): Configuracao {
  const projeto = lerProjetoJson(pasta);
  if (!projeto) return {};
  const { slides: _slides, $schema: _schema, versao: _versao, ...config } = projeto;
  return config as Configuracao;
}

/**
 * Presentations of a folder: the folder itself when it is a project, or each subfolder that is
 * one. Subfolders starting with `.` or `_` (like `_templates/`) stay out of the library.
 */
export function listarPastas(pasta: string): { id: string; caminho: string }[] {
  if (temProjetoJson(pasta)) return [{ id: basename(pasta), caminho: pasta }];
  return readdirSync(pasta)
    .sort()
    .filter((nome) => !nome.startsWith(".") && !nome.startsWith("_") && nome !== "node_modules")
    .map((nome) => ({ id: nome, caminho: join(pasta, nome) }))
    .filter(({ caminho }) => statSync(caminho).isDirectory() && temProjetoJson(caminho));
}

const texto = (valor: unknown) => (valor === undefined || valor === null ? "" : String(valor));

/** Finds the part opened by a slide, including section openers in the changelog. */
function partHeading(slide: Record<string, unknown> | null | undefined, projectTheme: string): string {
  if (slide?.parte) return texto(slide.parte);
  const theme = resolveThemeId(texto(slide?.tema)) || projectTheme;
  return slide?.layout === "secao" && theme === "changelog"
    ? texto(slide.titulo).trim() : "";
}

/** Builds the presentation of a project: theme, parts, labels, steps, warnings and saved drawings of every slide. */
export function montarDoProjeto(id: string, pasta: string, ratio?: Proporcao): Apresentacao {
  const projeto = lerProjetoJson(pasta)!;
  const config: Configuracao = projeto;
  const temaDoProjeto = resolveThemeId(config.tema || temaPadrao);
  const proporcaoEscolhida = ratio ?? normalizeRatio(config.proporcao);
  const proporcaoDoProjeto = proporcaoEscolhida ?? temas[temaDoProjeto]?.proporcoes[0] ?? "16:9";
  const partes: string[] = [];
  let parteAtual = -1;
  const declaraPartes = projeto.slides.some((slide) => partHeading(slide, temaDoProjeto));
  const slides: Slide[] = projeto.slides.flatMap((original, origem) => {
    const { tema: temaDoSlide, proporcao: proporcaoDoSlide, layout: layoutDoSlide, fala, parte: _parte, rotulo, corpo, anotacoes, ...campos } = original ?? { layout: "" };
    const tema = resolveThemeId(texto(temaDoSlide)) || temaDoProjeto;
    const layout = texto(layoutDoSlide);
    const definicao = Object.hasOwn(temas, tema) ? temas[tema] : undefined;
    const proporcao = normalizeRatio(proporcaoDoSlide)
      ?? proporcaoEscolhida ?? definicao?.proporcoes[0] ?? proporcaoDoProjeto;
    // Universal layouts (whiteboard, video, tweet, audio) belong to no theme: they work in all of them.
    const layoutDef = universais[layout] ?? definicao?.layouts.find((l) => l.nome === layout);
    const avisos: string[] = [];
    if (!definicao && (temaDoSlide || !layoutDef)) avisos.push(`Tema desconhecido: ${tema}`);
    else if (!layoutDef) avisos.push(`O tema ${tema} não tem o layout ${layout || "(vazio)"}`);
    for (const campo of layoutDef?.campos ?? []) {
      if (campo.obrigatorio && (campos[campo.nome] === undefined || campos[campo.nome] === "")) avisos.push(`Falta o campo ${campo.nome}`);
    }

    let indiceDaParte = -1;
    if (declaraPartes) {
      const heading = partHeading(original, temaDoProjeto);
      if (heading) parteAtual = partes.push(heading) - 1;
      indiceDaParte = parteAtual;
    } else {
      const nome = config.partes_por_layout?.[layout];
      if (nome && !partes.includes(nome)) partes.push(nome);
      indiceDaParte = nome ? partes.indexOf(nome) : -1;
    }
    const lists = (layoutDef?.campos ?? []).flatMap((field) => {
      const items = campos[field.nome];
      const limit = typeof field.porPagina === "number" ? field.porPagina : field.porPagina?.[proporcao];
      if ((field.tipo !== "lista" && field.tipo !== "objetos") || !Array.isArray(items)
        || limit === undefined || !Number.isSafeInteger(limit) || limit <= 0) return [];
      const heading = field.repetirPrimeiro && limit > 1 ? items.slice(0, 1) : [];
      return [{ name: field.nome, heading, items: items.slice(heading.length), size: limit - heading.length }];
    });
    const total = Math.max(1, ...lists.map(({ items, size }) => Math.ceil(items.length / size)));
    const stepField = layoutDef?.campos.find((field) => field.passos)?.nome;
    const base: Slide = {
      tema,
      proporcao,
      layout,
      campos,
      corpo: typeof corpo === "string" ? corpo.trim() : "",
      fala: texto(fala),
      parte: indiceDaParte,
      rotulo: texto(rotulo) || config.rotulos?.[layout] || layoutDef?.rotulo || "",
      passos: 0,
      avisos,
    };
    return Array.from({ length: total }, (_, pageIndex) => {
      const pagina = pageIndex + 1;
      const fields = { ...campos };
      const itemOffsets: Record<string, number> = {};
      for (const { name, heading, items } of lists) {
        const baseSize = Math.floor(items.length / total);
        const remainder = items.length % total;
        // Count one extra item for each preceding page that received one.
        const offset = pageIndex * baseSize + Math.min(pageIndex, remainder);
        const pageSize = baseSize + (pageIndex < remainder ? 1 : 0);
        fields[name] = [...heading, ...items.slice(offset, offset + pageSize)];
        itemOffsets[name] = offset;
      }
      const steps = stepField ? fields[stepField] : undefined;
      const slide: Slide = {
        ...base, campos: fields, continuacao: { pagina, total, origem }, itemOffsets,
        fala: pagina === 1 ? base.fala : "", passos: Array.isArray(steps) ? steps.length : 0,
      };
      const strokes = Array.isArray(anotacoes) ? anotacoes.filter((stroke) => (stroke?.pagina ?? 1) === pagina && stroke) : [];
      if (strokes.length) slide.anotacoes = strokes;
      return slide;
    });
  });
  const pedido = config.camera ?? true;
  const camera = pedido === false || pedido === "false" ? "" : pedido === "esquerda" ? "esquerda" : "direita";
  return {
    id, tema: temaDoProjeto, proporcao: proporcaoDoProjeto, camera, marca: marcaDoProjeto(config, id), etiqueta: texto(config.etiqueta),
    titulo: texto(config.titulo) || id, partes, slides,
    acento: isHexColor(config.acento) ? config.acento : undefined,
    estilo: resolveProjectStyle(config.estilo, pasta, id),
  };
}

/** Loads a presentation of the folder by id. Returns `null` when it does not exist. */
export function carregarApresentacao(pasta: string, id: string, ratio?: Proporcao): Apresentacao | null {
  const achada = listarPastas(pasta).find((p) => p.id === id);
  return achada ? montarDoProjeto(id, achada.caminho, ratio) : null;
}

/** Folder of a presentation, to serve its media files and save its drawings. */
export function pastaDaApresentacao(pasta: string, id: string): string | null {
  return listarPastas(pasta).find((p) => p.id === id)?.caminho ?? null;
}

/** Loads the folder as a collection, with a summary of each presentation. */
export function carregarColecao(pasta: string, ratio?: Proporcao): Colecao {
  const config = lerConfiguracao(pasta);
  return {
    titulo: config.titulo ?? basename(pasta),
    descricao: config.descricao ?? "",
    acento: config.acento ?? "#15626A",
    tema: resolveThemeId(config.tema ?? temaPadrao),
    duracaoMinutos: config.duracao_minutos ?? 0,
    marca: marcaDoProjeto(config),
    apresentacoes: listarPastas(pasta).map((p) => {
      const a = montarDoProjeto(p.id, p.caminho, ratio);
      return {
        id: a.id,
        etiqueta: a.etiqueta,
        titulo: a.titulo,
        slides: a.slides.length,
        partes: a.partes.length,
        temas: [...new Set(a.slides.map((s) => s.tema))],
        avisos: a.slides.reduce((n, s) => n + s.avisos.length, 0),
      };
    }),
  };
}
