/**
 * Slides diagnostics shared by the `doctor` command, the MCP tool and the TUI screen.
 *
 * Reads a slides directory the same way the presentation server does and reports, for every
 * presentation and every slide, what breaks the slide (unknown theme or layout, missing
 * required field, invalid slidesfy.json, missing media) and what deserves a look (unknown field,
 * missing speaker note, presentation without parts). At a root, it also checks each template of
 * `_templates/` in a group of its own. Read-only: it never writes files in the slides directory;
 * a native template is diagnosed from a temporary copy that is removed right after.
 *
 * Web pages of the layout `pagina` (spec 0014): a missing project page fails in the static
 * diagnosis; `diagnoseSlidesOnline` also requests each remote page, with a deadline, and warns
 * with `page-blocks-embedding` or `page-unreachable`. Without network the warnings appear and
 * the diagnosis still completes.
 */
import { existsSync, mkdtempSync, readdirSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join, resolve } from "node:path";
import { lerConfiguracao, listarPastas, montarDoProjeto } from "./content.ts";
import { resolveThemeId, temas } from "./themes/definicoes.ts";
import { universais } from "./universais.ts";
import { ARQUIVO_DO_PROJETO, gravarProjetoJson, lerProjetoJson, temProjetoJson } from "./projeto.ts";
import { readTemplate, rootTemplates, TEMPLATES_DIR, type TemplateEntry, type TemplateOrigin } from "./templates.ts";
import { campoDeMidia } from "./midia.ts";
import { BRAND_COLOR_ROLES, isRemote, projectFile, resolveMedia } from "./media.ts";
import { camposGerais, isRatio, type Proporcao } from "./themes/tipos.ts";
import { resolveProjectStyle } from "./style.ts";
import { inspectSlideFit } from "./export.ts";
import { campoDePagina, checkPageEmbedding, isRemotePage, resolvePageFile, type CheckPageOptions } from "./pagina.ts";

/** Severity of a finding. `fail` breaks the slide; `warn` is worth a look. */
export type Level = "fail" | "warn";

/** One finding about a slide or about the collection. */
export interface SlideIssue {
  level: Level;
  /** Source slide position, starting at 1. Absent for presentation-level findings. */
  slide?: number;
  /** Rendered page within the source slide, for browser fit findings. */
  page?: number;
  theme?: string;
  layout?: string;
  /** Stable code of a finding that tools may act on, such as `page-blocks-embedding`. */
  code?: string;
  message: string;
}

/** Diagnosis of one presentation. */
export interface PresentationReport {
  id: string;
  title: string;
  slides: number;
  /** Number of rendered pages for each source slide. */
  slidePages: { slide: number; pages: number; layout: string }[];
  parts: number;
  themes: string[];
  ratio: Proporcao;
  issues: SlideIssue[];
  /** `fail` when any issue fails, `warn` when only warnings, `ok` otherwise. */
  status: "ok" | Level;
}

/** Diagnosis of one template, root or native. */
export interface TemplateReport {
  id: string;
  origin: TemplateOrigin;
  /** Absolute folder of a root template; `null` for a native template. */
  path: string | null;
  title: string;
  slides: number;
  issues: SlideIssue[];
  status: "ok" | Level;
}

/** Full diagnosis of a slides directory. */
export interface SlidesReport {
  dir: string;
  /** Whether the directory holds a slidesfy.json, itself or in its subdirectories. */
  config: boolean;
  title: string;
  /** Default theme of the collection. */
  theme: string;
  camera: string;
  collectionIssues: SlideIssue[];
  presentations: PresentationReport[];
  /** Templates of `_templates/`, present only when the directory is a root and not a project. */
  templates?: TemplateReport[];
  summary: { presentations: number; templates: number; slides: number; fail: number; warn: number };
  /** `true` when nothing fails. */
  ok: boolean;
}

const generalFields = new Set(camposGerais.map((c) => c.nome));

/** A remote page found by the static diagnosis, checked later by {@link checkRemotePages}. */
interface RemotePage {
  at: { slide: number; theme: string; layout: string };
  url: string;
}

