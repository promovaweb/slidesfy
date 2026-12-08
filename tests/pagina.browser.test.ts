/**
 * Browser checks of spec 0014 with the Playwright Chromium: a project page with relative CSS
 * and image, edge to edge frames in 16:9 and 6:5, focus and Esc inside the page, the scroll
 * mirror of the screenshot between panel and audience, the screenshot fallback of a site that
 * forbids embedding and the page in the export view.
 */
import { afterAll, beforeAll, expect, test } from "bun:test";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium, type Browser, type Locator, type Page } from "playwright";
import { gravarProjetoJson } from "../src/slides/projeto.ts";
import { startServer, type RunningServer } from "../src/web/server.ts";

const hasBrowser = await chromium.launch({ timeout: 5_000 }).then(async (browser) => {
  await browser.close();
  return true;
}, () => false);

const tallSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="6000" viewBox="0 0 1920 6000">
<defs><linearGradient id="g" x2="0" y2="1"><stop offset="0" stop-color="#0a3d62"/><stop offset="1" stop-color="#f6b93b"/></linearGradient></defs>
<rect width="1920" height="6000" fill="url(#g)"/></svg>`;

let dir = "";
let browser: Browser;
let server: RunningServer;
let blocker: ReturnType<typeof Bun.serve>;

beforeAll(async () => {
  if (!hasBrowser) return;
  dir = await mkdtemp(join(tmpdir(), "slidesfy-pagina-browser-"));
  blocker = Bun.serve({
    port: 0,
    hostname: "127.0.0.1",
    fetch: () => new Response("<h1>Bloqueado</h1>", { headers: { "content-type": "text/html", "X-Frame-Options": "DENY" } }),
  });
  await mkdir(join(dir, "assets", "pages", "demo"), { recursive: true });
  await mkdir(join(dir, "assets", "images"), { recursive: true });
  await Bun.write(join(dir, "assets", "pages", "demo", "index.html"),
    `<!doctype html><html><head><link rel="stylesheet" href="estilo.css"></head><body><h1 id="titulo">Notícia local</h1><img id="marca" src="img/marca.svg" alt=""></body></html>`);
  await Bun.write(join(dir, "assets", "pages", "demo", "estilo.css"), "html,body{margin:0;background:rgb(1, 2, 3);color:#fff}#marca{width:300px}");
  await Bun.write(join(dir, "assets", "pages", "demo", "img", "marca.svg"), `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="50"><rect width="100" height="50" fill="red"/></svg>`);
  await Bun.write(join(dir, "assets", "images", "noticia.svg"), tallSvg);
  gravarProjetoJson(dir, {
    titulo: "Notícias",
    tema: "default",
    camera: "direita",
    slides: [
      { layout: "pagina", pagina: "demo/index.html", fala: "Página local" },
      { layout: "captura", captura: "noticia.svg", fonte: "https://example.com/noticia", fala: "Captura" },
      { layout: "pagina", pagina: { src: `http://127.0.0.1:${blocker.port}/`, legenda: "Site que não embute" }, captura: "noticia.svg", fala: "Reserva" },
      { layout: "pagina", pagina: "demo/index.html", proporcao: "6:5", fala: "Página em 6:5" },
      { layout: "captura", captura: "noticia.svg", proporcao: "6:5", fala: "Captura em 6:5" },
    ],
  } as never);
  server = startServer({ dir, port: 0 });
  browser = await chromium.launch({ headless: true });
});

afterAll(async () => {
  if (!hasBrowser) return;
  await browser?.close();
  server?.stop();
  blocker?.stop(true);
  await rm(dir, { recursive: true, force: true });
});

/** Bounding boxes of an element and of the slide that holds it, after the slide transition ends. */
async function boxes(page: Page, element: Locator) {
  await page.waitForFunction(() => !document.querySelector(".camada[aria-hidden]") && document.getAnimations().every((a) => a.playState !== "running" || !(a as CSSAnimation).animationName?.startsWith("entra")));
  const slide = page.locator(".camada:not([aria-hidden]) .tema").first();
  return { element: (await element.boundingBox())!, slide: (await slide.boundingBox())! };
}

