/**
 * Reading of Slidesfy projects. A project is a folder with `slidesfy.json` (see projeto.ts):
 * the whole presentation in one file, written by agents. A folder whose subfolders are
 * projects opens as a library, with one presentation per subfolder.
 * Everything is read from disk on each request, so an edit shows when the page reloads.
 */
import { readdirSync, statSync } from "node:fs";
import { basename, join } from "node:path";
import { legacyThemeIds, temas } from "./themes/definicoes.ts";
import { universais } from "./universais.ts";
import { lerProjetoJson, temProjetoJson } from "./projeto.ts";
import { isHexColor, resolveProjectStyle, type ProjectStyle } from "./style.ts";
import type { Apresentacao, Colecao, Marca, Slide } from "./types.ts";

/** Resolves a theme id, translating the ids of version 0.1.0. */
export const resolveThemeId = (id: string) => legacyThemeIds[id] ?? id;

/** Project settings: every key of slidesfy.json but the slides. All optional. */
export interface Configuracao {
  titulo?: string;
  descricao?: string;
  etiqueta?: string;
  acento?: string;
  /** Theme of the slides that set no other. */
  tema?: string;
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

/** Presentations of a folder: the folder itself when it is a project, or each subfolder that is one. */
export function listarPastas(pasta: string): { id: string; caminho: string }[] {
  if (temProjetoJson(pasta)) return [{ id: basename(pasta), caminho: pasta }];
  return readdirSync(pasta)
    .sort()
    .filter((nome) => !nome.startsWith(".") && nome !== "node_modules")
    .map((nome) => ({ id: nome, caminho: join(pasta, nome) }))
    .filter(({ caminho }) => statSync(caminho).isDirectory() && temProjetoJson(caminho));
}

const texto = (valor: unknown) => (valor === undefined || valor === null ? "" : String(valor));

/** Builds the presentation of a project: theme, parts, labels, steps, warnings and saved drawings of every slide. */
export function montarDoProjeto(id: string, pasta: string): Apresentacao {
  const projeto = lerProjetoJson(pasta)!;
  const config = lerConfiguracao(pasta);
  const temaDoProjeto = resolveThemeId(config.tema || temaPadrao);
  const partes: string[] = [];
  let parteAtual = -1;
  const declaraPartes = projeto.slides.some((s) => s?.parte);
  const slides: Slide[] = projeto.slides.map((original) => {
    const { tema: temaDoSlide, layout: layoutDoSlide, fala, parte, rotulo, corpo, anotacoes, ...campos } = original ?? { layout: "" };
    const tema = resolveThemeId(texto(temaDoSlide)) || temaDoProjeto;
    const layout = texto(layoutDoSlide);
    const definicao = temas[tema];
    // Universal layouts (whiteboard, video, tweet, audio) belong to no theme: they work in all of them.
    const layoutDef = universais[layout] ?? definicao?.layouts.find((l) => l.nome === layout);
    const avisos: string[] = [];
    if (!universais[layout]) {
      if (!definicao) avisos.push(`Tema desconhecido: ${tema}`);
      else if (!layoutDef) avisos.push(`O tema ${tema} não tem o layout ${layout || "(vazio)"}`);
    }
    for (const campo of layoutDef?.campos ?? []) {
      if (campo.obrigatorio && (campos[campo.nome] === undefined || campos[campo.nome] === "")) avisos.push(`Falta o campo ${campo.nome}`);
    }

    let indiceDaParte = -1;
    if (declaraPartes) {
      if (parte) parteAtual = partes.push(texto(parte)) - 1;
      indiceDaParte = parteAtual;
    } else {
      const nome = config.partes_por_layout?.[layout];
      if (nome && !partes.includes(nome)) partes.push(nome);
      indiceDaParte = nome ? partes.indexOf(nome) : -1;
    }
    const campoDePassos = layoutDef?.campos.find((c) => c.passos);
    const itens = campoDePassos ? campos[campoDePassos.nome] : undefined;
    const slide: Slide = {
      tema,
      layout,
      campos,
      corpo: typeof corpo === "string" ? corpo.trim() : "",
      fala: texto(fala),
      parte: indiceDaParte,
      rotulo: texto(rotulo) || config.rotulos?.[layout] || layoutDef?.rotulo || "",
      passos: Array.isArray(itens) ? itens.length : 0,
      avisos,
    };
    if (Array.isArray(anotacoes) && anotacoes.length) slide.anotacoes = anotacoes;
    return slide;
  });
  const pedido = config.camera ?? true;
  const camera = pedido === false || pedido === "false" ? "" : pedido === "esquerda" ? "esquerda" : "direita";
  return {
    id, camera, marca: marcaDoProjeto(config, id), etiqueta: texto(config.etiqueta),
    titulo: texto(config.titulo) || id, partes, slides,
    acento: isHexColor(config.acento) ? config.acento : undefined,
    estilo: resolveProjectStyle(config.estilo, pasta, id),
  };
}

/** Loads a presentation of the folder by id. Returns `null` when it does not exist. */
export function carregarApresentacao(pasta: string, id: string): Apresentacao | null {
  const achada = listarPastas(pasta).find((p) => p.id === id);
  return achada ? montarDoProjeto(id, achada.caminho) : null;
}

/** Folder of a presentation, to serve its media files and save its drawings. */
export function pastaDaApresentacao(pasta: string, id: string): string | null {
  return listarPastas(pasta).find((p) => p.id === id)?.caminho ?? null;
}

/** Loads the folder as a collection, with a summary of each presentation. */
export function carregarColecao(pasta: string): Colecao {
  const config = lerConfiguracao(pasta);
  return {
    titulo: config.titulo ?? basename(pasta),
    descricao: config.descricao ?? "",
    acento: config.acento ?? "#15626A",
    tema: resolveThemeId(config.tema ?? temaPadrao),
    duracaoMinutos: config.duracao_minutos ?? 0,
    marca: marcaDoProjeto(config),
    apresentacoes: listarPastas(pasta).map((p) => {
      const a = montarDoProjeto(p.id, p.caminho);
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
