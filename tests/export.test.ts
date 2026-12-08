/** Covers the CLI envelope, print layout, image readiness and the presenter's export API. */
import { expect, test } from "bun:test";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { basename, join, resolve } from "node:path";
import { chromium } from "playwright";
import { ExitCode } from "../src/app/exit-codes.ts";
import { diagnoseSlidesFit } from "../src/slides/doctor.ts";
import { exportSlides } from "../src/slides/export.ts";
import { gravarProjetoJson } from "../src/slides/projeto.ts";
import { temas } from "../src/slides/themes/definicoes.ts";
import { startServer } from "../src/web/server.ts";

const app = resolve(import.meta.dir, "../src/main.ts");
const hasBrowser = await chromium.launch({ timeout: 5_000 }).then(async (browser) => {
  await browser.close();
  return true;
}, () => false);

async function cli(...args: string[]) {
  const subprocess = Bun.spawn([process.execPath, app, ...args, "--json"], { stdout: "pipe", stderr: "pipe" });
  const [code, stdout, stderr] = await Promise.all([subprocess.exited, new Response(subprocess.stdout).text(), new Response(subprocess.stderr).text()]);
  return { code, data: JSON.parse(stdout), stderr };
}

test("export rejects unknown formats and missing projects", async () => {
  const result = await cli("export", "--format", "jpeg");
  expect(result.code).toBe(ExitCode.USAGE);
  expect(result.data.error.details.accepted).toEqual(["png", "pdf", "all"]);
  for (const command of ["doctor", "export"]) {
    const invalid = await cli(command, "--ratio", "4:3");
    expect(invalid.code).toBe(ExitCode.USAGE);
    expect(invalid.data.error.details).toEqual({ option: "--ratio", value: "4:3", accepted: ["16:9", "6:5"] });
  }
  const missing = await cli("export", join(tmpdir(), crypto.randomUUID()));
  expect(missing.code).toBe(ExitCode.NOT_FOUND);
});

/** Tests that require rendering also run on machines with the Playwright Chromium installed. */
test.skipIf(!hasBrowser)("a library produces one result per project and preserves each slide size", async () => {
  const dir = await mkdtemp(join(tmpdir(), "slidesfy-export-"));
  try {
    const wide = { layout: "lousa", titulo: "Slide largo", fala: "Fala para conferir a faixa", anotacoes: [
      { id: "saved", pontos: [100, 230], ferramenta: "texto", espessura: 64, cor: "#01E3C4", texto: "Traço salvo" },
    ] };
    const classic = { layout: "lousa", tema: "classic", titulo: "Slide em 6:5" };
    for (const [name, slides] of [["one", [wide, classic]], ["two", [classic]]] as const) {
      await mkdir(join(dir, name));
      await Bun.write(join(dir, name, "slidesfy.json"), JSON.stringify({ titulo: "Demonstração", slides }));
    }
    const result = await cli("export", dir, "--notes");
    expect(result.code).toBe(0);
    expect(result.stderr).toContain("[one] PNG 2/2");
    // A root without --out: each project writes into its own export/ folder.
    const own = (id: string) => join(dir, id, "export");
    expect(result.data.data).toEqual({
      dir, out: dir, format: "all",
      presentations: [
        { id: "one", title: "Demonstração", files: ["png/01-lousa.png", "png/02-lousa.png", "demonstracao.pdf"].map((file) => join(own("one"), file)), overflows: [] },
        { id: "two", title: "Demonstração", files: ["png/01-lousa.png", "demonstracao.pdf"].map((file) => join(own("two"), file)), overflows: [] },
      ],
    });
    expect(await Bun.file(join(dir, "export", "one", "demonstracao.pdf")).exists()).toBe(false);
    for (const [number, width] of [[1, 1920], [2, 1296]]) {
      const png = Bun.file(join(own("one"), "png", `0${number}-lousa.png`));
      const file = Buffer.from(await png.arrayBuffer());
      expect(file.toString("ascii", 12, 16)).toBe("IHDR");
      expect(file.readUInt32BE(16)).toBe(width!);
      expect(file.readUInt32BE(20)).toBe(1080);
    }
    const pdf = Buffer.from(await Bun.file(join(own("one"), "demonstracao.pdf")).arrayBuffer()).toString("latin1");
    expect(pdf.match(/\/MediaBox\s*\[0 0 [^\]]+\]/g)).toEqual(["/MediaBox [0 0 1440 810]", "/MediaBox [0 0 972 810]"]);
    // With --out, a root keeps one subfolder per project.
    const out = join(dir, "saida");
    const custom = await cli("export", dir, "--format", "pdf", "--out", out);
    expect(custom.code).toBe(0);
    expect(custom.data.data.out).toBe(out);
    expect(custom.data.data.presentations.map((p: { files: string[] }) => p.files)).toEqual([[join(out, "one", "demonstracao.pdf")], [join(out, "two", "demonstracao.pdf")]]);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}, 45_000);

