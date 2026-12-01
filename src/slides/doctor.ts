/**
 * Slides diagnostics shared by the `doctor` command, the MCP tool and the TUI screen.
 *
 * Reads a slides directory the same way the presentation server does and reports, for every
 * presentation and every slide, what breaks the slide (unknown theme or layout, missing
 * required field, invalid frontmatter, missing image) and what deserves a look (unknown field,
 * missing speaker note, presentation without parts). Read-only: it never writes files.
 */
import { existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { carregarApresentacao, carregarColecao, lerConfiguracao, listarPastas, pastaDaApresentacao } from "./content.ts";
import { legacyThemeIds, temas } from "./themes/definicoes.ts";
import { LAYOUT_LOUSA } from "./lousa.ts";
import { BRAND_COLOR_ROLES, isRemote, projectFile, resolveMedia } from "./media.ts";
import { camposGerais } from "./themes/tipos.ts";

/** Severity of a finding. `fail` breaks the slide; `warn` is worth a look. */
export type Level = "fail" | "warn";

/** One finding about a slide or about the collection. */
export interface SlideIssue {
  level: Level;
  /** Slide position, starting at 1. Absent for findings about the presentation itself. */
  slide?: number;
  theme?: string;
  layout?: string;
  message: string;
}

/** Diagnosis of one presentation. */
export interface PresentationReport {
  id: string;
  title: string;
  slides: number;
  parts: number;
  themes: string[];
  issues: SlideIssue[];
  /** `fail` when any issue fails, `warn` when only warnings, `ok` otherwise. */
  status: "ok" | Level;
}

/** Full diagnosis of a slides directory. */
export interface SlidesReport {
  dir: string;
  /** Whether the directory has a `slidesfy.toml`. */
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

/** Diagnoses every presentation of a slides directory. */
export function diagnoseSlides(dirInput: string): SlidesReport {
  const dir = resolve(dirInput);
  const collectionIssues: SlideIssue[] = [];
  const configPath = join(dir, "slidesfy.toml");
  const config = existsSync(configPath);
  let settings: ReturnType<typeof lerConfiguracao> = {};
  if (!existsSync(dir)) {
    collectionIssues.push({ level: "fail", message: `Directory not found: ${dir}` });
  } else {
    try {
      settings = lerConfiguracao(dir);
    } catch (error) {
      collectionIssues.push({ level: "fail", message: `slidesfy.toml is not valid TOML: ${(error as Error).message}` });
    }
    if (!config) collectionIssues.push({ level: "warn", message: "No slidesfy.toml: default theme, camera area and labels use built-in defaults." });
    if (settings.tema && legacyThemeIds[settings.tema]) collectionIssues.push({ level: "warn", message: `Theme ${settings.tema} was renamed to ${legacyThemeIds[settings.tema]}: update tema in slidesfy.toml.` });
    else if (settings.tema && !temas[settings.tema]) collectionIssues.push({ level: "fail", message: `Unknown default theme in slidesfy.toml: ${settings.tema}` });
    const camera = settings.camera;
    if (camera !== undefined && camera !== true && camera !== false && camera !== "direita" && camera !== "esquerda" && camera !== "false") {
      collectionIssues.push({ level: "warn", message: `camera should be "direita", "esquerda" or false; got ${JSON.stringify(camera)}` });
    }
    // Brand: logo files inside the project and colors by known role, in hexadecimal.
    const brand = settings.marca ?? {};
    for (const key of ["logo", "logo_escuro"] as const) {
      const file = brand[key];
      if (file && !isRemote(file) && !projectFile(dir, file)) collectionIssues.push({ level: "fail", message: `Brand ${key} not found: ${file}` });
    }
    for (const [role, value] of Object.entries(brand.cores ?? {})) {
      if (!(BRAND_COLOR_ROLES as readonly string[]).includes(role)) collectionIssues.push({ level: "warn", message: `Unknown brand color role ${role}: use ${BRAND_COLOR_ROLES.join(", ")}.` });
      else if (!/^#[0-9a-f]{3,8}$/i.test(String(value))) collectionIssues.push({ level: "fail", message: `Brand color ${role} should be hexadecimal, like #15626A; got ${JSON.stringify(value)}` });
    }
  }

  const folders = existsSync(dir) ? listarPastas(dir) : [];
  if (existsSync(dir) && folders.length === 0) collectionIssues.push({ level: "fail", message: "No presentation found: no Markdown file with frontmatter in the directory or its subdirectories." });

  const presentations: PresentationReport[] = folders.map(({ id }) => {
    const presentation = carregarApresentacao(dir, id)!;
    const folder = pastaDaApresentacao(dir, id) ?? dir;
    const issues: SlideIssue[] = [];
    if (presentation.slides.length === 0) issues.push({ level: "fail", message: "The presentation has a header but no slide." });
    if (presentation.titulo === id) issues.push({ level: "warn", message: "No header block with apresentacao: the folder name is used as title." });
    presentation.slides.forEach((slide, index) => {
      const at = { slide: index + 1, theme: slide.tema, layout: slide.layout };
      for (const aviso of slide.avisos) issues.push({ level: "fail", ...at, message: aviso });
      const layout = temas[slide.tema]?.layouts.find((l) => l.nome === slide.layout);
      if (layout) {
        const known = new Set(layout.campos.map((c) => c.nome));
        for (const field of Object.keys(slide.campos)) {
          if (!known.has(field) && !generalFields.has(field)) issues.push({ level: "warn", ...at, message: `Field ${field} is not part of layout ${slide.layout} and is ignored.` });
        }
        for (const field of layout.campos.filter((c) => c.tipo === "imagem")) {
          const file = String(slide.campos[field.nome] ?? "");
          if (file && !isRemote(file) && !resolveMedia(dir, folder, file)) issues.push({ level: "fail", ...at, message: `Media not found: ${file} (looked in the presentation folder, the project root, assets/images and assets/videos)` });
        }
        for (const field of layout.campos.filter((c) => c.tipo === "lista" && c.obrigatorio)) {
          const value = slide.campos[field.nome];
          if (value !== undefined && !Array.isArray(value)) issues.push({ level: "warn", ...at, message: `Field ${field.nome} should be a list.` });
        }
        if (layout.corpo && !slide.corpo) issues.push({ level: "warn", ...at, message: "Layout reads the Markdown text below the frontmatter, but the slide has none." });
      }
      if (slide.layout === LAYOUT_LOUSA) {
        const file = String(slide.campos["lousa"] ?? "");
        if (file && !existsSync(resolve(folder, file))) issues.push({ level: "warn", ...at, message: `Whiteboard file not found: ${file}. It is created on the first stroke.` });
        if (file && !file.toLowerCase().endsWith(".svg")) issues.push({ level: "warn", ...at, message: "The whiteboard file should be an .svg." });
      }
      if (!slide.fala) issues.push({ level: "warn", ...at, message: "No speaker note (fala)." });
    });
    if (presentation.slides.length > 6 && presentation.partes.length === 0) issues.push({ level: "warn", message: "No parts: the timeline and the slide trail stay empty." });
    const fail = issues.some((i) => i.level === "fail");
    return {
      id,
      title: presentation.titulo,
      slides: presentation.slides.length,
      parts: presentation.partes.length,
      themes: [...new Set(presentation.slides.map((s) => s.tema))],
      issues,
      status: fail ? "fail" : issues.length ? "warn" : "ok",
    };
  });

  const all = [...collectionIssues, ...presentations.flatMap((p) => p.issues)];
  const collection = existsSync(dir) && folders.length ? carregarColecao(dir) : undefined;
  return {
    dir,
    config,
    title: collection?.titulo ?? (settings.titulo || dir.split("/").pop() || dir),
    theme: legacyThemeIds[settings.tema ?? ""] ?? settings.tema ?? "default",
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
    lines.push(`${mark[p.status]} ${p.id}  ${p.title}  (${p.slides} slides, ${p.parts} parts, theme ${p.themes.join(", ") || report.theme})`);
    for (const issue of p.issues) lines.push(`    ${mark[issue.level]} ${issue.slide ? `slide ${String(issue.slide).padStart(2, "0")} ${issue.layout ?? ""}: ` : ""}${issue.message}`);
  }
  return lines.join("\n");
}
