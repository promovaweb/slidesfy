/**
 * Renders projects to PNG and PDF using the same static view as the presenter.
 * CLI and MCP open a temporary loopback server. The presenter reuses its server.
 */
import { existsSync, statSync } from "node:fs";
import { mkdir, mkdtemp, realpath, rename, rm } from "node:fs/promises";
import { basename, isAbsolute, join, relative, resolve, sep } from "node:path";
import type { Browser, BrowserType } from "playwright";
import { AppError, classifyFsError, error } from "../app/errors.ts";
import { ExitCode } from "../app/exit-codes.ts";
import { listarPastas } from "./content.ts";
import { temProjetoJson } from "./projeto.ts";

/** Formats accepted by the CLI, MCP and presentation server. */
export const exportFormats = ["png", "pdf", "all"] as const;
export type ExportFormat = (typeof exportFormats)[number];

/** Installation command shown when Chromium cannot start. */
export const browserInstallCommand = "npx playwright install chromium";

interface ExportOptions {
  dir: string;
  format?: ExportFormat;
  out?: string;
  notes?: boolean;
  signal?: AbortSignal;
  progress?: (message: string) => void;
  /** When serving a library, select one project on the existing local server. */
  source?: { url: string; id: string };
}

interface ExportedPresentation {
  id: string;
  title: string;
  files: string[];
}

/** Absolute output paths, grouped by presentation. */
export interface ExportResult {
  dir: string;
  out: string;
  format: ExportFormat;
  presentations: ExportedPresentation[];
}

function slug(value: string, fallback: string): string {
  const name = value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const portable = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/.test(name) ? "_" + name : name;
  return portable.slice(0, 120).replace(/-$/, "") || fallback;
}

function inside(root: string, file: string): boolean {
  const path = relative(root, file);
  return path !== "" && path !== ".." && !path.startsWith(`..${sep}`) && !isAbsolute(path);
}

/** Resolves only generated filenames whose real path stays in the project's export directory. */
export async function findExportDownload(project: string, path: string): Promise<string | null> {
  if (!/^(?:[a-z0-9_-]+\.pdf|png\/\d{2,}-[a-z0-9_-]+\.png)$/.test(path)) return null;
  try {
    const projectRoot = await realpath(project);
    const output = await realpath(join(project, "export"));
    const file = await realpath(join(output, path));
    return inside(projectRoot, output) && inside(output, file) && statSync(file).isFile() ? file : null;
  } catch {
    return null;
  }
}

async function openBrowser(): Promise<Browser> {
  const { chromium } = await import("playwright");
  type LaunchOptions = NonNullable<Parameters<BrowserType["launch"]>[0]>;
  const choices: LaunchOptions[] = [
    {},
    { channel: "chromium" },
    { channel: "chrome" },
    { channel: "msedge" },
  ];
  const executablePath = Bun.which("chromium") ?? Bun.which("chromium-browser") ?? Bun.which("google-chrome")
    ?? (process.platform === "darwin" ? "/Applications/Chromium.app/Contents/MacOS/Chromium" : undefined);
  if (executablePath && existsSync(executablePath)) choices.push({ executablePath });

  for (const choice of choices) {
    try {
      return await chromium.launch({ ...choice, headless: true, timeout: 10_000, handleSIGINT: false, handleSIGTERM: false, handleSIGHUP: false });
    } catch {
      // Try the next installation. Launch errors can contain host-specific paths.
    }
  }
  throw new AppError(ExitCode.BROWSER_UNAVAILABLE, `Could not start Chrome or Chromium. Run \`${browserInstallCommand}\`.`);
}

/** Creates or reuses an output folder and rejects a link escaping its parent. */
async function outputFolder(parent: string, name: string): Promise<string> {
  const path = join(parent, name);
  await mkdir(path, { recursive: true });
  if (!inside(await realpath(parent), await realpath(path))) {
    throw error.permission(`Output folder must stay inside ${parent}: ${path}`);
  }
  return path;
}