function expectSameBox(a: { x: number; y: number; width: number; height: number }, b: typeof a) {
  for (const key of ["x", "y", "width", "height"] as const) expect(Math.abs(a[key] - b[key])).toBeLessThan(1);
}

test.skipIf(!hasBrowser)("pagina and captura fill the slide edge to edge, with relative CSS and images, focus, Esc and scroll mirror", async () => {
  const context = await browser.newContext({ viewport: { width: 1600, height: 900 } });
  try {
    const audience = await context.newPage();
    await audience.goto(server.url);
    const frame = audience.locator(".camada:not([aria-hidden]) iframe.pagina-tela");
    await frame.waitFor();
    await audience.locator('[data-pagina-estado="pronta"]').waitFor();

    // Relative CSS and image of the project page load inside the iframe.
    const inner = audience.frameLocator(".camada:not([aria-hidden]) iframe.pagina-tela");
    await expect(inner.locator("body").evaluate((b) => getComputedStyle(b).backgroundColor)).resolves.toBe("rgb(1, 2, 3)");
    await expect(inner.locator("#marca").evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth)).resolves.toBe(100);
    await expect(inner.locator("#marca").evaluate((img) => img.getBoundingClientRect().width)).resolves.toBe(300);

    // 16:9 with camera: the iframe covers the whole slide, under the camera corner.
    let b = await boxes(audience, frame);
    expectSameBox(b.element, b.slide);
    expect(Math.round(b.slide.width / b.slide.height * 100) / 100).toBe(1.78);

    // Keys typed inside the page stay in it; Esc returns the focus and the arrows change slides again.
    await inner.locator("#titulo").click();
    await audience.keyboard.press("ArrowRight");
    await Bun.sleep(300);
    await expect(frame.count()).resolves.toBe(1);
    await audience.keyboard.press("Escape");
    await audience.keyboard.press("ArrowRight");
    const image = audience.locator(".camada:not([aria-hidden]) .captura-imagem");
    await image.waitFor();
    await audience.waitForFunction(() => (document.querySelector(".camada:not([aria-hidden]) .captura-imagem") as HTMLImageElement | null)?.complete);

    // The screenshot uses 100% of the slide width, from the top edge.
    b = await boxes(audience, image);
    expect(Math.abs(b.element.x - b.slide.x)).toBeLessThan(1);
    expect(Math.abs(b.element.y - b.slide.y)).toBeLessThan(1);
    expect(Math.abs(b.element.width - b.slide.width)).toBeLessThan(1);
    expect(b.element.height).toBeGreaterThan(b.slide.height * 5);
    const window = audience.locator(".camada:not([aria-hidden]) .captura-janela");
    expectSameBox((await window.boundingBox())!, b.slide);

    // The presenter panel scrolls by keyboard and the audience mirrors it.
    const panel = await context.newPage();
    await panel.goto(`${server.url}painel`);
    const panelShot = panel.locator(".no-ar .captura-janela").first();
    await panelShot.waitFor();
    await panel.waitForFunction(() => Number(document.querySelector(".no-ar .captura-janela")?.getAttribute("data-limite")) > 0);
    await panel.locator("body").click({ position: { x: 5, y: 5 } }).catch(() => {});
    for (let k = 0; k < 3; k++) await panel.keyboard.press("ArrowDown");
    await expect(panelShot.getAttribute("data-rolagem")).resolves.toBe("360");
    await audience.waitForFunction(() => document.querySelector(".camada:not([aria-hidden]) .captura-janela")?.getAttribute("data-rolagem") === "360");
    await panel.keyboard.press("End");
    const limit = await panelShot.getAttribute("data-limite");
    await expect(panelShot.getAttribute("data-rolagem")).resolves.toBe(limit!);
    await audience.waitForFunction((l) => document.querySelector(".camada:not([aria-hidden]) .captura-janela")?.getAttribute("data-rolagem") === l, limit);
    await panel.keyboard.press("Home");
    await audience.waitForFunction(() => document.querySelector(".camada:not([aria-hidden]) .captura-janela")?.getAttribute("data-rolagem") === "0");
    // The slide did not change with PageDown, Home or End while the screenshot is live.
    await panel.keyboard.press("PageDown");
    await expect(panel.locator(".no-ar .num").first().textContent()).resolves.toBe("Slide 2 de 5");
    // The news address shows in the panel.
    await expect(panel.locator(".fonte-do-slide a").getAttribute("href")).resolves.toBe("https://example.com/noticia");

    // ← → still change slides: the next one forbids embedding and shows its screenshot.
    await panel.keyboard.press("ArrowRight");
    await audience.locator('.camada:not([aria-hidden]) [data-pagina-estado="captura"] .captura-imagem').waitFor();
    await expect(audience.locator(".camada:not([aria-hidden]) iframe").count()).resolves.toBe(0);

    // 6:5: the page and the screenshot also fill the slide edge to edge.
    await panel.keyboard.press("ArrowRight");
    await audience.locator('.camada:not([aria-hidden]) .tema[data-proporcao="6:5"] [data-pagina-estado="pronta"]').waitFor();
    b = await boxes(audience, frame);
    expectSameBox(b.element, b.slide);
    expect(Math.round(b.slide.width / b.slide.height * 100) / 100).toBe(1.2);
    await panel.keyboard.press("ArrowRight");
    await audience.locator('.camada:not([aria-hidden]) .tema[data-proporcao="6:5"] .captura-imagem').waitFor();
    await audience.waitForFunction(() => (document.querySelector(".camada:not([aria-hidden]) .captura-imagem") as HTMLImageElement | null)?.complete);
    b = await boxes(audience, image);
    expect(Math.abs(b.element.x - b.slide.x)).toBeLessThan(1);
    expect(Math.abs(b.element.y - b.slide.y)).toBeLessThan(1);
    expect(Math.abs(b.element.width - b.slide.width)).toBeLessThan(1);

    // The panel shows a card for a page, never the iframe.
    // Home scrolls the screenshot here, so the timeline takes the panel back to the first slide.
    await panel.locator(".linha .mini").first().click();
    await panel.locator(".no-ar .pagina-cartao").first().waitFor();
    await expect(panel.locator("iframe.pagina-tela").count()).resolves.toBe(0);
  } finally {
    await context.close();
  }
}, 60_000);

