/**
 * Browser check of the presenter theme switch (spec 0015) with the Playwright Chromium: the panel
 * of a `default` project opens the popover from the keyboard, shows one live thumbnail per theme
 * of the family, saves `dark` into slidesfy.json, the audience window switches without a reload
 * and the focus returns to the button. A project of a theme without family shows no switch.
 */
import { afterAll, beforeAll, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright";
import { gravarProjetoJson } from "../src/slides/projeto.ts";
import { themeFamily } from "../src/slides/themes/definicoes.ts";
import { startServer, type RunningServer } from "../src/web/server.ts";

const hasBrowser = await chromium.launch({ timeout: 5_000 }).then(async (browser) => {
  await browser.close();
  return true;
}, () => false);

let dir = "";
let server: RunningServer;

beforeAll(async () => {
  dir = await mkdtemp(join(tmpdir(), "slidesfy-theme-selector-browser-"));
  gravarProjetoJson(dir, {
    titulo: "Aula", tema: "default",
    slides: [{ layout: "capa", titulo: "Aula", fala: "Abertura." }, { layout: "ideia", titulo: "Ideia", fala: "Ideia." }],
  } as never);
  server = startServer({ dir, port: 0 });
});

afterAll(async () => {
  server?.stop();
  await rm(dir, { recursive: true, force: true });
});

test.skipIf(!hasBrowser)("the panel switches the theme from the keyboard and the audience follows without a reload", async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const context = await browser.newContext({ viewport: { width: 1400, height: 900 } });
    const audience = await context.newPage();
    await audience.goto(server.url);
    await audience.locator('[data-theme-slide="default"]').first().waitFor();
    await audience.evaluate(() => { (window as unknown as { marca: number }).marca = 1; });

    const panel = await context.newPage();
    await panel.goto(`${server.url}painel`);
    const button = panel.locator(".seletor-tema-botao");
    await button.waitFor();
    await expect(button.textContent()).resolves.toContain("Default");
    await panel.locator(".ligacao:not(.fora)").waitFor();

    await button.focus();
    await panel.keyboard.press("Enter");
    const options = panel.locator('.seletor-tema-opcao[role="radio"]');
    await expect(options.count()).resolves.toBe(themeFamily("default").length);
    await expect(panel.locator(".modal, dialog").count()).resolves.toBe(0);
    // Each thumbnail draws the slide on air in its own theme.
    await expect(panel.locator('.seletor-tema-opcao[data-tema="neon"] [data-theme-slide="neon"]').count()).resolves.toBe(1);
    await expect(panel.locator('.seletor-tema-opcao[data-tema="default"]').getAttribute("aria-checked")).resolves.toBe("true");
    await expect(panel.evaluate(() => (document.activeElement as HTMLElement | null)?.dataset.tema)).resolves.toBe("default");
    const ring = await panel.locator('.seletor-tema-opcao[data-tema="default"]').evaluate((el) => getComputedStyle(el).outlineStyle);
    expect(ring).not.toBe("none");

    // Esc closes and returns the focus; the arrows do not move the slides while the grid is open.
    await panel.keyboard.press("Escape");
    await expect(panel.locator(".seletor-tema-painel").count()).resolves.toBe(0);
    await expect(panel.evaluate(() => document.activeElement?.classList.contains("seletor-tema-botao"))).resolves.toBe(true);

    await panel.keyboard.press(" ");
    await panel.locator(".seletor-tema-painel").waitFor();
    await panel.keyboard.press("ArrowRight");
    await expect(panel.evaluate(() => (document.activeElement as HTMLElement | null)?.dataset.tema)).resolves.toBe("dark");
    await panel.keyboard.press("Enter");

    await panel.locator(".seletor-tema-painel").waitFor({ state: "detached" });
    await expect(panel.evaluate(() => document.activeElement?.classList.contains("seletor-tema-botao"))).resolves.toBe(true);
    await expect(button.textContent()).resolves.toContain("Dark");
    expect(JSON.parse(readFileSync(join(dir, "slidesfy.json"), "utf8")).tema).toBe("dark");
    await expect(panel.locator(".no-ar").getByText("Slide 1 de 2").count()).resolves.toBe(1);

    await audience.locator('[data-theme-slide="dark"]').first().waitFor();
    await expect(audience.evaluate(() => (window as unknown as { marca?: number }).marca)).resolves.toBe(1);

    // A click outside closes the popover.
    await button.click();
    await panel.locator(".seletor-tema-painel").waitFor();
    await panel.locator(".fala").click();
    await expect(panel.locator(".seletor-tema-painel").count()).resolves.toBe(0);
  } finally {
    await browser.close();
  }
}, 60_000);

test.skipIf(!hasBrowser)("a theme without family shows no switch", async () => {
  const other = await mkdtemp(join(tmpdir(), "slidesfy-theme-selector-solo-"));
  gravarProjetoJson(other, { titulo: "Versão", tema: "changelog", slides: [{ layout: "lousa", fala: "Lousa." }] } as never);
  const solo = startServer({ dir: other, port: 0 });
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    await page.goto(`${solo.url}painel`);
    await page.locator(".barra .seletor-proporcao, .barra .exportar").first().waitFor();
    await page.waitForTimeout(300);
    await expect(page.locator(".seletor-tema").count()).resolves.toBe(0);
  } finally {
    await browser.close();
    solo.stop();
    await rm(other, { recursive: true, force: true });
  }
}, 60_000);
