/**
 * Project templates of a Slidesfy root. A root is the folder where the command runs: each
 * direct subfolder with `slidesfy.json` is a project, and `_templates/` holds the root's own
 * templates, one per subfolder, each a project folder copied whole by `slidesfy init`.
 * Native templates are the complete `modelo.json` of every theme skill, imported at build
 * time so the compiled binary carries them without the repository.
 *
 * Also creates projects from a template (standard folders and copy), shared by `slidesfy init`
 * and the presentation server.
 *
 * Lookup by name checks `_templates/` of the root first and then the native templates. When
 * both have the same name, the root template wins and the native one is listed as shadowed.
 *
 * A template accepts the themes of its theme family (spec 0015): a template written for a theme
 * of the default family opens in any theme of that family, so a project can be created from it
 * in another theme of the family by rewriting only the top-level `tema`.
 */
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { ASSET_DIRS } from "./media.ts";
import { gravarProjetoJson, lerProjetoJson, temProjetoJson, type ProjetoJson } from "./projeto.ts";
import { resolveThemeId, temas, themeFamily } from "./themes/definicoes.ts";
import { normalizeRatio, type Proporcao } from "./themes/tipos.ts";
import chalkboard from "../../skills/slidesfy-theme-chalkboard/modelo.json";
import blocks from "../../skills/slidesfy-theme-blocks/modelo.json";
import changelog from "../../skills/slidesfy-theme-changelog/modelo.json";
import classic from "../../skills/slidesfy-theme-classic/modelo.json";
import dark from "../../skills/slidesfy-theme-dark/modelo.json";
import defaultModel from "../../skills/slidesfy-theme-default/modelo.json";
import editorial from "../../skills/slidesfy-theme-editorial/modelo.json";
import gradient from "../../skills/slidesfy-theme-gradient/modelo.json";
import minimal from "../../skills/slidesfy-theme-minimal/modelo.json";
import neon from "../../skills/slidesfy-theme-neon/modelo.json";
import paper from "../../skills/slidesfy-theme-paper/modelo.json";
import pitch from "../../skills/slidesfy-theme-pitch/modelo.json";
import poster from "../../skills/slidesfy-theme-poster/modelo.json";
import technical from "../../skills/slidesfy-theme-technical/modelo.json";

/** Folder of a root that holds its own templates. */
export const TEMPLATES_DIR = "_templates";

/** Where a template comes from: `_templates/` of the root or the binary itself. */
export type TemplateOrigin = "root" | "native";

/** One template, root or native, in the same shape. */
export interface TemplateEntry {
  /** Name used by `init --template` and `templates <name>`. */
  id: string;
  origin: TemplateOrigin;
  /** Absolute folder of a root template; `null` for a native template. */
  path: string | null;
  title: string;
  theme: string;
  ratio: Proporcao;
  slides: number;
  /** Themes a project created from this template may use: the theme family of its theme, or only its theme. */
  themes: string[];
  /** True for a native template hidden by a root template with the same name. */
  shadowed: boolean;
  /** Reading error of a root template whose slidesfy.json is invalid. */
  error?: string;
}

const nativeSources: Record<string, unknown> = {
  default: defaultModel, dark, chalkboard, gradient, blocks, paper, neon, editorial, technical, pitch, minimal, classic, poster, changelog,
};

/** Native template ids, in the order of the theme catalog. */
export function nativeTemplateIds(): string[] {
  return Object.keys(temas).filter((id) => Object.hasOwn(nativeSources, id));
}

/** Deep copy of a native template, or `null` when the name is not a native template. */
export function nativeTemplate(id: string): ProjetoJson | null {
  if (!Object.hasOwn(nativeSources, id)) return null;
  return structuredClone(nativeSources[id]) as ProjetoJson;
}

/** Folder that holds the templates of a root. */
export const templatesDir = (root: string) => join(resolve(root), TEMPLATES_DIR);

/** Summary fields of a template read from its project file. */
function summaryOf(project: ProjetoJson | null, fallbackTitle: string) {
  const theme = resolveThemeId(String(project?.tema ?? "default"));
  const ratio = normalizeRatio(project?.proporcao) ?? temas[theme]?.proporcoes[0] ?? "16:9";
  return {
    title: typeof project?.titulo === "string" && project.titulo ? project.titulo : fallbackTitle,
    theme, ratio, slides: Array.isArray(project?.slides) ? project.slides.length : 0,
    themes: templateThemes(theme),
  };
}

/**
 * Themes accepted by a template whose own theme is `theme`: the registered themes of its
 * family, in registry order, or only the theme itself when it has no family.
 */
export function templateThemes(theme: string): string[] {
  const family = themeFamily(theme).filter((id) => Object.hasOwn(temas, id));
  return family.includes(theme) ? family : [theme];
}

/**
 * Short label of the themes a template accepts: `default family (7)` when it takes a whole
 * theme family, or the theme id when it takes only its own theme.
 */