test.skipIf(!hasBrowser)("the export view loads the page and the screenshot from the top", async () => {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  try {
    const { apresentacoes } = await (await fetch(`${server.url}api/colecao`)).json() as { apresentacoes: { id: string }[] };
    await page.goto(`${server.url}api/apresentacoes/${encodeURIComponent(apresentacoes[0]!.id)}/imprimir`);
    await page.locator('main.exportacao [data-pagina-estado="pronta"]').first().waitFor();
    const frames = page.locator("main.exportacao iframe.pagina-tela");
    await expect(frames.count()).resolves.toBe(2);
    const first = page.locator("main.exportacao .pagina-slide").first();
    expectSameBox((await frames.first().boundingBox())!, (await first.boundingBox())!);
    await expect(page.locator('main.exportacao [data-pagina-estado="captura"]').count()).resolves.toBe(1);
    await expect(page.locator("main.exportacao .captura-janela").first().getAttribute("data-rolagem")).resolves.toBe("0");
  } finally {
    await page.close();
  }
}, 30_000);

test.skipIf(!hasBrowser)("the exported PNG shows the first screen of the page", async () => {
  const { exportSlides } = await import("../src/slides/export.ts");
  const out = join(dir, "saida");
  const result = await exportSlides({ dir, format: "png", out });
  const files = result.presentations[0]!.files;
  expect(files).toHaveLength(5);
  const page = await browser.newPage();
  try {
    const data = Buffer.from(await Bun.file(files[0]!).arrayBuffer()).toString("base64");
    // Center pixel of slide 1 is the background color set by the page's relative stylesheet.
    const pixel = await page.evaluate(async (src) => {
      const img = new Image();
      img.src = src;
      await img.decode();
      const canvas = Object.assign(document.createElement("canvas"), { width: img.width, height: img.height });
      const context = canvas.getContext("2d")!;
      context.drawImage(img, 0, 0);
      return [img.width, img.height, ...context.getImageData(960, 700, 1, 1).data.slice(0, 3)];
    }, `data:image/png;base64,${data}`);
    expect(pixel).toEqual([1920, 1080, 1, 2, 3]);
  } finally {
    await page.close();
  }
}, 60_000);
