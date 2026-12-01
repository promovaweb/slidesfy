#!/usr/bin/env bun
/**
 * Takes real screenshots of every layout of every theme for the showcase in `themes/`.
 *
 * Starts the presentation server on each theme project, `themes/<id>/`, opens its print view
 * in Chromium and writes one PNG per slide to
 * `themes/<id>/preview/NN-<layout>.png`, at half resolution to keep the repository light.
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
    // Each theme folder is a project with one presentation, so its print view is /imprimir.
    const server = startServer({ dir: join(root, theme.id), port: 0 });
    const page = await browser.newPage({ viewport: { width: 2000, height: 1240 }, deviceScaleFactor: 0.5 });
    await page.goto(`${server.url}imprimir`);
    await page.waitForSelector(".pagina-slide");
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(600);
    const folder = join(root, theme.id, "preview");
    mkdirSync(folder, { recursive: true });
    const slides = await page.$$(".pagina-slide");
    for (let i = 0; i < slides.length; i++) {
      const layout = theme.layouts[i]?.nome ?? `slide-${i + 1}`;
      await slides[i]!.screenshot({ path: join(folder, `${String(i + 1).padStart(2, "0")}-${layout}.png`), scale: "device" });
    }
    console.log(`✓ ${theme.id}: ${slides.length} previews`);
    await page.close();
    server.stop();
  }
} finally {
  await browser.close();
}
