/** Exercises style validation, inherited tokens and browser rendering of custom fonts. */
import { expect, test } from "bun:test";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright";
import { diagnoseSlides } from "../src/slides/doctor.ts";
import { construirSchema } from "../src/slides/schema.ts";
import { temas } from "../src/slides/themes/definicoes.ts";
import { colorRoles, themePalette } from "../src/slides/themes/palette.ts";
import { startServer } from "../src/web/server.ts";

const releases = { tema: "changelog", layout: "release", sistema: "Acervo", versao: "2.0.0", data: "2026-12-02", canal: "beta", fala: "Descreva a versão." };
const idea = { layout: "ideia", titulo: "Nova aula", fala: "Apresente a aula." };
const hasBrowser = await chromium.launch({ timeout: 5_000 }).then(async (browser) => {
  await browser.close();
  return true;
}, () => false);

test("schema and every theme use the same public color roles", () => {
  const names = colorRoles.map(({ name }) => name);
  expect(new Set(names).size).toBe(names.length);
  const schema = construirSchema() as { $defs: { styleColors: { properties: Record<string, unknown> } } };
  expect(Object.keys(schema.$defs.styleColors.properties)).toEqual(names);
  for (const id of Object.keys(temas)) {
    const palette = themePalette(id);
    expect(palette.colors.map(({ name }) => name)).toEqual(names);
    expect(palette.colors.every(({ value }) => value.length > 0 && !value.includes("var("))).toBe(true);
    expect(palette.fonts.map(({ name }) => name)).toEqual(["titulo", "texto", "mono"]);
  }
  expect(themePalette("default").colors.find(({ name }) => name === "fundo")?.value).toBe("#F2F8F9");
  expect(themePalette("changelog").colors.find(({ name }) => name === "fundo")?.value).toBe("#0A1116");
});

test("doctor diagnoses invalid style without rejecting a presentation", async () => {
  const dir = await mkdtemp(join(tmpdir(), "slidesfy-style-doctor-"));
  try {
    await Bun.write(join(dir, "slidesfy.json"), JSON.stringify({
      titulo: "Aula",
      estilo: {
        cores: { fundo: "#12345", acento: "red;--outra:blue", beta: "orange" },
        fontes: { titulo: "  ", arquivos: [{ familia: "Inter", src: "assets/fonts/missing.woff2", peso: "700 300" }] },
        temas: { unknown: {}, changelog: { cores: { fundo: "bad-color" } } },
      },
      slides: [idea],
    }));
    const report = diagnoseSlides(dir);
    expect(report.ok).toBe(true);
    expect(report.summary.warn).toBe(8);
    const messages = report.presentations[0]!.issues.map(({ message }) => message).join("\n");
    for (const issue of ["estilo.cores.fundo", "estilo.cores.acento", 'unknown color token "beta"', "font family must have a name",
      "font file not found", "ascending range", 'unknown theme "unknown"', "estilo.temas.changelog.cores.fundo"]) {
      expect(messages).toContain(issue);
    }
  } finally {
    await rm(dir, { force: true, recursive: true });
  }
});

test.skipIf(!hasBrowser)("one project styles the audience, panel, thumbnails and print frames", async () => {
  const dir = await mkdtemp(join(tmpdir(), "slidesfy-style-browser-"));
  const font = "assets/fonts/handwriting test.ttf";
  const remote = Bun.serve({
    port: 0,
    hostname: "127.0.0.1",
    fetch: () => new Response(Bun.file(join(import.meta.dir, "../src/slides/themes/default/fontes/PatrickHand-Regular.ttf")), {
      headers: { "Access-Control-Allow-Origin": "*" },
    }),
  });
  await Bun.write(join(dir, font), Bun.file(join(import.meta.dir, "../src/slides/themes/default/fontes/CaveatBrush-Regular.ttf")));
  await Bun.write(join(dir, "slidesfy.json"), JSON.stringify({
    titulo: "Aula", tema: "default", etiqueta: "Encontro 1", acento: "#008000", camera: false,
    marca: { cores: { fundo: "#ffffff", destaque_escuro: "#800080" } },
    estilo: {
      cores: { fundo: "rgb(220 230 240)", acento: "orange", "quadro-claro": "#ededba" },
      fontes: {
        titulo: "Classroom Brush",
        arquivos: [{ familia: "Classroom Brush", src: font }, { familia: "Remote Hand", src: new URL("face.ttf", remote.url).href }],
      },
      temas: { changelog: { cores: { fundo: "#231d42", aviso: "#fa66ae" }, fontes: { titulo: "Remote Hand", mono: "Classroom Brush" } } },
    },
    slides: [idea, releases, { layout: "lousa", fundo: "branco", titulo: "Anotações" }],
  }));

  const server = startServer({ dir, port: 0 });
  let browser: Awaited<ReturnType<typeof chromium.launch>> | undefined;
  try {
    browser = await chromium.launch();
    const page = await browser.newPage({ reducedMotion: "reduce" });
    for (const route of ["", "painel", "imprimir", `api/apresentacoes/${encodeURIComponent(dir.split("/").at(-1)!)}/imprimir`]) {
      await page.goto(new URL(route, server.url).href);
      const slide = page.locator(".tema-default .slide").first();
      await slide.waitFor({ state: "attached" });
      expect(await slide.evaluate((element) => getComputedStyle(element).backgroundColor)).toBe("rgb(220, 230, 240)");
      expect(await slide.locator(".enc").evaluate((element) => getComputedStyle(element).color)).toBe("rgb(255, 165, 0)");
      const family = await slide.locator("h2").evaluate(async (element) => {
        await document.fonts.ready;
        const own = getComputedStyle(element).fontFamily;
        return { own, loaded: [...document.fonts].some((face) => face.family.includes("classroom brush") && face.status === "loaded") };
      });
      expect(family.own).toContain("classroom brush");
      expect(family.loaded).toBe(true);
      if (route.startsWith("api/")) {
        expect(await page.locator("html").evaluate((element) => getComputedStyle(element).scrollPaddingTop)).toBe("0px");
      }
      if (route) {
        const release = page.locator(".sf-cg").first();
        expect(await release.evaluate((element) => getComputedStyle(element).backgroundColor)).toBe("rgb(35, 29, 66)");
        expect(await release.locator(".canal-beta").first().evaluate((element) => getComputedStyle(element).color)).toBe("rgb(250, 102, 174)");
        const remoteFont = await release.locator(".cg-sistema").evaluate(async (element) => {
          const css = getComputedStyle(element);
          const faces = await document.fonts.load(`${css.fontWeight} ${css.fontSize} ${css.fontFamily}`, element.textContent ?? undefined);
          return faces.some((face) => face.family.includes("remote hand") && face.status === "loaded");
        });
        expect(remoteFont).toBe(true);
        expect(await release.locator(".cg-versao").evaluate((element) => getComputedStyle(element).fontFamily)).toContain("classroom brush");
        expect(await page.locator(".slide-lousa").first().evaluate((element) => getComputedStyle(element).backgroundColor)).toBe("rgb(237, 237, 186)");
      }
    }
  } finally {
    await browser?.close();
    server.stop();
    remote.stop();
    await rm(dir, { force: true, recursive: true });
  }
}, 20_000);
