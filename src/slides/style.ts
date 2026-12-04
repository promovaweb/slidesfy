/** Validates project style settings and resolves font assets for the presentation API. */
import { realpathSync } from "node:fs";
import { isAbsolute, relative, sep } from "node:path";
import { projectFile } from "./media.ts";
import { colorRoles, fontRoles } from "./themes/palette.ts";
import { temas } from "./themes/definicoes.ts";

type FontRole = typeof fontRoles[number];
type FontFamilies = Partial<Record<FontRole, string>>;

/** A font face declared in slidesfy.json, with an optional single weight or range. */
export interface ProjectFont {
  familia: string;
  src: string;
  peso?: string;
}

/** Optional color and font overrides shared by all layouts of a theme. */
export interface ThemeStyle {
  cores?: Record<string, string>;
  fontes?: FontFamilies;
}

/** Project-wide style, including font registrations and overrides by theme id. */
export interface ProjectStyle extends ThemeStyle {
  fontes?: FontFamilies & { arquivos?: ProjectFont[] };
  temas?: Record<string, ThemeStyle>;
}

/** Sanitized project style returned to the browser, including the served font addresses. */
export interface PresentationStyle {
  colors: Record<string, string>;
  families: FontFamilies;
  themes: Record<string, { colors: Record<string, string>; families: FontFamilies }>;
  faces: ProjectFont[];
  namespace: string;
}

const knownColors = new Set(colorRoles.map(({ name }) => name));
const fontKeys = new Set<string>(fontRoles);
const object = (value: unknown): value is Record<string, unknown> => !!value && typeof value === "object" && !Array.isArray(value);
const familyName = (value: unknown): value is string => typeof value === "string" && value.trim().length > 0 && !/[\u0000-\u001f\u007f]/.test(value);
const hex = /^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i;
const weight = "(?:[1-9][0-9]{0,2}|1000)";
/** Patterns shared with the JSON Schema for literal colors, family names and CSS font weights. */
export const colorPattern = "^(?:#[0-9a-fA-F]{3,4}|#[0-9a-fA-F]{6}|#[0-9a-fA-F]{8}|[a-zA-Z]+(?:\\([a-zA-Z0-9#.,%()+/ -]+\\))?)$";
export const familyPattern = "^(?=.*\\S)[^\\x00-\\x1f\\x7f]+$";
export const weightPattern = `^${weight}(?: ${weight})?$`;
const weightRegex = new RegExp(weightPattern);
const colorRegex = new RegExp(colorPattern);

/** Returns whether a project accent is a CSS hex color. */
export function isHexColor(value: unknown): value is string {
  return typeof value === "string" && hex.test(value);
}

function validColor(value: unknown): value is string {
  if (typeof value !== "string" || !colorRegex.test(value)) return false;
  // Bun.color accepts the first color of a CSS value. Require one complete value.
  let nesting = 0;
  for (let i = 0; i < value.length; i++) {
    if (value[i] === "(") nesting++;
    if (value[i] === ")" && (--nesting < 0 || (nesting === 0 && i !== value.length - 1))) return false;
  }
  return nesting === 0 && Bun.color(value, "css") !== null;
}

function fontAddress(value: unknown, folder: string, id: string): string | null {
  if (typeof value !== "string" || !value || /[\u0000-\u001f\u007f\\]/.test(value)) return null;
  if (/^(?:https?:)?\/\//i.test(value)) {
    try {
      return new URL(value, "http://localhost").hostname ? value : null;
    } catch {
      return null;
    }
  }
  if (value.startsWith("/") || /^[a-z][a-z\d+.-]*:/i.test(value) || value.split("/").includes("..")) return null;
  try {
    const file = projectFile(folder, value);
    if (!file) return null;
    const target = relative(realpathSync(folder), realpathSync(file));
    if (target === ".." || target.startsWith(`..${sep}`) || isAbsolute(target)) return null;
  } catch {
    // The file can disappear between checking its type and resolving symlinks.
    return null;
  }
  return `/arquivos/${encodeURIComponent(id)}/${value.split("/").map(encodeURIComponent).join("/")}`;
}

