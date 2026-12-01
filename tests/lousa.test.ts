/** Verifies whiteboard slides: insertion in the Markdown, the SVG file and the strokes read back from it. */
import { afterEach, beforeEach, expect, test } from "bun:test";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { carregarApresentacao } from "../src/slides/content.ts";
import { diagnoseSlides } from "../src/slides/doctor.ts";
import { gravarLousa, inserirLousa, lerLousa, svgDaLousa, tracosDaLousa } from "../src/slides/lousa.ts";
import type { Traco } from "../src/slides/types.ts";

let dir: string;
const aula = () => join(dir, "aula-01");
const md = () => join(aula(), "slides.md");
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "lousa-"));
  require("node:fs").mkdirSync(aula());
  writeFileSync(md(), "---\napresentacao: Aula\n---\n\n---\nlayout: capa\ntitulo: Um\nfala: a\n---\n\n---\nlayout: ideia\ntitulo: Dois\nfala: b\n---\n");
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));

test("a whiteboard is inserted after the chosen slide, first or last", () => {
  const meio = inserirLousa([md()], aula(), 0, 1920, 1080);
  expect(meio).toEqual({ indice: 1, lousa: "lousas/lousa-01.svg" });
  expect(carregarApresentacao(dir, "aula-01")!.slides.map((s) => s.layout)).toEqual(["capa", "lousa", "ideia"]);
  expect(inserirLousa([md()], aula(), -1, 1920, 1080).indice).toBe(0);
  expect(inserirLousa([md()], aula(), 9, 1920, 1080).indice).toBe(4);
  const layouts = carregarApresentacao(dir, "aula-01")!.slides.map((s) => s.layout);
  expect(layouts).toEqual(["lousa", "capa", "lousa", "ideia", "lousa"]);
  expect(existsSync(join(aula(), "lousas/lousa-03.svg"))).toBe(true);
  expect(diagnoseSlides(dir).summary.fail).toBe(0);
});

test("the SVG keeps the strokes as shapes and as metadata that Slidesfy reads back", () => {
  const tracos: Traco[] = [
    { id: "a", pontos: [10, 10, 50, 60, 90, 20] },
    { id: "b", pontos: [100, 100, 300, 200], ferramenta: "seta", cor: "#0A84FF", espessura: 8 },
    { id: "c", pontos: [400, 400], ferramenta: "check" },
  ];
  const svg = svgDaLousa(tracos, 1920, 1080, "quadro");
  expect(svg).toContain('<rect id="fundo" width="1920" height="1080" fill="#22342D"/>');
  expect(svgDaLousa([], 10, 10)).toContain(`fill="#0A0D10"`);
  expect(svg).toContain("<polyline points=\"10 10 50 60 90 20\"");
  expect(tracosDaLousa(svg)).toEqual(tracos);
  const arquivo = join(aula(), "lousas/x.svg");
  gravarLousa(arquivo, tracos, 1920, 1080);
  expect(lerLousa(arquivo)).toEqual(tracos);
  expect(tracosDaLousa("<svg/>")).toEqual([]);
  expect(readFileSync(arquivo, "utf8").startsWith("<svg")).toBe(true);
});

test("the doctor warns when the whiteboard file is missing", () => {
  writeFileSync(md(), "---\napresentacao: Aula\n---\n---\nlayout: lousa\nlousa: lousas/falta.svg\nfala: a\n---\n");
  const issues = diagnoseSlides(dir).presentations[0]!.issues.map((i) => `${i.level} ${i.message}`);
  expect(issues).toContain("warn Whiteboard file not found: lousas/falta.svg. It is created on the first stroke.");
});
