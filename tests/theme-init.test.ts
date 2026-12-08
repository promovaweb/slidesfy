/**
 * Theme chosen when a project is created from a template (spec 0015): the family rule of
 * `createProjectFromTemplate`, `init --template --theme` with its refusal, the `themes` field
 * of `templates` and the `family` field of `themes`, in the CLI, the MCP tools and the TUI detail.
 */
import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { ExitCode } from "../src/app/exit-codes.ts";
import { HOME_VARIABLE } from "../src/config/paths.ts";
import { checkTemplateTheme, createProjectFromTemplate, listTemplates, resolveTemplate, templateThemesLabel } from "../src/slides/templates.ts";
import { temas, themeFamily } from "../src/slides/themes/definicoes.ts";
import { templateDetail } from "../src/tui/screens/templates.ts";

const repo = join(import.meta.dir, "..");
const family = themeFamily("default");
let root: string;
beforeEach(() => { root = mkdtempSync(join(tmpdir(), "slidesfy-theme-init-")); });
afterEach(() => rmSync(root, { recursive: true, force: true }));

/** Runs the binary from a working directory. */
const run = (cwd: string, ...args: string[]) => {
  const result = Bun.spawnSync([process.execPath, "run", join(repo, "src/main.ts"), ...args], { cwd, stdin: "ignore" });
  return { code: result.exitCode, out: result.stdout.toString(), err: result.stderr.toString() };
};

/** Reads the project file of a created project. */
const project = (name: string) => JSON.parse(readFileSync(join(root, name, "slidesfy.json"), "utf8"));

/** Writes a root template in the default theme; the second slide keeps a theme of its own. */
function writeRootTemplate(name: string): void {
  const dir = join(root, "_templates", name);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "slidesfy.json"), JSON.stringify({
    titulo: "Modelo", tema: "default",
    slides: [{ layout: "capa", titulo: "Modelo", fala: "Abertura." }, { layout: "ideia", tema: "chalkboard", titulo: "Ideia", fala: "Ideia." }],
  }, null, 2));
}

describe("family rule", () => {
  test("the default family holds default, dark and chalkboard", () => {
    expect(family.slice(0, 3)).toEqual(["default", "dark", "chalkboard"]);
    expect(family.every((id) => temas[id]?.familia === "default")).toBe(true);
    expect(themeFamily("changelog")).toEqual(["changelog"]);
  });

  test("templates carry the themes they accept", () => {
    writeRootTemplate("aula");
    const templates = listTemplates(root);
    expect(templates.find((t) => t.id === "aula")!.themes).toEqual(family);
    expect(templates.find((t) => t.id === "dark" && t.origin === "native")!.themes).toEqual(family);
    expect(templates.find((t) => t.id === "changelog")!.themes).toEqual(["changelog"]);
    expect(templateThemesLabel(resolveTemplate(root, "aula")!)).toBe(`default family (${family.length})`);
    expect(templateThemesLabel(resolveTemplate(root, "changelog")!)).toBe("changelog");
  });

  test("checkTemplateTheme accepts the family and refuses the rest, citing the accepted themes", () => {
    const changelog = resolveTemplate(root, "changelog")!;
    expect(checkTemplateTheme(changelog, "changelog")).toEqual({ ok: true, theme: "changelog" });
    const refused = checkTemplateTheme(changelog, "dark");
    expect(refused.ok).toBe(false);
    if (!refused.ok) expect(refused.message).toContain("accepts only these themes: changelog");
    expect(checkTemplateTheme(resolveTemplate(root, "default")!, "escuro")).toEqual({ ok: true, theme: "dark" });
    expect(checkTemplateTheme(resolveTemplate(root, "default")!, "editorial").ok).toBe(false);
  });

  test("createProjectFromTemplate rewrites only the top-level tema", () => {
    writeRootTemplate("aula");
    const created = createProjectFromTemplate(root, "aula", "aula-01", "", "dark");
    expect(created).toMatchObject({ ok: true, theme: "dark" });
    const json = project("aula-01");
    expect(json.tema).toBe("dark");
    expect(json.slides[1].tema).toBe("chalkboard");
    expect(createProjectFromTemplate(root, "changelog", "v1", "", "dark")).toMatchObject({ ok: false, reason: "invalid-theme" });
    expect(existsSync(join(root, "v1"))).toBe(false);
    // The template theme itself, or no theme at all, keeps the template as it is.
    expect(createProjectFromTemplate(root, "changelog", "v2", "", "changelog")).toMatchObject({ ok: true, theme: "changelog" });
    expect(project("v2").tema).toBe("changelog");
  });
});

