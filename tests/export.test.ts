/** Covers the CLI envelope, mixed-size rendering and the presenter's export API. */
import { expect, test } from "bun:test";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { chromium } from "playwright";
import { ExitCode } from "../src/app/exit-codes.ts";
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
    const classic = { layout: "lousa", tema: "classic", titulo: "Slide em 4:3" };
    for (const [name, slides] of [["one", [wide, classic]], ["two", [classic]]] as const) {
      await mkdir(join(dir, name));
      await Bun.write(join(dir, name, "slidesfy.json"), JSON.stringify({ titulo: "Demonstração", slides }));
    }
    const result = await cli("export", dir, "--notes");
    expect(result.code).toBe(0);
    expect(result.stderr).toContain("[one] PNG 2/2");
    const out = join(dir, "export");
    expect(result.data.data).toEqual({
      dir, out, format: "all",
      presentations: [
        { id: "one", title: "Demonstração", files: ["png/01-lousa.png", "png/02-lousa.png", "demonstracao.pdf"].map((file) => join(out, "one", file)) },
        { id: "two", title: "Demonstração", files: ["png/01-lousa.png", "demonstracao.pdf"].map((file) => join(out, "two", file)) },
      ],
    });
    for (const [number, width] of [[1, 1920], [2, 1440]]) {
      const png = Bun.file(join(out, "one", "png", `0${number}-lousa.png`));
      const file = Buffer.from(await png.arrayBuffer());
      expect(file.toString("ascii", 12, 16)).toBe("IHDR");
      expect(file.readUInt32BE(16)).toBe(width!);
      expect(file.readUInt32BE(20)).toBe(1080);
    }
    const pdf = Buffer.from(await Bun.file(join(out, "one", "demonstracao.pdf")).arrayBuffer()).toString("latin1");
    expect(pdf.match(/\/MediaBox\s*\[0 0 [^\]]+\]/g)).toEqual(["/MediaBox [0 0 1440 810]", "/MediaBox [0 0 1080 810]"]);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}, 45_000);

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