export function templateThemesLabel(t: Pick<TemplateEntry, "theme" | "themes">): string {
  if (t.themes.length <= 1) return t.theme;
  return `${temas[t.theme]?.familia || t.themes[0]} family (${t.themes.length})`;
}

/**
 * Checks the theme asked for a project created from a template. Returns the canonical theme id
 * when the template accepts it, or the reason in English, citing the accepted themes.
 */
export function checkTemplateTheme(entry: TemplateEntry, requested: string): { ok: true; theme: string } | { ok: false; message: string } {
  const theme = resolveThemeId(requested.trim());
  if (theme === entry.theme || entry.themes.includes(theme)) return { ok: true, theme };
  const accepted = entry.themes.join(", ");
  const why = Object.hasOwn(temas, theme) ? `${theme} is not in the theme family of ${entry.theme}` : `unknown theme ${theme}`;
  return { ok: false, message: `Template ${entry.id} accepts only these themes: ${accepted} (${why}).` };
}

/** Templates of `_templates/` of a root, sorted by name. Folders starting with `.` or `_` are skipped. */
export function rootTemplates(root: string): TemplateEntry[] {
  const dir = templatesDir(root);
  if (!existsSync(dir) || !statSync(dir).isDirectory()) return [];
  return readdirSync(dir)
    .sort()
    .filter((name) => !name.startsWith(".") && !name.startsWith("_"))
    .map((name) => ({ name, path: join(dir, name) }))
    .filter(({ path }) => statSync(path).isDirectory() && temProjetoJson(path))
    .map(({ name, path }) => {
      try {
        return { id: name, origin: "root" as const, path, shadowed: false, ...summaryOf(lerProjetoJson(path), name) };
      } catch (cause) {
        return { id: name, origin: "root" as const, path, shadowed: false, ...summaryOf(null, name), error: (cause as Error).message };
      }
    });
}

/** Native templates, one per theme. */
export function nativeTemplates(): TemplateEntry[] {
  return nativeTemplateIds().map((id) => ({
    id, origin: "native" as const, path: null, shadowed: false, ...summaryOf(nativeTemplate(id), id),
  }));
}

/**
 * Every template visible from a root: the root templates first, then the native ones. A
 * native template with the name of a root template is kept in the list, marked as shadowed.
 */
export function listTemplates(root: string): TemplateEntry[] {
  const own = rootTemplates(root);
  const names = new Set(own.map((t) => t.id));
  return [...own, ...nativeTemplates().map((t) => ({ ...t, shadowed: names.has(t.id) }))];
}

/** Finds a template by name: `_templates/` of the root first, then the native templates. */
export function resolveTemplate(root: string, name: string): TemplateEntry | null {
  return rootTemplates(root).find((t) => t.id === name)
    ?? nativeTemplates().find((t) => t.id === name)
    ?? null;
}

/** Project file of a template. Throws when a root template holds invalid JSON. */
export function readTemplate(entry: TemplateEntry): ProjetoJson {
  if (entry.origin === "native") return nativeTemplate(entry.id)!;
  const project = lerProjetoJson(entry.path!);
  if (!project) throw new Error(`No slidesfy.json in ${entry.path}`);
  return project;
}

/** Files of a root template, relative to its folder. Native templates have only slidesfy.json. */
export function templateFiles(entry: TemplateEntry): string[] {
  if (entry.origin === "native") return ["slidesfy.json"];
  const files: string[] = [];
  const walk = (folder: string, prefix: string) => {
    for (const name of readdirSync(folder).sort()) {
      const path = join(folder, name);
      const relative = prefix ? `${prefix}/${name}` : name;
      if (statSync(path).isDirectory()) walk(path, relative);
      else files.push(relative);
    }
  };
  walk(entry.path!, "");
  return files;
}

/** Full description of one template: summary, files and the layout of each slide. */
export function describeTemplate(root: string, name: string) {
  const entry = resolveTemplate(root, name);
  if (!entry) return undefined;
  let layouts: string[] = [];
  let description = "";
  if (!entry.error) {
    const project = readTemplate(entry);
    layouts = project.slides.map((slide) => String(slide?.layout ?? ""));
    description = typeof project.descricao === "string" ? project.descricao : "";
  }
  const shadows = entry.origin === "root" && nativeTemplateIds().includes(entry.id);
  return { ...entry, description, shadows, files: templateFiles(entry), layouts };
}

/** Folders at the project root, next to `assets/`, created by every `init`. */
export const PROJECT_DIRS = { script: "roteiro", recording: "gravacao", export: "export" } as const;

/** Every standard folder of a project, relative to its root. */
export const standardFolders = (): string[] => [...Object.values(ASSET_DIRS), ...Object.values(PROJECT_DIRS)];

/** Creates the standard folders of a project, each with a `.gitkeep`, and the assets README. */
export function createStandardFolders(dir: string): void {
  for (const folder of standardFolders()) {
    mkdirSync(join(dir, folder), { recursive: true });
    const keep = join(dir, folder, ".gitkeep");
    if (!existsSync(keep)) writeFileSync(keep, "");
  }
  const readme = join(dir, "assets", "README.md");
  if (!existsSync(readme)) writeFileSync(readme, assetsReadme());
}

