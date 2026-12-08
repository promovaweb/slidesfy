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
import { montarDoProjeto } from "../src/slides/content.ts";
import { listThemes } from "../src/cli/commands/themes.ts";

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
  expect(issues).toContain("fail 3 Media not found: falta.png (looked in the project root, assets/images, assets/videos and assets/audio)");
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
  for (const id of ["default", "dark", "chalkboard", "editorial", "technical", "pitch", "minimal", "classic", "poster", "changelog", "gradient", "blocks", "paper", "neon"]) {
    const report = diagnoseSlides(resolve(import.meta.dir, "../themes", id));
    expect(report.summary.fail).toBe(0);
    expect(report.summary.warn).toBe(0);
    expect(report.presentations).toHaveLength(1);
  }
});

test("every theme supports both native sizes and declares its default", () => {
  const catalog = listThemes();
  expect(catalog).toHaveLength(14);
  for (const { id, ratio, ratios } of catalog) {
    expect(ratio).toBe(id === "classic" || id === "poster" ? "6:5" : "16:9");
    expect(ratios).toContainEqual({ ratio: "16:9", width: 1920, height: 1080 });
    expect(ratios).toContainEqual({ ratio: "6:5", width: 1296, height: 1080 });
  }
});

test("reads theme defaults, project overrides and fixed slides", () => {
  const project = join(dir, "aula-01");
  const slides = [
    { layout: "lousa" },
    { layout: "lousa", tema: "classic" },
    { layout: "lousa", proporcao: "16:9" as const },
  ];
  gravarProjetoJson(project, { tema: "changelog", slides });
  expect(montarDoProjeto("aula-01", project).slides.map(({ proporcao }) => proporcao)).toEqual(["16:9", "6:5", "16:9"]);

  gravarProjetoJson(project, { tema: "changelog", proporcao: "16:9", slides });
  expect(montarDoProjeto("aula-01", project).slides.map(({ proporcao }) => proporcao)).toEqual(["16:9", "16:9", "16:9"]);
  expect(montarDoProjeto("aula-01", project, "6:5").slides.map(({ proporcao }) => proporcao)).toEqual(["6:5", "6:5", "16:9"]);
});

test("reports an unknown project and slide ratio without rewriting the project", async () => {
  const project = join(dir, "aula-01");
  const source = Bun.file(join(project, "slidesfy.json"));
  const original = JSON.stringify({ titulo: "Aula", proporcao: "4:3", slides: [
    { layout: "lousa", fala: "Abra." },
    { layout: "lousa", proporcao: "4:3", fala: "Continue." },
  ] });
  await Bun.write(source, original);
  const presentation = montarDoProjeto("aula-01", project);
  expect(presentation.proporcao).toBe("16:9");
  expect(presentation.slides.map(({ proporcao }) => proporcao)).toEqual(["16:9", "16:9"]);

  const report = diagnoseSlides(project);
  expect(report.ok).toBe(false);
  expect(report.summary).toMatchObject({ fail: 2, warn: 0 });
  expect(report.presentations[0]!.issues).toEqual([
    expect.objectContaining({ level: "fail", message: 'Project proporcao must be "16:9" or "6:5". Got "4:3".' }),
    expect.objectContaining({ level: "fail", slide: 2, message: 'Slide proporcao must be "16:9" or "6:5". Got "4:3".' }),
  ]);
  expect(await source.text()).toBe(original);
});

test("the retired changelog id is an unknown theme in projects, slides and styles", () => {
  const project = join(dir, "aula-01");
  gravarProjetoJson(project, {
    titulo: "Aula", tema: "changelog-4x3",
    slides: [{ layout: "lousa", tema: "changelog-4x3", fala: "Abra." }],
    estilo: { temas: { "changelog-4x3": { cores: { fundo: "#000000" } } } },
  });
  const report = diagnoseSlides(project);
  expect(report.ok).toBe(false);
  expect(report.presentations[0]!.issues).toEqual([
    { level: "fail", message: "Unknown project theme: changelog-4x3" },
    { level: "warn", message: 'estilo.temas: unknown theme "changelog-4x3".' },
    expect.objectContaining({ level: "fail", slide: 1, message: "Tema desconhecido: changelog-4x3" }),
  ]);
});

test("CLI doctor exits with SLIDES when a slide fails", () => {
  const run = Bun.spawnSync([process.execPath, "run", "src/main.ts", "doctor", dir, "--json"], { stdin: "ignore" });
  expect(run.exitCode).toBe(ExitCode.SLIDES);
  expect(JSON.parse(run.stdout.toString()).data.slides.summary.fail).toBe(4);
});

test("CLI doctor rejects an invalid ratio passed inline", () => {
  const run = Bun.spawnSync([process.execPath, "run", "src/main.ts", "doctor", dir, "--ratio=4:3", "--json"], { stdin: "ignore" });
  expect(run.exitCode).toBe(ExitCode.USAGE);
  expect(JSON.parse(run.stdout.toString()).error.details).toEqual({ option: "--ratio", value: "4:3", accepted: ["16:9", "6:5"] });
});

test("MCP exposes the slides and themes tools", async () => {
  const server = new McpServer({ name: "test", version: "1" });
  const catalog = { name: "test", version: "1", tools: [], resources: [], prompts: [] };
  registerSlidesTools({ server, catalog });
  const client = new Client({ name: "test", version: "1" });
  const [left, right] = InMemoryTransport.createLinkedPair();
  await server.connect(left); await client.connect(right);
  try {
    const { tools } = await client.listTools();
    expect(tools.map((t) => t.name)).toEqual(["slides_export", "slides_doctor", "slides_schema", "themes_list", "theme_show"]);
    expect(tools.find((tool) => tool.name === "slides_doctor")?.inputSchema.properties?.fit).toMatchObject({ type: "boolean" });
    for (const name of ["slides_doctor", "slides_export"]) {
      expect(tools.find((tool) => tool.name === name)?.inputSchema.properties?.ratio).toMatchObject({
        enum: ["16:9", "6:5"],
      });
      const invalid = await client.callTool({ name, arguments: { dir, ratio: "4:3" } });
      expect(invalid.isError).toBe(true);
      expect(invalid.structuredContent).toBeUndefined();
      expect(invalid.content).toEqual([expect.objectContaining({ type: "text", text: expect.stringContaining("Invalid arguments") })]);
    }
    const doctor = await client.callTool({ name: "slides_doctor", arguments: { dir, ratio: "6:5" } });
    expect(doctor.isError).toBe(true);
    expect(doctor.structuredContent).toMatchObject({ presentations: [{ ratio: "6:5" }] });
    const schema = await client.callTool({ name: "slides_schema", arguments: {} });
    const projectAndSlideFields = {
      proporcao: { enum: ["16:9", "6:5"] },
      tema: { enum: listThemes().map(({ id }) => id) },
    };
    expect(schema.structuredContent).toMatchObject({
      properties: { ...projectAndSlideFields, slides: { items: { properties: projectAndSlideFields } } },
    });
    const list = await client.callTool({ name: "themes_list", arguments: {} });
    expect((list.structuredContent as { themes: { id: string }[] }).themes.map((t) => t.id)).toContain("poster");
    const show = await client.callTool({ name: "theme_show", arguments: { theme: "classic" } });
    expect((show.structuredContent as { ratio: string }).ratio).toBe("6:5");
    expect(await client.callTool({ name: "theme_show", arguments: { theme: "changelog-4x3" } })).toMatchObject({
      isError: true, content: [{ type: "text", text: "Unknown theme: changelog-4x3" }],
    });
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
