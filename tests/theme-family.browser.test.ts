/**
 * Browser checks of spec 0015 with the Playwright Chromium: the default theme model rendered
 * in each of the four new family themes, in 16:9 and 6:5, with no overflow marker, every text
 * block inside the slide and, in 16:9, nothing written over the camera corner.
 */
import { afterAll, beforeAll, expect, test } from "bun:test";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium, type Browser } from "playwright";
import defaultModel from "../skills/slidesfy-theme-default/modelo.json";
import { gravarProjetoJson, type ProjetoJson } from "../src/slides/projeto.ts";
import { temas } from "../src/slides/themes/definicoes.ts";
import { startServer } from "../src/web/server.ts";

const hasBrowser = await chromium.launch({ timeout: 5_000 }).then(async (browser) => {
  await browser.close();
  return true;
}, () => false);

const newThemes = ["gradient", "blocks", "paper", "neon"];
const layouts = new Set(temas.default!.layouts.map((l) => l.nome));
const modelSlides = (defaultModel as unknown as ProjetoJson).slides.filter((slide) => layouts.has(String(slide.layout)));
let root = "";
let browser: Browser;

beforeAll(async () => {
  if (!hasBrowser) return;
  root = await mkdtemp(join(tmpdir(), "slidesfy-theme-family-"));
  const model = defaultModel as unknown as ProjetoJson;
  for (const theme of newThemes) {
    const dir = join(root, theme);
    await mkdir(dir, { recursive: true });
    const slides = modelSlides.map(({ tema: _tema, ...slide }) => slide);
    gravarProjetoJson(dir, { ...model, marca: undefined, estilo: undefined, tema: theme, slides } as never);
  }
  browser = await chromium.launch({ headless: true });
});

afterAll(async () => {
  if (!hasBrowser) return;
  await browser?.close();
  await rm(root, { recursive: true, force: true });
});

for (const theme of newThemes) {
  for (const ratio of ["16:9", "6:5"] as const) {
    test.skipIf(!hasBrowser)(`${theme} renders the default model in ${ratio} without content outside the slide`, async () => {
      const { largura: width, altura: height } = temas[theme]!.tamanhos[ratio];
      const server = startServer({ dir: join(root, theme), port: 0, renderOnly: true, ratio });
      const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
      try {
        await page.goto(`${server.url}api/apresentacoes/${theme}/imprimir`);
        await page.locator(".pagina-slide").first().waitFor();
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(300);
        const result = await page.locator(".pagina-slide").evaluateAll((frames, isWide) => frames.map((frame) => {
          const stage = frame.querySelector<HTMLElement>(".tema")!;
          const box = stage.getBoundingClientRect();
          const camera = isWide ? { left: box.right - 40 - 448, top: box.bottom - 40 - 252, right: box.right - 40, bottom: box.bottom - 40 } : null;
          const outside: string[] = [];
          for (const element of stage.querySelectorAll<HTMLElement>(".corpo :is(.titulo,.apoio,.rotulo,li,.cartao,.link,.citacao,.numero,.legenda,.md,.frase)")) {
            const r = element.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) continue;
            if (r.left < box.left - 1 || r.right > box.right + 1 || r.top < box.top - 1 || r.bottom > box.bottom + 1) outside.push(`${element.className} outside`);
            if (camera && r.left < camera.right && r.right > camera.left && r.top < camera.bottom && r.bottom > camera.top) outside.push(`${element.className} over camera`);
          }
          return { layout: frame.getAttribute("data-layout"), overflow: stage.getAttribute("data-estouro") === "sim", outside };
        }), ratio === "16:9");
        expect(result.length).toBe(modelSlides.length);
        expect(result.filter((slide) => slide.overflow || slide.outside.length > 0)).toEqual([]);
      } finally {
        await page.close();
        server.stop();
      }
    }, 60_000);
  }
}