type Report = (message: string) => void;

function parseThemeStyle(data: Record<string, unknown>, path: string, report: Report, allowFiles = false) {
  const colors: Record<string, string> = {};
  const families: FontFamilies = {};
  if (data.cores !== undefined && !object(data.cores)) report(`${path}.cores must be an object.`);
  if (object(data.cores)) for (const [name, value] of Object.entries(data.cores)) {
    if (!knownColors.has(name)) report(`${path}.cores: unknown color token "${name}".`);
    else if (!validColor(value)) report(`${path}.cores.${name}: invalid CSS color ${JSON.stringify(value)}.`);
    else colors[name] = value;
  }
  if (data.fontes !== undefined && !object(data.fontes)) report(`${path}.fontes must be an object.`);
  if (object(data.fontes)) for (const [name, value] of Object.entries(data.fontes)) {
    if (allowFiles && name === "arquivos") continue;
    if (!fontKeys.has(name)) report(`${path}.fontes: unknown font role "${name}".`);
    else if (!familyName(value)) report(`${path}.fontes.${name}: font family must have a name.`);
    else families[name as FontRole] = value.trim();
  }
  return { colors, families };
}

function parseFaces(value: unknown, folder: string, id: string, report: Report): ProjectFont[] {
  if (value === undefined) return [];
  if (!Array.isArray(value)) {
    report("estilo.fontes.arquivos must be a list.");
    return [];
  }
  const faces: ProjectFont[] = [];
  for (const [index, face] of value.entries()) {
    const path = `estilo.fontes.arquivos[${index}]`;
    if (!object(face)) {
      report(`${path} must be an object.`);
      continue;
    }
    const { familia, src, peso } = face;
    const address = fontAddress(src, folder, id);
    if (!familyName(familia)) report(`${path}.familia: font family must have a name.`);
    if (!address) report(`${path}.src: font file not found in the project or invalid URL: ${JSON.stringify(src)}.`);
    const [min, max] = typeof peso === "string" ? peso.split(" ").map(Number) : [];
    const validWeight = peso === undefined || (typeof peso === "string" && weightRegex.test(peso) && (max === undefined || min! <= max));
    if (!validWeight) report(`${path}.peso: expected a number from 1 to 1000 or an ascending range such as "400 800".`);
    if (familyName(familia) && address && validWeight) faces.push({ familia: familia.trim(), src: address, ...(typeof peso === "string" ? { peso } : {}) });
  }
  return faces;
}

/** Reads style settings once, skipping invalid values and optionally reporting each issue. */
export function resolveProjectStyle(
  value: unknown,
  folder: string,
  id: string,
  report: Report = () => {},
): PresentationStyle | undefined {
  if (value === undefined) return undefined;
  if (!object(value)) {
    report("estilo must be an object.");
    return undefined;
  }
  const global = parseThemeStyle(value, "estilo", report, true);
  const themes: PresentationStyle["themes"] = {};
  if (value.temas !== undefined && !object(value.temas)) report("estilo.temas must be an object.");
  if (object(value.temas)) for (const [theme, overrides] of Object.entries(value.temas)) {
    if (!Object.hasOwn(temas, theme)) report(`estilo.temas: unknown theme "${theme}".`);
    else if (!object(overrides)) report(`estilo.temas.${theme} must be an object.`);
    else {
      themes[theme] = parseThemeStyle(overrides, `estilo.temas.${theme}`, report);
    }
  }
  const faces = parseFaces(object(value.fontes) ? value.fontes.arquivos : undefined, folder, id, report);
  return { ...global, themes, faces, namespace: Bun.hash(JSON.stringify([id, faces])).toString(36) };
}
