/**
 * Template catalog of the presentation server (spec 0013): the /api/templates listing, the
 * route that creates a project from a template, its refusals, and the browser flow from the
 * library strip to the new project's panel. Spec 0015 adds the theme of the new project: the
 * themes each template accepts, with swatch colors, the `theme` of the creation route and the
 * theme picker of the new project screen.
 */
import { afterAll, beforeAll, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright";
import { gravarProjetoJson, lerProjetoJson } from "../src/slides/projeto.ts";
import { nativeTemplateIds } from "../src/slides/templates.ts";
import { themeFamily } from "../src/slides/themes/definicoes.ts";
import { NoPresentationsError, startServer, type RunningServer } from "../src/web/server.ts";

const hasBrowser = await chromium.launch({ timeout: 5_000 }).then(async (browser) => {
  await browser.close();
  return true;
}, () => false);

let root = "";
let server: RunningServer;

beforeAll(async () => {
  root = await mkdtemp(join(tmpdir(), "slidesfy-templates-web-"));
  await mkdir(join(root, "_templates", "aula", "roteiro"), { recursive: true });
  gravarProjetoJson(join(root, "_templates", "aula"), { titulo: "Aula modelo", tema: "classic", slides: [{ layout: "capa", titulo: "Aula", fala: "Abertura" }] } as never);
  await Bun.write(join(root, "_templates", "aula", "roteiro", "notas.md"), "# Notas\n");
  await mkdir(join(root, "existente"));
  gravarProjetoJson(join(root, "existente"), { titulo: "Existente", slides: [{ layout: "lousa", fala: "Lousa" }] } as never);
  server = startServer({ dir: root, port: 0 });
});

afterAll(async () => {
  server?.stop();
  await rm(root, { recursive: true, force: true });
});

const post = (body: unknown, type = "application/json") => fetch(`${server.url}api/templates/projetos`, {
  method: "POST", headers: { "content-type": type }, body: JSON.stringify(body),
});

test("the root lists its templates first and the native ones after", async () => {
  const data = await (await fetch(`${server.url}api/templates`)).json() as { raiz: boolean; podeCriar: boolean; templates: { id: string; origin: string; theme: string; ratio: string; slides: number }[] };
  expect(data.raiz).toBe(true);
  expect(data.podeCriar).toBe(true);
  expect(data.templates[0]).toMatchObject({ id: "aula", origin: "root", theme: "classic", ratio: "6:5", slides: 1 });
  expect(data.templates.filter((t) => t.origin === "native").map((t) => t.id)).toContain("changelog");
});

test("the route creates a project from a template and refuses invalid requests", async () => {
  const created = await post({ template: "aula", pasta: "encontro-01", titulo: "Encontro 01" });
  expect(created.status).toBe(201);
  expect(await created.json()).toMatchObject({ id: "encontro-01", template: "aula", painel: "/encontro-01/painel", publico: "/encontro-01" });
  expect(lerProjetoJson(join(root, "encontro-01"))?.titulo).toBe("Encontro 01");
  expect(existsSync(join(root, "encontro-01", "roteiro", "notas.md"))).toBe(true);
  for (const folder of ["assets/audio", "assets/pages", "gravacao", "export"]) expect(existsSync(join(root, "encontro-01", folder))).toBe(true);
  expect((await (await fetch(`${server.url}api/apresentacoes/encontro-01`)).json()).titulo).toBe("Encontro 01");

  const native = await post({ template: "changelog", pasta: "n8n-v3" });
  expect(native.status).toBe(201);
  expect(lerProjetoJson(join(root, "n8n-v3"))?.titulo).toBe("n8n-v3");

  const refusals: [unknown, number, string?][] = [
    [{ template: "aula", pasta: "existente" }, 409, "exists"],
    [{ template: "aula", pasta: "encontro-01" }, 409, "exists"],
    [{ template: "aula", pasta: "a/b" }, 400, "invalid-name"],
    [{ template: "aula", pasta: ".." }, 400, "invalid-name"],
    [{ template: "aula", pasta: "../fora" }, 400, "invalid-name"],
    [{ template: "aula", pasta: "_templates" }, 400, "invalid-name"],
    [{ template: "aula", pasta: ".oculta" }, 400, "invalid-name"],
    [{ template: "aula", pasta: "  " }, 400, "invalid-name"],
    [{ template: "nao-existe", pasta: "novo" }, 404, "unknown-template"],
    [{ template: "aula" }, 400],
  ];
  for (const [body, status, reason] of refusals) {
    const answer = await post(body);
    expect(answer.status).toBe(status);
    if (reason) expect((await answer.json()).motivo).toBe(reason);
  }
  expect((await post({ template: "aula", pasta: "x" }, "text/plain")).status).toBe(415);
  expect(existsSync(join(root, "fora"))).toBe(false);
  expect(existsSync(join(root, "novo"))).toBe(false);
});

test("templates carry the themes they accept, with swatch colors (spec 0015)", async () => {
  type Option = { id: string; nome: string; cores?: { fundo: string; titulo: string; destaque: string } };
  const data = await (await fetch(`${server.url}api/templates`)).json() as { templates: { id: string; origin: string; themes: string[]; themeOptions: Option[] }[] };
  const native = (id: string) => data.templates.find((t) => t.id === id && t.origin === "native")!;
  expect(native("default").themes).toEqual(themeFamily("default"));
  expect(native("default").themeOptions.map((o) => o.id)).toEqual(themeFamily("default"));
  const dark = native("default").themeOptions.find((o) => o.id === "dark")!;
  expect(dark.cores).toBeDefined();
  for (const value of Object.values(dark.cores!)) expect(value).toMatch(/^#|^rgb|^hsl|^oklch/i);
  expect(native("changelog").themes).toEqual(["changelog"]);
  expect(native("changelog").themeOptions).toHaveLength(1);
});

test("the creation route takes theme inside the family and refuses outside it (spec 0015)", async () => {
  const created = await post({ template: "default", pasta: "curso-escuro", theme: "dark" });
  expect(created.status).toBe(201);
  expect(await created.json()).toMatchObject({ id: "curso-escuro", template: "default", theme: "dark" });
  expect(lerProjetoJson(join(root, "curso-escuro"))?.tema).toBe("dark");

  const refused = await post({ template: "changelog", pasta: "v4", theme: "dark" });
  expect(refused.status).toBe(400);
  expect((await refused.json()).motivo).toBe("invalid-theme");
  expect(existsSync(join(root, "v4"))).toBe(false);
  expect((await post({ template: "default", pasta: "v5", theme: 7 })).status).toBe(400);
});

test("a server of a single project lists no template and never creates", async () => {
  const single = startServer({ dir: join(root, "existente"), port: 0 });
  try {
    expect(await (await fetch(`${single.url}api/templates`)).json()).toEqual({ raiz: false, podeCriar: false, templates: [] });
    const answer = await fetch(`${single.url}api/templates/projetos`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ template: "default", pasta: "outro" }) });
    expect(answer.status).toBe(409);
    expect(existsSync(join(root, "existente", "outro"))).toBe(false);
  } finally {
    single.stop();
  }
});

