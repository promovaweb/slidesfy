/**
 * Verifies the root and its templates (spec 0013): `_templates/` stays out of the library,
 * lookup by name prefers the root, `init --template` copies the tree, the native templates
 * pass the template diagnosis, and `doctor`, `templates`, the MCP tools and the TUI tab
 * report the templates apart from the projects.
 */
import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { ExitCode } from "../src/app/exit-codes.ts";
import { HOME_VARIABLE } from "../src/config/paths.ts";
import { listarPastas } from "../src/slides/content.ts";
import { diagnoseSlides, diagnoseTemplate, formatSlidesReport } from "../src/slides/doctor.ts";
import { ASSET_DIRS } from "../src/slides/media.ts";
import { listTemplates, nativeTemplates, resolveTemplate } from "../src/slides/templates.ts";
import { temas } from "../src/slides/themes/definicoes.ts";
import { templateDetail } from "../src/tui/screens/templates.ts";
import { withTui } from "./tui-fixture.ts";

const repo = join(import.meta.dir, "..");
let root: string;
beforeEach(() => { root = mkdtempSync(join(tmpdir(), "slidesfy-root-")); });
afterEach(() => rmSync(root, { recursive: true, force: true }));

/** Writes a small valid project in the default theme. */
function writeProject(dir: string, title: string, extra: Record<string, unknown> = {}): void {
  mkdirSync(dir, { recursive: true });
  const slides = [
    { layout: "capa", titulo: title, fala: "Abertura." },
    { layout: "ideia", parte: "Parte", titulo: "Uma ideia", fala: "Explico a ideia." },
  ];
  writeFileSync(join(dir, "slidesfy.json"), JSON.stringify({ titulo: title, tema: "default", slides, ...extra }, null, 2));
}

/** Runs the binary from a working directory. */
const run = (cwd: string, ...args: string[]) => {
  const result = Bun.spawnSync([process.execPath, "run", join(repo, "src/main.ts"), ...args], { cwd, stdin: "ignore" });
  return { code: result.exitCode, out: result.stdout.toString(), err: result.stderr.toString() };
};

test("a library with _templates/ lists only the projects", () => {
  writeProject(join(root, "aula-01"), "Aula 01");
  writeProject(join(root, "_templates", "aula"), "Modelo de aula");
  writeProject(join(root, "_rascunho"), "Fora da biblioteca");
  expect(listarPastas(root).map((p) => p.id)).toEqual(["aula-01"]);
  expect(diagnoseSlides(root).presentations.map((p) => p.id)).toEqual(["aula-01"]);
});

describe("lookup by name", () => {
  test("native templates exist for every theme", () => {
    expect(nativeTemplates().map((t) => t.id).sort()).toEqual(Object.keys(temas).sort());
    expect(resolveTemplate(root, "editorial")).toMatchObject({ origin: "native", path: null, theme: "editorial" });
    expect(resolveTemplate(root, "nada")).toBeNull();
  });

  test("a root template is found and wins over the native one with the same name", () => {
    writeProject(join(root, "_templates", "aula"), "Modelo de aula");
    writeProject(join(root, "_templates", "changelog"), "Changelog da casa");
    expect(resolveTemplate(root, "aula")).toMatchObject({ origin: "root", path: join(root, "_templates", "aula"), title: "Modelo de aula" });
    expect(resolveTemplate(root, "changelog")).toMatchObject({ origin: "root", title: "Changelog da casa" });
    const all = listTemplates(root);
    expect(all.slice(0, 2).map((t) => t.id)).toEqual(["aula", "changelog"]);
    expect(all.find((t) => t.origin === "native" && t.id === "changelog")?.shadowed).toBe(true);
    expect(all.find((t) => t.origin === "native" && t.id === "default")?.shadowed).toBe(false);
  });

  test("an invalid root template is listed with its error", () => {
    mkdirSync(join(root, "_templates", "quebrado"), { recursive: true });
    writeFileSync(join(root, "_templates", "quebrado", "slidesfy.json"), "{");
    expect(resolveTemplate(root, "quebrado")?.error).toContain("not valid JSON");
  });
});