async function renderPresentation(
  browser: Browser, url: string, id: string, out: string, format: ExportFormat, options: ExportOptions,
): Promise<ExportedPresentation> {
  options.signal?.throwIfAborted();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
  page.setDefaultTimeout(25_000);
  try {
    await page.goto(`${url}api/apresentacoes/${encodeURIComponent(id)}/imprimir`, { waitUntil: "domcontentloaded" });
    const print = page.locator("main.exportacao");
    await print.waitFor({ state: "attached" });
    const title = (await print.getAttribute("data-title")) ?? id;
    const slides = await print.locator(".pagina-slide").all();
    if (slides.length === 0) throw new AppError(ExitCode.SLIDES, `No slides to export in ${id}.`);

    // Wait for loaded fonts and images, with a deadline for offline remote thumbnails.
    await page.evaluate(async () => {
      const images = [...document.querySelectorAll<HTMLImageElement>("main.exportacao img")];
      for (const image of images) image.loading = "eager";
      await Promise.race([
        Promise.allSettled([document.fonts.ready, ...images.map((image) => image.decode())]),
        new Promise((done) => setTimeout(done, 5000)),
      ]);
      for (const image of images) {
        if (!image.complete || !image.naturalWidth) image.hidden = true;
      }
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    });

    const temp = await mkdtemp(join(out, ".slidesfy-"));
    try {
      const files: string[] = [];
      if (format !== "pdf") {
        await outputFolder(out, "png");
        await mkdir(join(temp, "png"));
        for (const [index, slide] of slides.entries()) {
          options.signal?.throwIfAborted();
          const layout = slug((await slide.getAttribute("data-layout")) ?? "", "slide");
          const name = join("png", `${String(index + 1).padStart(2, "0")}-${layout}.png`);
          options.progress?.(`[${id}] PNG ${index + 1}/${slides.length}`);
          await slide.screenshot({ path: join(temp, name), animations: "disabled", scale: "css" });
          files.push(name);
        }
      }
      if (format !== "png") {
        options.signal?.throwIfAborted();
        options.progress?.(`[${id}] PDF`);
        const name = `${slug(title, "presentation")}.pdf`;
        if (options.notes) await print.evaluate((root) => {
          root.classList.add("com-notas");
          for (const note of root.querySelectorAll<HTMLElement>(".fala-exportada")) {
            let fontSize = 26;
            while (note.scrollHeight > note.clientHeight && fontSize > 1) {
              fontSize *= 0.9;
              note.style.fontSize = `${fontSize}px`;
            }
          }
        });
        await page.pdf({ path: join(temp, name), printBackground: true, preferCSSPageSize: true });
        files.push(name);
      }
      options.signal?.throwIfAborted();
      for (const name of files) await rename(join(temp, name), join(out, name));
      return { id, title, files: files.map((name) => join(out, name)) };
    } finally {
      await rm(temp, { recursive: true, force: true });
    }
  } finally {
    await page.close().catch(() => {});
  }
}

/** Exports a project or each project in a library. Always releases Chromium and the temporary server. */
export async function exportSlides(options: ExportOptions): Promise<ExportResult> {
  const dir = resolve(options.dir);
  const format = options.format ?? "all";
  const library = !temProjetoJson(dir) && !options.source;
  try {
    if (!existsSync(dir) || !statSync(dir).isDirectory()) throw error.notFound(`No presentation in ${dir}.`);
    const projects = listarPastas(dir).filter(({ id }) => !options.source || id === options.source.id);
    if (!projects.length) throw error.notFound(`No presentation in ${dir}.`);

    options.signal?.throwIfAborted();
    const browser = await openBrowser();
    const cancel = () => { void browser.close().catch(() => {}); };
    options.signal?.addEventListener("abort", cancel, { once: true });
    try {
      options.signal?.throwIfAborted();
      const server = options.source ? undefined : (await import("../web/server.ts")).startServer({ dir, port: 0, renderOnly: true });
      try {
        const url = options.source?.url ?? server!.url;
        const out = options.out === undefined
          ? await outputFolder(options.source ? projects[0]!.caminho : dir, "export")
          : resolve(options.out);
        if (options.out !== undefined) await mkdir(out, { recursive: true });

        const presentations = [];
        for (const { id } of projects) {
          const destination = library ? await outputFolder(out, basename(id)) : out;
          presentations.push(await renderPresentation(browser, url, id, destination, format, options));
        }
        return { dir, out, format, presentations };
      } finally {
        server?.stop();
      }
    } finally {
      options.signal?.removeEventListener("abort", cancel);
      await browser.close().catch(() => {});
    }
  } catch (cause) {
    if (options.signal?.aborted) throw error.interrupted();
    throw classifyFsError(cause, ExitCode.GENERIC_ERROR, "Could not export slides");
  }
}