test("a root with only templates opens; an empty folder still does not", async () => {
  const onlyTemplates = await mkdtemp(join(tmpdir(), "slidesfy-only-templates-"));
  const empty = await mkdtemp(join(tmpdir(), "slidesfy-empty-root-"));
  try {
    await mkdir(join(onlyTemplates, "_templates", "base"), { recursive: true });
    gravarProjetoJson(join(onlyTemplates, "_templates", "base"), { titulo: "Base", slides: [{ layout: "lousa" }] } as never);
    const opened = startServer({ dir: onlyTemplates, port: 0 });
    expect(opened.presentations).toBe(0);
    opened.stop();
    expect(() => startServer({ dir: empty, port: 0 })).toThrow(NoPresentationsError);
  } finally {
    await rm(onlyTemplates, { recursive: true, force: true });
    await rm(empty, { recursive: true, force: true });
  }
});

test.skipIf(!hasBrowser)("the library shows the template strip and creates a project on its own screen", async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto(server.url);
    const strip = page.locator(".bib-templates");
    await strip.waitFor();
    await expect(page.locator(".bib-lista").first().locator("li").count()).resolves.toBeGreaterThan(0);
    const card = strip.locator('li[data-template="aula"]');
    await expect(card.locator(".bib-origem").textContent()).resolves.toBe("Desta raiz");
    await expect(card.locator("small").textContent()).resolves.toContain("tema classic, 6:5, 1 slide");
    await expect(strip.locator('li[data-origem="native"]').count()).resolves.toBe(nativeTemplateIds().length);

    // Keyboard: the create action is reachable with Tab and shows a visible focus ring.
    const action = card.getByRole("link", { name: "Criar projeto a partir do template aula" });
    await action.focus();
    await expect(action.evaluate((el) => getComputedStyle(el).outlineStyle)).resolves.not.toBe("none");
    await page.keyboard.press("Enter");
    await page.waitForURL(/\/_novo\?template=aula$/);
    await expect(page.locator(".novo-form").count()).resolves.toBe(1);
    await expect(page.locator(".modal, dialog").count()).resolves.toBe(0);

    // The folder name follows the title; an existing project is refused before the request.
    await page.getByLabel("Título").fill("Existente");
    await expect(page.getByLabel("Nome da pasta").inputValue()).resolves.toBe("existente");
    await page.getByRole("button", { name: /Criar e abrir o painel/ }).click();
    await expect(page.locator(".novo-erro").textContent()).resolves.toContain("Já existe um projeto");
    await page.getByLabel("Título").fill("Encontro Dois");
    await expect(page.getByLabel("Nome da pasta").inputValue()).resolves.toBe("encontro-dois");
    await page.getByRole("button", { name: /Criar e abrir o painel/ }).click();
    await page.waitForURL(/\/encontro-dois\/painel$/);
    await page.locator(".painel .identidade h1").waitFor();
    await expect(page.locator(".painel .identidade h1").textContent()).resolves.toBe("Encontro Dois");
    expect(existsSync(join(root, "encontro-dois", "roteiro", "notas.md"))).toBe(true);
  } finally {
    await browser.close();
  }
}, 60_000);