/** Remote pages of each presentation report, kept out of the JSON output. */
const remotePages = new WeakMap<PresentationReport, RemotePage[]>();

/** Reports an invalid ratio stored in a project file. */
function ratioIssue(value: unknown, field: string): SlideIssue | undefined {
  if (value !== undefined && !isRatio(value)) {
    return { level: "fail", message: `${field} must be "16:9" or "6:5". Got ${JSON.stringify(value)}.` };
  }
}

/** Diagnoses one project folder: settings, brand, style and every slide. */
function diagnosePresentation(id: string, folder: string, ratio?: Proporcao): PresentationReport {
  const presentation = montarDoProjeto(id, folder, ratio);
  const settings = lerProjetoJson(folder)!;
  const issues: SlideIssue[] = [];
  if (presentation.slides.length === 0) issues.push({ level: "fail", message: "slidesfy.json has no slide." });
  if (!settings.titulo) issues.push({ level: "warn", message: "No titulo in slidesfy.json: the folder name is used as title." });
  if (settings.tema) {
    const theme = resolveThemeId(settings.tema);
    if (theme !== settings.tema) issues.push({ level: "warn", message: `Theme ${settings.tema} was renamed to ${theme}: update tema in slidesfy.json.` });
    else if (!Object.hasOwn(temas, theme)) issues.push({ level: "fail", message: `Unknown project theme: ${theme}` });
  }
  const projectRatioIssue = ratioIssue(settings.proporcao, "Project proporcao");
  if (projectRatioIssue) issues.push(projectRatioIssue);
  const camera = settings.camera;
  if (camera !== undefined && camera !== true && camera !== false && camera !== "direita" && camera !== "esquerda" && camera !== "false") {
    issues.push({ level: "warn", message: `camera should be "direita", "esquerda" or false; got ${JSON.stringify(camera)}` });
  }
  // Brand: logo files inside the project and colors by known role, in hexadecimal.
  const brand = settings.marca ?? {};
  for (const key of ["logo", "logo_escuro"] as const) {
    const file = brand[key];
    if (file && !isRemote(file) && !projectFile(folder, file)) issues.push({ level: "fail", message: `Brand ${key} not found: ${file}` });
  }
  for (const [role, value] of Object.entries(brand.cores ?? {})) {
    if (!(BRAND_COLOR_ROLES as readonly string[]).includes(role)) issues.push({ level: "warn", message: `Unknown brand color role ${role}: use ${BRAND_COLOR_ROLES.join(", ")}.` });
    else if (!/^#[0-9a-f]{3,8}$/i.test(String(value))) issues.push({ level: "fail", message: `Brand color ${role} should be hexadecimal, like #15626A; got ${JSON.stringify(value)}` });
  }
  resolveProjectStyle(settings.estilo, folder, id, (message) => issues.push({ level: "warn", message }));
  const firstPages = presentation.slides.filter((slide) => (slide.continuacao?.pagina ?? 1) === 1);
  const pages: RemotePage[] = [];
  firstPages.forEach((slide, index) => {
    const at = { slide: (slide.continuacao?.origem ?? index) + 1, theme: slide.tema, layout: slide.layout };
    const source = settings.slides[at.slide - 1];
    const slideRatioIssue = ratioIssue(source?.proporcao, "Slide proporcao");
    if (slideRatioIssue) issues.push({ ...slideRatioIssue, ...at });
    for (const aviso of slide.avisos) issues.push({ level: "fail", ...at, message: aviso });
    const layout = universais[slide.layout] ?? temas[slide.tema]?.layouts.find((l) => l.nome === slide.layout);
    if (layout) {
      const known = new Set(layout.campos.map((c) => c.nome));
      for (const field of Object.keys(slide.campos)) {
        if (!known.has(field) && !generalFields.has(field)) issues.push({ level: "warn", ...at, message: `Field ${field} is not part of layout ${slide.layout} and is ignored.` });
      }
      for (const field of layout.campos.filter((c) => c.tipo === "imagem")) {
        const file = campoDeMidia(slide.campos[field.nome])?.src ?? "";
        if (file && !isRemote(file) && !resolveMedia(folder, folder, file)) issues.push({ level: "fail", ...at, message: `Media not found: ${file} (looked in the project root, assets/images, assets/videos and assets/audio)` });
      }
      for (const field of layout.campos.filter((c) => c.tipo === "lista" && c.obrigatorio)) {
        const value = slide.campos[field.nome];
        if (value !== undefined && !Array.isArray(value)) issues.push({ level: "warn", ...at, message: `Field ${field.nome} should be a list.` });
      }
      if (layout.corpo && !slide.corpo) issues.push({ level: "warn", ...at, message: "Layout reads the corpo field, but the slide has none." });
    }
    const page = slide.layout === "pagina" ? campoDePagina(slide.campos["pagina"]) : null;
    if (page && isRemotePage(page.src)) pages.push({ at, url: page.src });
    else if (page && !resolvePageFile(folder, folder, page.src)) {
      issues.push({ level: "fail", ...at, code: "page-not-found", message: `Page not found: ${page.src} (looked in the project and in assets/pages)` });
    }
    const audio = campoDeMidia(slide.campos["audio"])?.src ?? "";
    if (audio && !isRemote(audio) && !resolveMedia(folder, folder, audio)) issues.push({ level: "fail", ...at, message: `Audio not found: ${audio}` });
    if (!slide.fala) issues.push({ level: "warn", ...at, message: "No speaker note (fala)." });
  });
  if (presentation.slides.length > 6 && presentation.partes.length === 0) issues.push({ level: "warn", message: "No parts: the timeline and the slide trail stay empty." });
  const fail = issues.some((i) => i.level === "fail");
  const report: PresentationReport = {
    id,
    title: presentation.titulo,
    slides: presentation.slides.length,
    slidePages: firstPages.map((slide, index) => ({
      slide: (slide.continuacao?.origem ?? index) + 1, pages: slide.continuacao?.total ?? 1, layout: slide.layout,
    })),
    parts: presentation.partes.length,
    themes: [...new Set(presentation.slides.map((s) => s.tema))],
    ratio: presentation.proporcao,
    issues,
    status: fail ? "fail" : issues.length ? "warn" : "ok",
  };
  if (pages.length) remotePages.set(report, pages);
  return report;
}

/** Status of a report from its issues. */
const statusOf = (issues: SlideIssue[]): "ok" | Level => (issues.some((i) => i.level === "fail") ? "fail" : issues.length ? "warn" : "ok");

/**
 * Requests every remote page (layout `pagina`) of the presentations of a report, in parallel
 * and with a deadline, and adds the warnings `page-blocks-embedding` and `page-unreachable`.
 * Never throws: a machine without network gets `page-unreachable` warnings.
 */
export async function checkRemotePages(report: SlidesReport, options: CheckPageOptions = {}): Promise<SlidesReport> {
  const cache = new Map<string, ReturnType<typeof checkPageEmbedding>>();
  await Promise.all(report.presentations.map(async (presentation) => {
    const pages = remotePages.get(presentation) ?? [];
    for (const { at, url } of pages) {
      if (!cache.has(url)) cache.set(url, checkPageEmbedding(url, { timeoutMs: 4000, ...options }));
    }
    for (const { at, url } of pages) {
      const result = await cache.get(url)!;
      if (result.status === "embeddable") continue;
      const issue: SlideIssue = result.status === "blocked"
        ? { level: "warn", ...at, code: "page-blocks-embedding", message: `Page forbids embedding (${result.reason}): ${url}. The slide shows its captura, or a link to open it in a new tab.` }
        : { level: "warn", ...at, code: "page-unreachable", message: `Page did not answer (${result.reason}): ${url}` };
      presentation.issues.push(issue);
      report.summary.warn++;
    }
    presentation.status = statusOf(presentation.issues);
  }));
  return report;
}

/** Static diagnosis plus the check of the remote pages. Used by the CLI and the MCP tool. */
export async function diagnoseSlidesOnline(dir: string, ratio?: Proporcao, options: CheckPageOptions = {}): Promise<SlidesReport> {
  return checkRemotePages(diagnoseSlides(dir, ratio), options);
}

/** Messages about local files that a native template names but the binary does not ship. */
const MISSING_FILE = /^(Media not found|Audio not found|Brand logo(_escuro)? not found)/;

/**
 * Diagnoses one template with the same checks as a project. A root template is read in place.
 * A native template is written to a temporary folder first; the media files it names as
 * examples are not part of the binary, so their absence is a warning instead of a failure.
 */
export function diagnoseTemplate(entry: TemplateEntry, ratio?: Proporcao): TemplateReport {
  const base = { id: entry.id, origin: entry.origin, path: entry.path, title: entry.title, slides: entry.slides };
  if (entry.error) return { ...base, issues: [{ level: "fail", message: entry.error }], status: "fail" };
  let report: PresentationReport;
  if (entry.origin === "root") report = diagnosePresentation(entry.id, entry.path!, ratio);
  else {
    const folder = mkdtempSync(join(tmpdir(), "slidesfy-template-"));
    try {
      gravarProjetoJson(folder, readTemplate(entry));
      report = diagnosePresentation(entry.id, folder, ratio);
    } finally {
      rmSync(folder, { recursive: true, force: true });
    }
    report.issues = report.issues.map((issue) => issue.level === "fail" && MISSING_FILE.test(issue.message)
      ? { ...issue, level: "warn" as const, message: `${issue.message} (example file of the native template: add it to the project)` }
      : issue);
  }
  const fail = report.issues.some((i) => i.level === "fail");
  return { ...base, slides: report.slides, issues: report.issues, status: fail ? "fail" : report.issues.length ? "warn" : "ok" };
}

/** Diagnoses every presentation of a slides directory. */
export function diagnoseSlides(dirInput: string, ratio?: Proporcao): SlidesReport {
  const dir = resolve(dirInput);
  const collectionIssues: SlideIssue[] = [];
  if (!existsSync(dir)) collectionIssues.push({ level: "fail", message: `Directory not found: ${dir}` });

  // Every project folder must hold a readable slidesfy.json before its slides can be read.
  const candidates = existsSync(dir) ? (temProjetoJson(dir) ? [dir] : readdirSync(dir).map((n) => join(dir, n)).filter((p) => !basename(p).startsWith(".") && !basename(p).startsWith("_") && statSync(p).isDirectory() && temProjetoJson(p))) : [];
  const unreadable = new Set<string>();
  for (const folder of candidates) {
    try {
      lerProjetoJson(folder);
    } catch (error) {
      unreadable.add(folder);
      collectionIssues.push({ level: "fail", message: candidates.length > 1 ? `${basename(folder)}: ${(error as Error).message}` : (error as Error).message });
    }
  }
  const folders = existsSync(dir) ? listarPastas(dir).filter((p) => !unreadable.has(p.caminho)) : [];
  if (existsSync(dir) && candidates.length === 0 && !rootTemplates(dir).length) collectionIssues.push({ level: "fail", message: `No ${ARQUIVO_DO_PROJETO} in the directory or its subdirectories: run slidesfy init to start a project.` });
  else if (existsSync(dir) && candidates.length === 0) collectionIssues.push({ level: "warn", message: "No project in the root yet: run slidesfy init <project> --template <name> to start one." });

  const presentations: PresentationReport[] = folders.map(({ id, caminho: folder }) => diagnosePresentation(id, folder, ratio));
  const templates = existsSync(dir) && !temProjetoJson(dir) ? rootTemplates(dir).map((entry) => diagnoseTemplate(entry, ratio)) : undefined;

  const all = [...collectionIssues, ...presentations.flatMap((p) => p.issues), ...(templates ?? []).flatMap((t) => t.issues)];
  // Settings shown in the summary: the project itself, or the first project of a library.
  const settings = folders[0] ? lerConfiguracao(folders[0].caminho) : {};
  const title = folders[0]?.caminho === dir ? settings.titulo : undefined;
  return {
    dir,
    config: candidates.length > 0,
    title: title ?? (basename(dir) || dir),
    theme: resolveThemeId(settings.tema ?? "default"),
    camera: settings.camera === false || settings.camera === "false" ? "off" : settings.camera === "esquerda" ? "esquerda" : "direita",
    collectionIssues,
    presentations,
    ...(templates ? { templates } : {}),
    summary: {
      presentations: presentations.length,
      templates: templates?.length ?? 0,
      slides: presentations.reduce((n, p) => n + p.slides, 0),
      fail: all.filter((i) => i.level === "fail").length,
      warn: all.filter((i) => i.level === "warn").length,
    },
    ok: !all.some((i) => i.level === "fail"),
  };
}

/** Adds browser fit findings to the static report. */
export async function diagnoseSlidesFit(dir: string, ratio?: Proporcao, options: CheckPageOptions = {}): Promise<SlidesReport> {
  const report = await diagnoseSlidesOnline(dir, ratio, options);
  const ids = report.presentations.filter(({ slides }) => slides > 0).map(({ id }) => id);
  if (ids.length === 0) return report;
  // A broken project file prevents the server from loading a library. Valid siblings still render individually.
  const sources = report.collectionIssues.some(({ level }) => level === "fail")
    ? ids.map((id) => ({ dir: join(report.dir, id), ids: [id] }))
    : [{ dir: report.dir, ids }];
  const overflows = await inspectSlideFit(sources, ratio);
  for (const presentation of report.presentations) {
    const pages = overflows.get(presentation.id) ?? [];
    if (!pages.length) continue;
    presentation.issues.push(...pages.map((page) => ({ ...page, level: "fail" as const, message: "Page does not fit the layout." })));
    presentation.status = "fail";
    report.summary.fail += pages.length;
    report.ok = false;
  }
  return report;
}

/** Renders a report as plain text for the terminal. */
export function formatSlidesReport(report: SlidesReport): string {
  const mark = { ok: "✓", warn: "!", fail: "✗" } as const;
  const lines = [
    `${report.title}`,
    `${report.dir}`,
    `${report.summary.presentations} presentations, ${report.summary.templates ? `${report.summary.templates} templates, ` : ""}${report.summary.slides} slides, ${report.summary.fail} failures, ${report.summary.warn} warnings`,
    "",
  ];
  for (const issue of report.collectionIssues) lines.push(`${mark[issue.level]} ${issue.message}`);
  if (report.collectionIssues.length) lines.push("");
  for (const p of report.presentations) {
    lines.push(`${mark[p.status]} ${p.id}  ${p.title}  (${p.slides} slides, ${p.parts} parts, theme ${p.themes.join(", ") || report.theme}, ${p.ratio})`);
    for (const { slide, pages, layout } of p.slidePages) {
      lines.push(`    slide ${String(slide).padStart(2, "0")} ${layout}: ${pages} ${pages === 1 ? "page" : "pages"}`);
    }
    for (const issue of p.issues) {
      const page = issue.page === undefined ? "" : `, page ${issue.page}`;
      const location = issue.slide ? `slide ${String(issue.slide).padStart(2, "0")}${page} ${issue.layout ?? ""}: ` : "";
      lines.push(`    ${mark[issue.level]} ${location}${issue.message}`);
    }
  }
  if (report.templates?.length) {
    lines.push("", `Templates (${TEMPLATES_DIR}/)`);
    for (const t of report.templates) {
      lines.push(`${mark[t.status]} ${t.id}  ${t.title}  (${t.slides} slides)`);
      for (const issue of t.issues) {
        const location = issue.slide ? `slide ${String(issue.slide).padStart(2, "0")} ${issue.layout ?? ""}: ` : "";
        lines.push(`    ${mark[issue.level]} ${location}${issue.message}`);
      }
    }
  }
  return lines.join("\n");
}