describe("init --template", () => {
  test("copies the whole tree, rewrites only the title and creates the standard folders", () => {
    const template = join(root, "_templates", "aula");
    writeProject(template, "Modelo de aula", { descricao: "Aula padrão", etiqueta: "Encontro" });
    mkdirSync(join(template, "assets", "images"), { recursive: true });
    writeFileSync(join(template, "assets", "images", "capa.png"), "png");
    mkdirSync(join(template, "roteiro"), { recursive: true });
    writeFileSync(join(template, "roteiro", "roteiro.md"), "# Roteiro\n");

    const result = run(root, "init", "aula-02", "--template", "aula", "--title", "Aula 02", "--json");
    expect(result.code).toBe(ExitCode.SUCCESS);
    const data = JSON.parse(result.out).data;
    expect(data.template).toEqual({ id: "aula", origin: "root", path: template });
    const project = join(root, "aula-02");
    const json = JSON.parse(readFileSync(join(project, "slidesfy.json"), "utf8"));
    expect(json.titulo).toBe("Aula 02");
    expect(json.descricao).toBe("Aula padrão");
    expect(json.etiqueta).toBe("Encontro");
    expect(readFileSync(join(project, "assets", "images", "capa.png"), "utf8")).toBe("png");
    expect(readFileSync(join(project, "roteiro", "roteiro.md"), "utf8")).toBe("# Roteiro\n");
    for (const folder of [...Object.values(ASSET_DIRS), "roteiro", "gravacao", "export"]) {
      expect(existsSync(join(project, folder, ".gitkeep"))).toBe(true);
    }
    // The template itself is untouched.
    expect(JSON.parse(readFileSync(join(template, "slidesfy.json"), "utf8")).titulo).toBe("Modelo de aula");
  });

  test("writes a native template and defaults the title to the folder name", () => {
    expect(run(root, "init", "n8n-v3", "--template", "changelog").code).toBe(ExitCode.SUCCESS);
    const json = JSON.parse(readFileSync(join(root, "n8n-v3", "slidesfy.json"), "utf8"));
    expect(json.titulo).toBe("n8n-v3");
    expect(json.tema).toBe("changelog");
    expect(json.slides.length).toBe(nativeTemplates().find((t) => t.id === "changelog")!.slides);
  });

  test("refuses a folder that is already a project, an unknown template and a theme outside the template family", () => {
    writeProject(join(root, "pronto"), "Pronto");
    expect(run(root, "init", "pronto", "--template", "default").code).toBe(ExitCode.USAGE);
    expect(run(root, "init", "novo", "--template", "nada").code).toBe(ExitCode.NOT_FOUND);
    expect(run(root, "init", "novo", "--template", "changelog", "--theme", "dark").code).toBe(ExitCode.USAGE);
    expect(existsSync(join(root, "novo"))).toBe(false);
  });

  test("--theme projects get the same standard folders", () => {
    expect(run(root, "init", "tema", "--theme", "dark").code).toBe(ExitCode.SUCCESS);
    for (const folder of [...Object.values(ASSET_DIRS), "roteiro", "gravacao", "export"]) {
      expect(existsSync(join(root, "tema", folder, ".gitkeep"))).toBe(true);
    }
    expect(readFileSync(join(root, "tema", "assets", "README.md"), "utf8")).toContain("audio/");
  });
});

test("every native template passes the template diagnosis", () => {
  for (const entry of nativeTemplates()) {
    const report = diagnoseTemplate(entry);
    expect({ id: entry.id, fail: report.issues.filter((i) => i.level === "fail") }).toEqual({ id: entry.id, fail: [] });
    expect(report.status).not.toBe("fail");
  }
});

test("doctor at a root separates projects and templates", () => {
  writeProject(join(root, "aula-01"), "Aula 01");
  writeProject(join(root, "_templates", "aula"), "Modelo de aula", { marca: { logo: "assets/brand/falta.png" } });
  const report = diagnoseSlides(root);
  expect(report.presentations.map((p) => p.id)).toEqual(["aula-01"]);
  expect(report.templates?.map((t) => ({ id: t.id, origin: t.origin, status: t.status }))).toEqual([{ id: "aula", origin: "root", status: "fail" }]);
  expect(report.summary).toMatchObject({ presentations: 1, templates: 1 });
  expect(report.ok).toBe(false);
  const text = formatSlidesReport(report);
  expect(text).toContain("Templates (_templates/)");
  expect(text.indexOf("aula-01")).toBeLessThan(text.indexOf("Templates (_templates/)"));

  const cli = run(root, "doctor", "--json");
  expect(cli.code).toBe(ExitCode.SLIDES);
  const slides = JSON.parse(cli.out).data.slides;
  expect(slides.templates[0]).toMatchObject({ id: "aula", origin: "root" });
  expect(slides.templates[0].issues[0].message).toContain("Brand logo not found");
  // A project folder is not a root: no templates group.
  expect(diagnoseSlides(join(root, "aula-01")).templates).toBeUndefined();
});

