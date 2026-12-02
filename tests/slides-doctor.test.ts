/** Verifies the slides doctor: findings per slide, exit codes, MCP tools and the themes catalog. */
import { afterEach, beforeEach, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { diagnoseSlides, formatSlidesReport } from "../src/slides/doctor.ts";
import { registerSlidesTools } from "../src/mcp/tools/slides.ts";
import { ExitCode } from "../src/app/exit-codes.ts";
import { gravarProjetoJson } from "../src/slides/projeto.ts";

let dir: string;
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "slides-"));
  mkdirSync(join(dir, "aula-01"));
  gravarProjetoJson(join(dir, "aula-01"), {
    titulo: "Aula 1", etiqueta: "Aula 01", tema: "default",
    slides: [
      { layout: "capa", titulo: "Abertura", fala: "Receba a turma." },
      { layout: "historia", titulo: "Sem cena", fala: "Conte." },
      { layout: "imagem", titulo: "Tela", imagem: "falta.png", fala: "Mostre." },
      { layout: "ideia", titulo: "Campo a mais", cor: "azul" },
      { tema: "inexistente", layout: "capa", titulo: "X", fala: "Y" },
    ],
  });
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));

test("reports failures and warnings slide by slide", () => {
  const report = diagnoseSlides(dir);
  expect(report.ok).toBe(false);
  expect(report.summary).toMatchObject({ presentations: 1, slides: 5 });
  const issues = report.presentations[0]!.issues.map((i) => `${i.level} ${i.slide} ${i.message}`);
  expect(issues).toContain("fail 2 Falta o campo cena");
  expect(issues).toContain("fail 3 Media not found: falta.png (looked in the project root, assets/images and assets/videos)");
  expect(issues).toContain("warn 4 Field cor is not part of layout ideia and is ignored.");
  expect(issues).toContain("warn 4 No speaker note (fala).");
  expect(issues).toContain("fail 5 Tema desconhecido: inexistente");
  expect(formatSlidesReport(report)).toContain("✗ aula-01");
});

test("a directory without a project fails and an unknown project theme is reported", () => {
  const empty = mkdtempSync(join(tmpdir(), "slides-empty-"));
  const unknown = mkdtempSync(join(tmpdir(), "slides-theme-"));
  gravarProjetoJson(unknown, { titulo: "X", tema: "nenhum", slides: [{ layout: "capa", titulo: "X", fala: "Y" }] });
  try {
    const report = diagnoseSlides(empty);
    expect(report.ok).toBe(false);
    expect(report.collectionIssues.map((i) => i.message).join("\n")).toContain("No slidesfy.json");
    expect(diagnoseSlides(unknown).presentations[0]!.issues.map((i) => i.message)).toContain("Unknown project theme: nenhum");
  } finally { rmSync(empty, { recursive: true, force: true }); rmSync(unknown, { recursive: true, force: true }); }
});

test("every theme showcase project passes the doctor", () => {
  for (const id of ["default", "dark", "chalkboard", "editorial", "technical", "pitch", "minimal", "classic", "poster", "changelog"]) {
    const report = diagnoseSlides(resolve(import.meta.dir, "../themes", id));
    expect(report.summary.fail).toBe(0);
    expect(report.summary.warn).toBe(0);
    expect(report.presentations).toHaveLength(1);
  }
});

test("CLI doctor exits with SLIDES when a slide fails", () => {
  const run = Bun.spawnSync([process.execPath, "run", "src/main.ts", "doctor", dir, "--json"], { stdin: "ignore" });
  expect(run.exitCode).toBe(ExitCode.SLIDES);
  expect(JSON.parse(run.stdout.toString()).data.slides.summary.fail).toBe(4);
});

test("MCP exposes the slides and themes tools", async () => {
  const server = new McpServer({ name: "test", version: "1" });
  const catalog = { name: "test", version: "1", tools: [], resources: [], prompts: [] };
  registerSlidesTools({ server, catalog });
  const client = new Client({ name: "test", version: "1" });
  const [left, right] = InMemoryTransport.createLinkedPair();
  await server.connect(left); await client.connect(right);
  try {
    expect((await client.listTools()).tools.map((t) => t.name)).toEqual(["slides_export", "slides_doctor", "slides_schema", "themes_list", "theme_show"]);
    const doctor = await client.callTool({ name: "slides_doctor", arguments: { dir } });
    expect(doctor.isError).toBe(true);
    const list = await client.callTool({ name: "themes_list", arguments: {} });
    expect((list.structuredContent as { themes: { id: string }[] }).themes.map((t) => t.id)).toContain("poster");
    const show = await client.callTool({ name: "theme_show", arguments: { theme: "classic" } });
    expect((show.structuredContent as { ratio: string }).ratio).toBe("4:3");
    expect((await client.callTool({ name: "theme_show", arguments: { theme: "nada" } })).isError).toBe(true);
  } finally { await client.close(); await server.close(); }
});

test("theme ids of 0.1.0 still work and the doctor asks to rename them", () => {
  const old = mkdtempSync(join(tmpdir(), "slides-legacy-"));
  try {
    gravarProjetoJson(old, { titulo: "X", tema: "padrao", slides: [{ tema: "tecnico", layout: "capa", titulo: "X", fala: "Y" }] });
    const report = diagnoseSlides(old);
    expect(report.theme).toBe("default");
    expect(report.presentations[0]!.themes).toEqual(["technical"]);
    expect(report.summary.fail).toBe(0);
    expect(report.presentations[0]!.issues.map((i) => i.message).join("\n")).toContain("renamed to default");
  } finally { rmSync(old, { recursive: true, force: true }); }
});
