/**
 * Slides diagnostics shared by the `doctor` command, the MCP tool and the TUI screen.
 *
 * Reads a slides directory the same way the presentation server does and reports, for every
 * presentation and every slide, what breaks the slide (unknown theme or layout, missing
 * required field, invalid slidesfy.json, missing media) and what deserves a look (unknown field,
 * missing speaker note, presentation without parts). Read-only: it never writes files.
 */
import { existsSync, readdirSync, statSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { lerConfiguracao, listarPastas, montarDoProjeto } from "./content.ts";
import { resolveThemeId, temas } from "./themes/definicoes.ts";
import { universais } from "./universais.ts";
import { ARQUIVO_DO_PROJETO, lerProjetoJson, temProjetoJson } from "./projeto.ts";
import { campoDeMidia } from "./midia.ts";
import { BRAND_COLOR_ROLES, isRemote, projectFile, resolveMedia } from "./media.ts";
import { camposGerais, isRatio, type Proporcao } from "./themes/tipos.ts";
import { resolveProjectStyle } from "./style.ts";
import { inspectSlideFit } from "./export.ts";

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
  summary: { presentations: number; slides: number; fail: number; warn: number };
  /** `true` when nothing fails. */
  ok: boolean;
}

const generalFields = new Set(camposGerais.map((c) => c.nome));

/** Reports an invalid ratio stored in a project file. */
function ratioIssue(value: unknown, field: string): SlideIssue | undefined {
  if (value !== undefined && !isRatio(value)) {
    return { level: "fail", message: `${field} must be "16:9" or "6:5". Got ${JSON.stringify(value)}.` };
  }
}

/** Diagnoses every presentation of a slides directory. */
export function diagnoseSlides(dirInput: string, ratio?: Proporcao): SlidesReport {
  const dir = resolve(dirInput);
  const collectionIssues: SlideIssue[] = [];
  if (!existsSync(dir)) collectionIssues.push({ level: "fail", message: `Directory not found: ${dir}` });

  // Every project folder must hold a readable slidesfy.json before its slides can be read.
  const candidates = existsSync(dir) ? (temProjetoJson(dir) ? [dir] : readdirSync(dir).map((n) => join(dir, n)).filter((p) => !basename(p).startsWith(".") && statSync(p).isDirectory() && temProjetoJson(p))) : [];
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
  if (existsSync(dir) && candidates.length === 0) collectionIssues.push({ level: "fail", message: `No ${ARQUIVO_DO_PROJETO} in the directory or its subdirectories: run slidesfy init to start a project.` });

  const presentations: PresentationReport[] = folders.map(({ id, caminho: folder }) => {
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
          if (file && !isRemote(file) && !resolveMedia(folder, folder, file)) issues.push({ level: "fail", ...at, message: `Media not found: ${file} (looked in the project root, assets/images and assets/videos)` });
        }
        for (const field of layout.campos.filter((c) => c.tipo === "lista" && c.obrigatorio)) {
          const value = slide.campos[field.nome];
          if (value !== undefined && !Array.isArray(value)) issues.push({ level: "warn", ...at, message: `Field ${field.nome} should be a list.` });
        }
        if (layout.corpo && !slide.corpo) issues.push({ level: "warn", ...at, message: "Layout reads the corpo field, but the slide has none." });
      }
      const audio = campoDeMidia(slide.campos["audio"])?.src ?? "";
      if (audio && !isRemote(audio) && !resolveMedia(folder, folder, audio)) issues.push({ level: "fail", ...at, message: `Audio not found: ${audio}` });
      if (!slide.fala) issues.push({ level: "warn", ...at, message: "No speaker note (fala)." });
    });
    if (presentation.slides.length > 6 && presentation.partes.length === 0) issues.push({ level: "warn", message: "No parts: the timeline and the slide trail stay empty." });
    const fail = issues.some((i) => i.level === "fail");
    return {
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
  });

  const all = [...collectionIssues, ...presentations.flatMap((p) => p.issues)];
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
    summary: {
      presentations: presentations.length,
      slides: presentations.reduce((n, p) => n + p.slides, 0),
      fail: all.filter((i) => i.level === "fail").length,
      warn: all.filter((i) => i.level === "warn").length,
    },
    ok: !all.some((i) => i.level === "fail"),
  };
}

/** Adds browser fit findings to the static report. */
export async function diagnoseSlidesFit(dir: string, ratio?: Proporcao): Promise<SlidesReport> {
  const report = diagnoseSlides(dir, ratio);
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
    `${report.summary.presentations} presentations, ${report.summary.slides} slides, ${report.summary.fail} failures, ${report.summary.warn} warnings`,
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
  return lines.join("\n");
}