describe("init --template --theme", () => {
  test("creates a project of a default template from the root in dark", () => {
    writeRootTemplate("aula");
    const result = run(root, "init", "aula-02", "--template", "aula", "--theme", "dark", "--json");
    expect(result.code).toBe(ExitCode.SUCCESS);
    expect(JSON.parse(result.out).data).toMatchObject({ theme: "dark", template: { id: "aula", origin: "root" } });
    expect(project("aula-02").tema).toBe("dark");
    expect(project("aula-02").slides[1].tema).toBe("chalkboard");
  });

  test("a native template of the family takes another theme of the family (neon when registered)", () => {
    const target = family.at(-1)!;
    expect(run(root, "init", "curso", "--template", "default", "--theme", target).code).toBe(ExitCode.SUCCESS);
    expect(project("curso").tema).toBe(target);
  });

  test("refuses --template changelog --theme dark with the usage exit code and the accepted theme", () => {
    const result = run(root, "init", "v3", "--template", "changelog", "--theme", "dark");
    expect(result.code).toBe(ExitCode.USAGE);
    expect(result.err).toContain("accepts only these themes: changelog");
    expect(existsSync(join(root, "v3"))).toBe(false);
    if (family.includes("neon")) {
      const neon = run(root, "init", "v3", "--template", "changelog", "--theme", "neon");
      expect(neon.code).toBe(ExitCode.USAGE);
      expect(neon.err).toContain("accepts only these themes: changelog");
    }
  });

  test("--theme without --template still writes the first slides of the theme", () => {
    expect(run(root, "init", "solo", "--theme", "dark").code).toBe(ExitCode.SUCCESS);
    expect(project("solo").tema).toBe("dark");
  });
});

describe("listings", () => {
  test("templates shows the accepted themes in text and in --json", () => {
    const text = run(root, "templates").out;
    expect(text).toMatch(/^default\s+native\s+default\s+default family \(\d+\)/m);
    expect(text).toMatch(/^changelog\s+native\s+changelog\s+changelog\s/m);
    const data = JSON.parse(run(root, "templates", "--json").out).data;
    expect(data.templates.find((t: { id: string }) => t.id === "changelog").themes).toEqual(["changelog"]);
    const show = JSON.parse(run(root, "templates", "dark", "--json").out).data;
    expect(show.themes).toEqual(family);
  });

  test("themes marks the family in text and in --json", () => {
    const data = JSON.parse(run(root, "themes", "--json").out).data as { id: string; family: string }[];
    for (const theme of data) expect(theme.family).toBe(family.includes(theme.id) ? "default" : "");
    expect(run(root, "themes").out).toMatch(/^dark\s+default family/m);
  });

  test("the TUI detail lists the accepted themes", () => {
    const changelog = listTemplates(root).find((t) => t.id === "changelog");
    expect(templateDetail(root, changelog)).toContain("themes changelog");
    expect(templateDetail(root, listTemplates(root).find((t) => t.id === "default"))).toContain(`themes ${family.join(", ")}`);
  });

  test("MCP templates_list, template_show and themes_list carry themes and family", async () => {
    const home = mkdtempSync(join(tmpdir(), "slidesfy-mcp-"));
    const client = new Client({ name: "test", version: "0.0.0" });
    await client.connect(new StdioClientTransport({
      command: process.execPath, args: ["run", "src/main.ts", "mcp"], cwd: repo,
      env: { ...(process.env as Record<string, string>), [HOME_VARIABLE]: home }, stderr: "pipe",
    }));
    try {
      const list = (await client.callTool({ name: "templates_list", arguments: { root } })).structuredContent as { templates: { id: string; themes: string[] }[] };
      expect(list.templates.find((t) => t.id === "changelog")!.themes).toEqual(["changelog"]);
      const show = (await client.callTool({ name: "template_show", arguments: { root, name: "chalkboard" } })).structuredContent as { themes: string[] };
      expect(show.themes).toEqual(family);
      const themes = (await client.callTool({ name: "themes_list", arguments: {} })).structuredContent as { themes: { id: string; family: string }[] };
      expect(themes.themes.find((t) => t.id === "dark")!.family).toBe("default");
      expect(themes.themes.find((t) => t.id === "pitch")!.family).toBe("");
    } finally {
      await client.close();
      rmSync(home, { recursive: true, force: true });
    }
  }, 20_000);
});