test.skipIf(!hasBrowser)("an export ratio applies to PNG and PDF without rewriting fixed slides or the project", async () => {
  const dir = await mkdtemp(join(tmpdir(), "slidesfy-export-ratio-"));
  try {
    gravarProjetoJson(dir, { titulo: "Proporção", tema: "classic", proporcao: "16:9", slides: [
      { layout: "lousa" }, { layout: "lousa", proporcao: "16:9" },
    ] });
    const source = Bun.file(join(dir, "slidesfy.json"));
    const original = await source.text();
    const result = await cli("export", dir, "--ratio", "6:5");
    expect(result.code).toBe(ExitCode.SUCCESS);
    const png = Buffer.from(await Bun.file(join(dir, "export/png/01-lousa.png")).arrayBuffer());
    expect(png.readUInt32BE(16)).toBe(1296);
    expect(png.readUInt32BE(20)).toBe(1080);
    const pdf = Buffer.from(await Bun.file(join(dir, "export/proporcao.pdf")).arrayBuffer()).toString("latin1");
    expect(pdf.match(/\/MediaBox\s*\[0 0 [^\]]+\]/g)).toEqual(["/MediaBox [0 0 972 810]", "/MediaBox [0 0 1440 810]"]);

    expect(await source.text()).toBe(original);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}, 45_000);

test.skipIf(!hasBrowser)("the presenter ratio selector redraws the public window and toggles the camera space", async () => {
  const dir = await mkdtemp(join(tmpdir(), "slidesfy-live-ratio-"));
  gravarProjetoJson(dir, { titulo: "Proporção", tema: "default", slides: [{ layout: "capa", titulo: "Abertura" }] });
  const server = startServer({ dir, port: 0 });
  const browser = await chromium.launch();
  try {
    const panel = await browser.newPage({ reducedMotion: "reduce" });
    const audience = await browser.newPage({ reducedMotion: "reduce" });
    await Promise.all([panel.goto(new URL("painel", server.url).href), audience.goto(server.url)]);
    await panel.getByRole("status").filter({ hasText: "Janelas sincronizadas" }).waitFor();
    await audience.locator('.animado[data-proporcao="16:9"].com-camera').waitFor();
    const control = panel.getByRole("button", { name: "6:5", exact: true });
    await control.click();
    const frame = audience.locator('.animado[data-proporcao="6:5"]');
    await frame.waitFor();
    await panel.locator('.no-ar [data-proporcao="6:5"]').first().waitFor();
    expect(await frame.evaluate((element: HTMLElement) => [element.offsetWidth, element.offsetHeight, element.classList.contains("com-camera")])).toEqual([1296, 1080, false]);
    expect(await control.getAttribute("aria-pressed")).toBe("true");
  } finally {
    await browser.close();
    server.stop();
    await rm(dir, { recursive: true, force: true });
  }
}, 20_000);

