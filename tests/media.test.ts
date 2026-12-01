/** Verifies media lookup in the project folders, the brand built from slidesfy.toml and the doctor checks of both. */
import { afterEach, beforeEach, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { marcaDoProjeto } from "../src/slides/content.ts";
import { diagnoseSlides } from "../src/slides/doctor.ts";
import { projectFile, resolveMedia } from "../src/slides/media.ts";
import { gravarProjetoJson } from "../src/slides/projeto.ts";

let dir: string;
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "media-"));
  for (const sub of ["aula-01", "assets/videos", "assets/images", "assets/brand"]) mkdirSync(join(dir, sub), { recursive: true });
  writeFileSync(join(dir, "assets/videos/clipe.mp4"), "x");
  writeFileSync(join(dir, "assets/images/foto.png"), "x");
  writeFileSync(join(dir, "aula-01/foto.png"), "local");
  writeFileSync(join(dir, "assets/brand/logo.png"), "x");
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));

test("media is found in the presentation folder first, then in the asset folders, never outside the project", () => {
  expect(resolveMedia(dir, join(dir, "aula-01"), "foto.png")).toBe(join(dir, "aula-01/foto.png"));
  expect(resolveMedia(dir, join(dir, "aula-01"), "clipe.mp4")).toBe(join(dir, "assets/videos/clipe.mp4"));
  expect(resolveMedia(dir, join(dir, "aula-01"), "../../etc/passwd")).toBeNull();
  expect(projectFile(dir, "assets/brand/logo.png")).toBe(join(dir, "assets/brand/logo.png"));
  expect(projectFile(dir, "../outside.png")).toBeNull();
});

test("the brand keeps valid colors and builds the logo addresses", () => {
  const marca = marcaDoProjeto({ marca: { nome: "Escola", logo: "assets/brand/logo.png", cores: { primaria: "#3B1F6B", destaque: "laranja" } } });
  expect(marca).toEqual({ nome: "Escola", logo: "/projeto/assets/brand/logo.png", logoEscuro: "/projeto/assets/brand/logo.png", cores: { primaria: "#3B1F6B" } });
  expect(marcaDoProjeto({ marca: { logo: "assets/brand/logo.png" } }, "encontro-01").logo).toBe("/arquivos/encontro-01/assets/brand/logo.png");
  expect(marcaDoProjeto({}).logo).toBe("");
});

test("the doctor accepts videos from assets and reports a missing logo and an invalid color", () => {
  gravarProjetoJson(dir, {
    titulo: "Aula",
    marca: { logo: "assets/brand/falta.png", cores: { destaque: "laranja", azul: "#0000FF" } },
    slides: [{ layout: "imagem", titulo: "X", imagem: "clipe.mp4", som: true, fala: "Y" }],
  });
  const report = diagnoseSlides(dir);
  const messages = report.presentations[0]!.issues.map((i) => `${i.level} ${i.message}`);
  expect(messages).toContain("fail Brand logo not found: assets/brand/falta.png");
  expect(messages.some((m) => m.startsWith("fail Brand color destaque"))).toBe(true);
  expect(messages.some((m) => m.startsWith("warn Unknown brand color role azul"))).toBe(true);
  expect(report.presentations[0]!.issues.filter((i) => i.slide)).toEqual([]);
});
