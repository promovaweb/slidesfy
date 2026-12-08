/**
 * Renders projects to PNG and PDF using the same static view as the presenter.
 * CLI and MCP open a temporary loopback server. The presenter reuses its server.
 */
import { existsSync, statSync } from "node:fs";
import { mkdir, mkdtemp, realpath, rename, rm } from "node:fs/promises";
import { basename, isAbsolute, join, relative, resolve, sep } from "node:path";
import type { Browser, BrowserType, Locator, Page } from "playwright";
import { AppError, classifyFsError, error } from "../app/errors.ts";
import { ExitCode } from "../app/exit-codes.ts";
import { listarPastas } from "./content.ts";
import { temProjetoJson } from "./projeto.ts";
import type { Proporcao } from "./themes/tipos.ts";

/** Formats accepted by the CLI, MCP and presentation server. */
export const exportFormats = ["png", "pdf", "all"] as const;
export type ExportFormat = (typeof exportFormats)[number];

/** Deadline for the web pages of a project (layout pagina) to load during export. */
const PAGE_LOAD_TIMEOUT_MS = 15_000;

/** Installation command shown when Chromium cannot start. */
export const browserInstallCommand = "npx playwright install chromium";

interface ExportOptions {
  dir: string;
  format?: ExportFormat;
  out?: string;
  notes?: boolean;
  ratio?: Proporcao;
  signal?: AbortSignal;
  progress?: (message: string) => void;
  /** When serving a library, select one project on the existing local server. */
  source?: { url: string; id: string };
}

interface ExportedPresentation {
  id: string;
  title: string;
  files: string[];
  overflows: SlideOverflow[];
}

/** Location of a page that exceeds the body of its layout. */
export interface SlideOverflow {
  /** One-based slide position in slidesfy.json. */
  slide: number;
  page: number;
  layout: string;
}

/** Absolute output paths, grouped by presentation. */
export interface ExportResult {
  dir: string;
  /**
   * Output folder: `--out`, or `<project>/export` of a single project. For a root without
   * `--out`, each project writes to its own `export/` and this is the root itself.
   */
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

/** Opens the shared print route and waits for the assets that affect layout. */
async function withPrintPage<T>(browser: Browser, url: string, id: string, run: (page: Page, print: Locator) => Promise<T>): Promise<T> {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
  page.setDefaultTimeout(25_000);
  try {
    // Capture errors from cached or fast requests before Playwright finds the print view.
    await page.addInitScript(() => {
      document.addEventListener("error", ({ target }) => {
        if (target instanceof HTMLImageElement && target.closest("main.exportacao")) target.hidden = true;
      }, true);
    });
    await page.goto(`${url}api/apresentacoes/${encodeURIComponent(id)}/imprimir`, { waitUntil: "domcontentloaded" });
    const print = page.locator("main.exportacao");
    await print.waitFor({ state: "attached" });

    // Web pages (layout pagina) export their first screen: wait for the embedding check and the
    // iframe load, with a deadline, so an offline site never holds the export.
    const pending = 'main.exportacao [data-pagina-estado="verificando"], main.exportacao [data-pagina-estado="carregando"]';
    if (await page.locator("main.exportacao [data-pagina-estado]").count()) {
      await page.waitForFunction((selector) => !document.querySelector(selector), pending, { timeout: PAGE_LOAD_TIMEOUT_MS }).catch(() => {});
      // Lets the page paint its fonts and images after the load event.
      await page.waitForTimeout(400);
    }

    // Wait for loaded fonts and images, with a deadline for offline remote thumbnails.
    await page.evaluate(async () => {
      const images = [...document.querySelectorAll<HTMLImageElement>("main.exportacao img")];
      for (const image of images) image.loading = "eager";
      await Promise.race([
        Promise.allSettled([document.fonts.ready, ...images.map((image) => image.decode())]),
        new Promise((done) => setTimeout(done, 5000)),
      ]);
      for (const image of images) {
        if (image.hidden || !image.complete || image.naturalWidth) continue;
        // An SVG can render with CSS dimensions even when intrinsic width is unavailable.
        const source = image.currentSrc || image.src;
        const [path = ""] = source.split(/[?#]/, 1);
        const isSvg = /\.svgz?$/i.test(path) || /^data:image\/svg\+xml[;,]/i.test(source);
        if (!isSvg) image.hidden = true;
      }
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    });
    return await run(page, print);
  } finally {
    await page.close().catch(() => {});
  }
}

/** Reads the overflow markers from the native-sized slide frames. */
function findOverflows(print: Locator): Promise<SlideOverflow[]> {
  return print.locator('.pagina-slide:has(> [data-estouro="sim"])').evaluateAll((elements) => elements.map((element) => ({
    slide: Number(element.getAttribute("data-source-slide")),
    page: Number(element.getAttribute("data-page")),
    layout: element.getAttribute("data-layout") ?? "",
  })));
}

/** Checks page fit with the same Chromium and print route used by export. */
export async function inspectSlideFit(sources: { dir: string; ids: string[] }[], ratio?: Proporcao): Promise<Map<string, SlideOverflow[]>> {
  const browser = await openBrowser();
  try {
    const { startServer } = await import("../web/server.ts");
    const overflows = new Map<string, SlideOverflow[]>();
    for (const { dir, ids } of sources) {
      const server = startServer({ dir, port: 0, renderOnly: true, ratio });
      try {
        for (const id of ids) {
          overflows.set(id, await withPrintPage(browser, server.url, id, (_page, print) => findOverflows(print)));
        }
      } finally {
        server.stop();
      }
    }
    return overflows;
  } finally {
    await browser.close().catch(() => {});
  }
}

/** Exports a presentation from its print route, retaining the overflow warnings. */
async function renderPresentation(
  browser: Browser, url: string, id: string, out: string, format: ExportFormat, options: ExportOptions,
): Promise<ExportedPresentation> {
  options.signal?.throwIfAborted();
  return withPrintPage(browser, url, id, async (page, print) => {
    const title = (await print.getAttribute("data-title")) ?? id;
    const slides = await print.locator(".pagina-slide").all();
    if (slides.length === 0) throw new AppError(ExitCode.SLIDES, `No slides to export in ${id}.`);
    const overflows = await findOverflows(print);
    for (const { slide, page, layout } of overflows) {
      options.progress?.(`[${id}] Warning: slide ${slide}, page ${page} (${layout}) does not fit.`);
    }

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
      return { id, title, files: files.map((name) => join(out, name)), overflows };
    } finally {
      await rm(temp, { recursive: true, force: true });
    }
  });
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
      const server = !options.source || options.ratio
        ? (await import("../web/server.ts")).startServer({ dir: options.source ? projects[0]!.caminho : dir, port: 0, renderOnly: true, ratio: options.ratio })
        : undefined;
      try {
        const url = server?.url ?? options.source!.url;
        // A root without --out writes each project into its own export/ folder (spec 0013).
        const perProject = library && options.out === undefined;
        const out = options.out !== undefined ? resolve(options.out)
          : perProject ? dir
          : await outputFolder(options.source ? projects[0]!.caminho : dir, "export");
        if (options.out !== undefined) await mkdir(out, { recursive: true });

        const presentations = [];
        for (const { id, caminho } of projects) {
          const destination = perProject ? await outputFolder(caminho, "export")
            : library ? await outputFolder(out, basename(id)) : out;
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