test("a root with only templates warns instead of failing", () => {
  writeProject(join(root, "_templates", "aula"), "Modelo de aula");
  const report = diagnoseSlides(root);
  expect(report.ok).toBe(true);
  expect(report.collectionIssues[0]?.level).toBe("warn");
});

test("templates lists and shows from the CLI", () => {
  writeProject(join(root, "_templates", "default"), "Default da casa");
  const list = run(root, "templates", "--json");
  expect(list.code).toBe(ExitCode.SUCCESS);
  const templates = JSON.parse(list.out).data.templates;
  expect(templates[0]).toMatchObject({ id: "default", origin: "root" });
  expect(templates.find((t: { id: string; origin: string }) => t.id === "default" && t.origin === "native").shadowed).toBe(true);
  expect(run(root, "templates").out).toContain("shadowed by _templates/default");
  const show = JSON.parse(run(root, "templates", "default", "--json").out).data;
  expect(show).toMatchObject({ id: "default", origin: "root", shadows: true, files: ["slidesfy.json"], layouts: ["capa", "ideia"] });
  expect(run(root, "templates", "nada").code).toBe(ExitCode.NOT_FOUND);
  expect(run(root, "templates", "--root", join(root, "nada"), "--json").out).not.toContain("\"origin\":\"root\"");
});

test("MCP tools templates_list and template_show", async () => {
  writeProject(join(root, "_templates", "aula"), "Modelo de aula");
  const home = mkdtempSync(join(tmpdir(), "slidesfy-mcp-"));
  const client = new Client({ name: "test", version: "0.0.0" });
  await client.connect(new StdioClientTransport({
    command: process.execPath, args: ["run", "src/main.ts", "mcp"], cwd: repo,
    env: { ...(process.env as Record<string, string>), [HOME_VARIABLE]: home }, stderr: "pipe",
  }));
  try {
    const list = await client.callTool({ name: "templates_list", arguments: { root } });
    const data = list.structuredContent as { templates: { id: string; origin: string }[] };
    expect(data.templates[0]).toMatchObject({ id: "aula", origin: "root" });
    expect(data.templates.filter((t) => t.origin === "native")).toHaveLength(Object.keys(temas).length);
    const show = await client.callTool({ name: "template_show", arguments: { root, name: "aula" } });
    expect(show.structuredContent).toMatchObject({ id: "aula", origin: "root", layouts: ["capa", "ideia"] });
    const missing = await client.callTool({ name: "template_show", arguments: { root, name: "nada" } });
    expect(missing.isError).toBe(true);
  } finally {
    await client.close();
    rmSync(home, { recursive: true, force: true });
  }
}, 20_000);

describe("TUI templates tab", () => {
  test("the detail shows origin, slides and the init command", () => {
    writeProject(join(root, "_templates", "default"), "Default da casa");
    const [own, ...rest] = listTemplates(root);
    const detail = templateDetail(root, own);
    expect(detail).toContain(`origin ${join(root, "_templates", "default")}`);
    expect(detail).toContain("01 capa");
    expect(detail).toContain("slidesfy init <project> --template default");
    const shadowed = templateDetail(root, rest.find((t) => t.id === "default"));
    expect(shadowed).toContain("Shadowed by _templates/default");
    expect(shadowed).not.toContain("--template default");
  });

  test("the tab renders the native templates in the menu", async () => {
    await withTui(async (setup) => {
      const frame = setup.captureCharFrame();
      expect(frame).toContain("Templates");
      expect(frame).toContain("ORIGIN");
      expect(frame).toContain("native");
      expect(frame).toContain("changelog");
    }, "templates");
  });
});
