/**
 * Slidesfy project file: `slidesfy.json`, at the project root. Agents write it. It holds the
 * project settings (title, theme, duration, camera, brand, labels), the slides with their
 * fields and speaker notes, and the drawings saved from the presenter panel: annotations on
 * any slide and the strokes of whiteboard slides. Images and videos stay in `assets/` and are
 * named by file in the slide fields.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { ProjectStyle } from "./style.ts";
import type { Traco } from "./types.ts";
import type { Proporcao } from "./themes/tipos.ts";

/** Name of the project file. */
export const ARQUIVO_DO_PROJETO = "slidesfy.json";

/** Address of the JSON Schema, written in the `$schema` key of new projects. */
export const ENDERECO_DO_SCHEMA = "https://raw.githubusercontent.com/promovaweb/slidesfy/main/schema/slidesfy.schema.json";

/** One slide of the project file: layout, theme fields and the general keys. */
export interface SlideJson {
  layout: string;
  tema?: string;
  proporcao?: Proporcao;
  fala?: string;
  parte?: string;
  rotulo?: string;
  /** Markdown text for layouts that read a free text body. */
  corpo?: string;
  /** Drawings saved from the presenter panel. On a whiteboard slide, they are the board itself. */
  anotacoes?: Traco[];
  [campo: string]: unknown;
}

/** The project file. Every key but `slides` is optional. */
export interface ProjetoJson {
  $schema?: string;
  versao?: number;
  titulo?: string;
  descricao?: string;
  etiqueta?: string;
  tema?: string;
  proporcao?: Proporcao;
  acento?: string;
  duracao_minutos?: number;
  camera?: boolean | string;
  marca?: { nome?: string; logo?: string; logo_escuro?: string; cores?: Record<string, string> };
  estilo?: ProjectStyle;
  rotulos?: Record<string, string>;
  partes_por_layout?: Record<string, string>;
  slides: SlideJson[];
}

/** Keys of a slide that are not theme fields. */
export const CHAVES_GERAIS_DO_SLIDE = new Set(["layout", "tema", "proporcao", "fala", "parte", "rotulo", "corpo", "anotacoes"]);

/** Path of the project file in a folder. */
export const caminhoDoProjeto = (pasta: string) => join(pasta, ARQUIVO_DO_PROJETO);

/** True when the folder holds a JSON project. */
export const temProjetoJson = (pasta: string) => existsSync(caminhoDoProjeto(pasta));

/** Reads the project file. Throws with a readable message when the JSON is invalid. */
export function lerProjetoJson(pasta: string): ProjetoJson | null {
  const arquivo = caminhoDoProjeto(pasta);
  if (!existsSync(arquivo)) return null;
  let dados: unknown;
  try {
    dados = JSON.parse(readFileSync(arquivo, "utf8"));
  } catch (erro) {
    throw new Error(`slidesfy.json is not valid JSON: ${(erro as Error).message}`);
  }
  if (!dados || typeof dados !== "object" || Array.isArray(dados)) throw new Error("slidesfy.json must hold an object.");
  const projeto = dados as ProjetoJson;
  if (!Array.isArray(projeto.slides)) projeto.slides = [];
  return projeto;
}

/** Writes the project file with two-space indentation, the format agents and diffs read best. */
export function gravarProjetoJson(pasta: string, projeto: ProjetoJson): void {
  writeFileSync(caminhoDoProjeto(pasta), `${JSON.stringify(projeto, null, 2)}\n`);
}