test.skipIf(!hasBrowser)("doctor detects overflow only with fit and export reports it without failing", async () => {
  const dir = await mkdtemp(join(tmpdir(), "slidesfy-fit-"));
  try {
    const fits = { layout: "texto", titulo: "Aula", corpo: "Uma frase.", fala: "Abra." };
    gravarProjetoJson(dir, { titulo: "Aula", tema: "classic", slides: [fits] });
    expect((await cli("doctor", dir, "--fit")).code).toBe(ExitCode.SUCCESS);

    gravarProjetoJson(dir, { titulo: "Aula", tema: "classic", slides: [fits, { ...fits, corpo: "palavra ".repeat(1600) }] });
    expect((await cli("doctor", dir)).code).toBe(ExitCode.SUCCESS);
    const checked = await cli("doctor", dir, "--fit");
    const overflow = { slide: 2, page: 1, layout: "texto" };
    expect(checked.code).toBe(ExitCode.SLIDES);
    expect(checked.data.data.slides.presentations[0].issues).toEqual([expect.objectContaining({ ...overflow, level: "fail" })]);

    const exported = await cli("export", dir, "--format", "pdf");
    expect(exported.code).toBe(ExitCode.SUCCESS);
    expect(exported.data.data.presentations[0].overflows).toEqual([overflow]);
    expect(exported.stderr).toContain("Warning: slide 2, page 1 (texto) does not fit.");
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}, 45_000);

test.skipIf(!hasBrowser)("the print frame ignores a hidden child of the slide body", async () => {
  const dir = await mkdtemp(join(tmpdir(), "slidesfy-fit-hidden-"));
  const browser = await chromium.launch();
  try {
    const project = join(dir, "aula");
    await mkdir(join(project, "assets/images"), { recursive: true });
    gravarProjetoJson(project, { titulo: "Aula", slides: [{ layout: "imagem", titulo: "Imagem", imagem: "diagram.svg" }] });
    await Bun.write(join(project, "assets/images/diagram.svg"), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2 1"><rect width="2" height="1"/></svg>');
    const server = startServer({ dir, port: 0, renderOnly: true });
    try {
      const page = await browser.newPage({ reducedMotion: "reduce" });
      await page.goto(new URL("api/apresentacoes/aula/imprimir", server.url).href);
      const frame = page.locator("[data-theme-slide]");
      const image = frame.locator(".corpo > img");
      await image.evaluate(async (element: HTMLImageElement) => {
        await element.decode();
        element.hidden = true;
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
      });
      expect(await image.boundingBox()).toBeNull();
      expect(await frame.getAttribute("data-estouro")).toBeNull();
    } finally {
      server.stop();
    }
  } finally {
    await browser.close();
    await rm(dir, { recursive: true, force: true });
  }
}, 20_000);

test.skipIf(!hasBrowser)("export keeps a loaded SVG with no reported intrinsic width and hides a failed SVG", async () => {
  const dir = await mkdtemp(join(tmpdir(), "slidesfy-export-svg-"));
  const server = Bun.serve({
    hostname: "127.0.0.1",
    port: 0,
    fetch(request) {
      const { pathname } = new URL(request.url);
      if (pathname === "/diagram.svg") return new Response(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><rect width="20" height="20" fill="lime"/></svg>',
        { headers: { "Content-Type": "image/svg+xml" } },
      );
      if (pathname.endsWith("/imprimir")) return new Response(`<!doctype html>
        <style>.pagina-slide { width: 40px; height: 20px; background: white; display: flex; }
        img { background: red; } img[hidden] { display: none; }</style>
        <main class="exportacao"><div class="pagina-slide" data-layout="imagem">
          <img id="diagram" src="/diagram.svg?example=1" width="20" height="20">
          <img src="/missing.svg" width="20" height="20">
        </div></main>
        <script>Object.defineProperty(document.querySelector('#diagram'), 'naturalWidth', { value: 0 });</script>`,
        { headers: { "Content-Type": "text/html" } },
      );
      return new Response(null, { status: 404 });
    },
  });
  try {
    gravarProjetoJson(dir, { titulo: "Aula", slides: [{ layout: "lousa" }] });
    const exported = await exportSlides({ dir, format: "png", source: { url: server.url.href, id: basename(dir) } });
    const png = await Bun.file(exported.presentations[0]!.files[0]!).bytes();
    const browser = await chromium.launch();
    try {
      const page = await browser.newPage();
      const pixels = await page.evaluate(async (base64) => {
        const bitmap = await createImageBitmap(new Blob([Uint8Array.fromBase64(base64)], { type: "image/png" }));
        const context = new OffscreenCanvas(bitmap.width, bitmap.height).getContext("2d")!;
        context.drawImage(bitmap, 0, 0);
        return [10, 30].map((x) => [...context.getImageData(x, 10, 1, 1).data]);
      }, png.toBase64());
      expect(pixels).toEqual([[0, 255, 0, 255], [255, 255, 255, 255]]);
    } finally {
      await browser.close();
    }
  } finally {
    server.stop(true);
    await rm(dir, { recursive: true, force: true });
  }
}, 20_000);

test.skipIf(!hasBrowser)("doctor fit reports an invalid project and still renders its siblings", async () => {
  const dir = await mkdtemp(join(tmpdir(), "slidesfy-fit-library-"));
  try {
    await Bun.write(join(dir, "bad", "slidesfy.json"), "{");
    await mkdir(join(dir, "good"));
    gravarProjetoJson(join(dir, "good"), { titulo: "Aula", tema: "classic", slides: [
      { layout: "texto", titulo: "Aula", corpo: "palavra ".repeat(1600), fala: "Abra." },
    ] });
    const checked = await cli("doctor", dir, "--fit");
    expect(checked.code).toBe(ExitCode.SLIDES);
    const report = checked.data.data.slides;
    expect(report.collectionIssues[0].message).toContain("bad: slidesfy.json is not valid JSON");
    expect(report.presentations[0]).toMatchObject({ id: "good", issues: [expect.objectContaining({ slide: 1, page: 1, layout: "texto", level: "fail" })] });
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}, 20_000);

test.skipIf(!hasBrowser)("numbered lists render continuation markers and keep the original item numbering", async () => {
  const browser = await chromium.launch();
  const dir = await mkdtemp(join(tmpdir(), "slidesfy-page-numbers-"));
  const theme = temas.technical!;
  temas.technical = { ...theme, layouts: theme.layouts.map((layout) => layout.nome !== "passos" ? layout : {
    ...layout, campos: layout.campos.map((field) => field.nome === "itens" ? { ...field, porPagina: 2 } : field),
  }) };
  try {
    gravarProjetoJson(dir, { titulo: "Aula", tema: "technical", slides: [
      { layout: "passos", titulo: "Passos", itens: ["A", "B", "C"], fala: "Comece por A." },
    ] });
    const server = startServer({ dir, port: 0, renderOnly: true });
    try {
      const id = basename(dir);
      const page = await browser.newPage({ reducedMotion: "reduce" });
      await page.goto(new URL(`/api/apresentacoes/${encodeURIComponent(id)}/imprimir`, server.url).href);
      const continuation = page.locator('.sf-continua[data-pagina="2"]');
      expect(await continuation.getAttribute("data-segue")).toBe("nao");
      expect(await continuation.locator("li.atual").count()).toBe(1);
      expect(await page.locator(".pagina-slide").nth(1).locator(".itens .marca").allTextContents()).toEqual(["03"]);
      expect(await page.locator(".fala-exportada").allTextContents()).toEqual(["Comece por A.", "Continuação do slide 1"]);
      expect(await page.locator("[data-zoom]").count()).toBe(0);
    } finally {
      server.stop();
    }
    gravarProjetoJson(dir, { titulo: "Aula", tema: "technical", slides: [
      { layout: "passos", titulo: "Passos", itens: ["A", "B", "palavra ".repeat(1600)], fala: "Comece por A." },
    ] });
    const report = await diagnoseSlidesFit(dir);
    expect(report.presentations[0]!.issues).toEqual([expect.objectContaining({ slide: 1, page: 2, layout: "passos", level: "fail" })]);
  } finally {
    temas.technical = theme;
    await browser.close();
    await rm(dir, { recursive: true, force: true });
  }
}, 20_000);

test.skipIf(!hasBrowser)("the export API saves a project's files and serves them as attachments", async () => {
  const dir = await mkdtemp(join(tmpdir(), "slidesfy-download-"));
  const id = "aula com espaço";
  const project = join(dir, id);
  await Bun.write(join(project, "slidesfy.json"), JSON.stringify({ titulo: "Aula", slides: [{ layout: "lousa" }] }));
  const server = startServer({ dir, port: 0 });
  try {
    const request = (path: string, init?: RequestInit) => fetch(new URL(path, server.url), init);
    const endpoint = `/api/apresentacoes/${encodeURIComponent(id)}/exportar`;
    const post = (formato: string) => request(endpoint, {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ formato }),
    });
    expect((await post("jpeg")).status).toBe(400);
    const response = await post("pdf");
    expect(response.status).toBe(200);
    const data = await response.json() as { arquivos: { nome: string; url: string }[] };
    expect(data.arquivos).toEqual([{ nome: "aula.pdf", url: endpoint + "/arquivos/aula.pdf" }]);
    expect(await Bun.file(join(project, "export", "aula.pdf")).exists()).toBe(true);
    const download = await request(data.arquivos[0]!.url);
    expect(download.headers.get("content-disposition")).toBe('attachment; filename="aula.pdf"');
    expect(await download.text()).toStartWith("%PDF-");
    expect((await request(endpoint + "/arquivos/%2e%2e%2fslidesfy.json")).status).toBe(404);
  } finally {
    server.stop();
    await rm(dir, { recursive: true, force: true });
  }
}, 45_000);
