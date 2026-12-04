#!/usr/bin/env bun
/**
 * Takes real screenshots of every layout of every theme for the showcase in `themes/`.
 *
 * Opens the static print view of each theme in both ratios. The default keeps the path
 * `themes/<id>/preview/NN-<layout>.png`; the alternate goes under `preview/16x9/` or
 * `preview/6x5/`. Screenshots use half resolution to keep the repository light.
 * Existing files with the same name are overwritten; a renamed layout leaves its old file behind.
 * Usage: `bun run themes:previews`. Needs the Playwright Chromium (`bunx playwright install chromium`).
 */
import { mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { chromium } from "playwright";
import { temas } from "../src/slides/themes/definicoes.ts";
import { startServer } from "../src/web/server.ts";

const root = resolve(import.meta.dir, "..", "themes");
const browser = await chromium.launch();
try {
  for (const theme of Object.values(temas)) {
    for (const ratio of theme.proporcoes) {
      const { largura: width, altura: height } = theme.tamanhos[ratio];
      const server = startServer({ dir: join(root, theme.id), port: 0, renderOnly: true, ratio });
      try {
        const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 0.5, reducedMotion: "reduce" });
        try {
          await page.goto(`${server.url}api/apresentacoes/${theme.id}/imprimir`);
          const frames = page.locator(".pagina-slide");
          await frames.first().waitFor();
          await page.evaluate(async () => {
            const images = [...document.querySelectorAll<HTMLImageElement>(".pagina-slide img")];
            for (const image of images) image.loading = "eager";
            await Promise.allSettled([document.fonts.ready, ...images.map((image) => image.decode())]);
          });
          const folder = join(root, theme.id, "preview", ratio === theme.proporcoes[0] ? "" : ratio.replace(":", "x"));
          mkdirSync(folder, { recursive: true });
          const slides = await frames.all();
          for (const [index, slide] of slides.entries()) {
            const layout = await slide.getAttribute("data-layout") ?? `slide-${index + 1}`;
            const file = `${String(index + 1).padStart(2, "0")}-${layout}.png`;
            await slide.screenshot({ path: join(folder, file), scale: "device" });
          }
          console.log(`✓ ${theme.id} ${ratio}: ${slides.length} previews`);
        } finally {
          await page.close();
        }
      } finally {
        server.stop();
      }
    }
  }
} finally {
  await browser.close();
}