test.skipIf(!hasBrowser)("the theme picker shows for a family template, is reached with Tab and creates in the chosen theme (spec 0015)", async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto(`${server.url}_novo?template=changelog`);
    await page.locator(".novo-form").waitFor();
    await expect(page.locator(".novo-temas").count()).resolves.toBe(0);

    await page.goto(`${server.url}_novo?template=default`);
    await page.locator(".novo-temas").waitFor();
    const options = page.locator('.novo-temas input[type="radio"]');
    await expect(options.count()).resolves.toBe(themeFamily("default").length);
    await expect(page.locator('.novo-temas input[value="default"]').isChecked()).resolves.toBe(true);
    await expect(page.locator('.novo-tema[data-tema="dark"] .novo-tema-amostra i').count()).resolves.toBe(3);
    await expect(page.locator(".modal, dialog").count()).resolves.toBe(0);

    // Tab from the folder name reaches the checked radio; arrows move the choice; the focus ring shows at once.
    await page.getByLabel("Título").fill("Curso Neon");
    await page.getByLabel("Nome da pasta").focus();
    await page.keyboard.press("Tab");
    await expect(page.evaluate(() => (document.activeElement as HTMLInputElement | null)?.value)).resolves.toBe("default");
    await page.keyboard.press("ArrowRight");
    await expect(page.evaluate(() => (document.activeElement as HTMLInputElement | null)?.value)).resolves.toBe("dark");
    await expect(page.locator('.novo-temas input[value="dark"]').isChecked()).resolves.toBe(true);
    const ring = await page.locator('.novo-tema[data-tema="dark"]').evaluate((el) => getComputedStyle(el).outlineStyle);
    expect(ring).not.toBe("none");

    await page.getByRole("button", { name: /Criar e abrir o painel/ }).click();
    await page.waitForURL(/\/curso-neon\/painel$/);
    expect(lerProjetoJson(join(root, "curso-neon"))?.tema).toBe("dark");
  } finally {
    await browser.close();
  }
}, 60_000);