/**
 * Copies a template into a project folder: the whole tree of a root template, or the project
 * file of a native template. Files already in the folder are kept. Rewrites only `titulo`, and
 * the top-level `tema` when `theme` differs from the template theme (check it first with
 * {@link checkTemplateTheme}). Slides with a `tema` of their own are left as they are.
 */
export function copyTemplate(entry: TemplateEntry, dir: string, title: string, theme?: string): void {
  mkdirSync(dir, { recursive: true });
  const retheme = theme && theme !== entry.theme ? { tema: theme } : {};
  if (entry.origin === "root") {
    for (const name of readdirSync(entry.path!)) {
      cpSync(join(entry.path!, name), join(dir, name), { recursive: true, force: false, errorOnExist: false });
    }
    const project = lerProjetoJson(dir)!;
    gravarProjetoJson(dir, { ...project, titulo: title, ...retheme });
  } else {
    gravarProjetoJson(dir, { ...readTemplate(entry), titulo: title, ...retheme });
  }
}

/** Explains the asset folders to whoever opens the project. */
export function assetsReadme(): string {
  return [
    "# Assets",
    "",
    "Files used by the slides of this project.",
    "",
    "| Folder | What goes there |",
    "| --- | --- |",
    "| `brand/` | Logos named in `marca` of `slidesfy.json`. |",
    "| `images/` | Images used by the slides. |",
    "| `videos/` | Videos (`.mp4`, `.webm`, `.mov`) used by the slides. |",
    "| `audio/` | Audio files (`.mp3`, `.wav`, `.ogg`, `.m4a`) used by the slides. |",
    "| `pages/` | HTML pages shown inside a slide. |",
    "",
    "A slide names the file in a media field, as `\"imagem\": \"diagrama.png\"`, `\"video\": \"abertura.mp4\"` or `\"audio\": \"depoimento.mp3\"`.",
    "Slidesfy looks for it in the project root, in `assets/images`, in `assets/videos` and in `assets/audio`, in this order.",
    "",
    "The project root also holds `roteiro/` (script and notes), `gravacao/` (recordings) and `export/` (PNG and PDF from `slidesfy export`).",
    "",
  ].join("\n");
}

/** Why a project could not be created from a template, for the presentation server route. */
export type CreateProjectFailure = "not-root" | "invalid-name" | "exists" | "unknown-template" | "invalid-template" | "invalid-theme";

/**
 * Checks a new project folder name: one folder directly under the root, never hidden or
 * reserved. Returns null when valid, or the reason in English.
 */
export function projectNameIssue(name: string): string | null {
  if (!name) return "The folder name is empty.";
  if (name.length > 120) return "The folder name has more than 120 characters.";
  if (/[\\/]/.test(name) || name.includes("..")) return "The folder name cannot contain /, \\ or ..";
  if (name.startsWith("_") || name.startsWith(".")) return "The folder name cannot start with _ or .";
  if (/[\x00-\x1f<>:"|?*]/.test(name)) return "The folder name has a character that is not allowed in folder names.";
  return null;
}

/**
 * Creates `<root>/<name>/` from a template, like `slidesfy init <name> --template <template>`:
 * copies the template, rewrites the title and creates the standard folders. Only works at a
 * root (a folder without its own slidesfy.json) and never writes over an existing project.
 * With `themeInput`, the project takes that theme when the template accepts it (same theme or
 * same theme family); otherwise nothing is written and the reason is `invalid-theme`.
 */
export function createProjectFromTemplate(rootInput: string, templateName: string, nameInput: string, titleInput = "", themeInput = ""):
  { ok: true; id: string; dir: string; template: TemplateEntry; theme: string } | { ok: false; reason: CreateProjectFailure; message: string } {
  const root = resolve(rootInput);
  if (temProjetoJson(root)) return { ok: false, reason: "not-root", message: "The server serves a single project: projects are created only at a root." };
  const name = nameInput.trim();
  const issue = projectNameIssue(name);
  if (issue) return { ok: false, reason: "invalid-name", message: issue };
  const dir = join(root, name);
  if (temProjetoJson(dir)) return { ok: false, reason: "exists", message: `${name} is already a project.` };
  if (existsSync(dir) && !statSync(dir).isDirectory()) return { ok: false, reason: "exists", message: `${name} already exists and is not a folder.` };
  const template = resolveTemplate(root, templateName);
  if (!template) return { ok: false, reason: "unknown-template", message: `Unknown template: ${templateName}.` };
  if (template.error) return { ok: false, reason: "invalid-template", message: `Template ${templateName} is invalid: ${template.error}` };
  let theme = template.theme;
  if (themeInput.trim()) {
    const check = checkTemplateTheme(template, themeInput);
    if (!check.ok) return { ok: false, reason: "invalid-theme", message: check.message };
    theme = check.theme;
  }
  copyTemplate(template, dir, titleInput.trim() || name, theme);
  createStandardFolders(dir);
  return { ok: true, id: name, dir, template, theme };
}
