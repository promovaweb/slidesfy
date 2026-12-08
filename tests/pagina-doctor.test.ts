/** Covers the doctor findings of the layout pagina: missing project page, a site that forbids embedding and no answer. */
import { afterAll, beforeAll, expect, test } from "bun:test";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { diagnoseSlides, diagnoseSlidesOnline } from "../src/slides/doctor.ts";
import { gravarProjetoJson } from "../src/slides/projeto.ts";

let dir = "";
let server: ReturnType<typeof Bun.serve>;

beforeAll(async () => {
  server = Bun.serve({
    port: 0,
    hostname: "127.0.0.1",
    async fetch(request) {
      const path = new URL(request.url).pathname;
      if (path === "/deny") return new Response("<p>deny</p>", { headers: { "X-Frame-Options": "DENY" } });
      if (path === "/lento") { await Bun.sleep(2000); return new Response("lento"); }
      return new Response("<p>livre</p>");
    },
  });
  dir = await mkdtemp(join(tmpdir(), "slidesfy-pagina-doctor-"));
  await mkdir(join(dir, "assets", "pages", "demo"), { recursive: true });
  await Bun.write(join(dir, "assets", "pages", "demo", "index.html"), "<p>demo</p>");
  const base = `http://127.0.0.1:${server.port}`;
  gravarProjetoJson(dir, {
    titulo: "Páginas",
    slides: [
      { layout: "pagina", pagina: "demo/index.html", fala: "Local" },
      { layout: "pagina", pagina: "sumiu/index.html", fala: "Ausente" },
      { layout: "pagina", pagina: `${base}/deny`, captura: "assets/pages/demo/index.html", fala: "Bloqueada" },
      { layout: "pagina", pagina: { src: `${base}/lento`, zoom: 0.8 }, fala: "Lenta" },
      { layout: "pagina", pagina: `${base}/livre`, fala: "Livre" },
      { layout: "captura", captura: "nao-existe.png", fonte: "https://example.com", fala: "Captura" },
    ],
  } as never);
});

afterAll(async () => {
  server.stop(true);
  await rm(dir, { recursive: true, force: true });
});

test("a missing project page fails in the static diagnosis, without network", () => {
  const report = diagnoseSlides(dir);
  const issues = report.presentations[0]!.issues;
  expect(issues.filter((i) => i.code === "page-not-found")).toEqual([
    { level: "fail", slide: 2, theme: "default", layout: "pagina", code: "page-not-found", message: "Page not found: sumiu/index.html (looked in the project and in assets/pages)" },
  ]);
  expect(issues.some((i) => i.code?.startsWith("page-") && i.code !== "page-not-found")).toBe(false);
  expect(issues.some((i) => i.message.startsWith("Media not found: nao-existe.png"))).toBe(true);
  expect(issues.some((i) => i.message.includes("is not part of layout"))).toBe(false);
});

test("doctor warns about a local server that sends X-Frame-Options DENY and about a page with no answer", async () => {
  const report = await diagnoseSlidesOnline(dir, undefined, { timeoutMs: 300 });
  const pages = report.presentations[0]!.issues.filter((i) => i.code === "page-blocks-embedding" || i.code === "page-unreachable");
  expect(pages.map(({ slide, level, code }) => ({ slide, level, code }))).toEqual([
    { slide: 3, level: "warn", code: "page-blocks-embedding" },
    { slide: 4, level: "warn", code: "page-unreachable" },
  ]);
  expect(pages[0]!.message).toContain("X-Frame-Options DENY");
  expect(pages[1]!.message).toContain("No answer in 300 ms");
  expect(report.summary.warn).toBe(diagnoseSlides(dir).summary.warn + 2);
});

test("without network the diagnosis completes with page-unreachable warnings", async () => {
  const offline = (() => Promise.reject(new TypeError("fetch failed"))) as unknown as typeof fetch;
  const report = await diagnoseSlidesOnline(dir, undefined, { fetch: offline });
  const codes = report.presentations[0]!.issues.map((i) => i.code).filter(Boolean);
  expect(codes.filter((c) => c === "page-unreachable")).toHaveLength(3);
  expect(report.presentations[0]!.status).toBe("fail");
});
