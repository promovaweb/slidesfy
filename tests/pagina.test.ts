/** Covers the pagina field, project page lookup, the embedding header check and the schema of spec 0014. */
import { afterAll, beforeAll, expect, test } from "bun:test";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { campoDePagina, checkPageEmbedding, embeddingFromHeaders, resolvePageFile } from "../src/slides/pagina.ts";
import { construirSchema } from "../src/slides/schema.ts";
import { universais } from "../src/slides/universais.ts";

test("the pagina field reads an address, a project file and an object", () => {
  expect(campoDePagina("https://example.com/noticia")).toEqual({ src: "https://example.com/noticia", zoom: 1, legenda: "" });
  expect(campoDePagina("  demo/index.html ")).toEqual({ src: "demo/index.html", zoom: 1, legenda: "" });
  expect(campoDePagina({ src: "demo/index.html", zoom: 0.8, legenda: "Demo" })).toEqual({ src: "demo/index.html", zoom: 0.8, legenda: "Demo" });
  expect(campoDePagina({ src: "a.html", zoom: "1.5" })?.zoom).toBe(1.5);
  expect(campoDePagina({ src: "a.html", zoom: 99 })?.zoom).toBe(4);
  expect(campoDePagina({ src: "a.html", zoom: -1 })?.zoom).toBe(1);
  for (const empty of ["", "   ", null, undefined, 3, [], { src: "" }, { zoom: 2 }]) expect(campoDePagina(empty)).toBeNull();
});

test("pagina and captura are universal layouts and enter the schema", () => {
  expect(universais.pagina?.campos.map((c) => c.nome)).toEqual(["pagina", "captura", "fonte"]);
  expect(universais.captura?.campos.map((c) => c.nome)).toEqual(["captura", "fonte"]);
  const schema = construirSchema() as any;
  const slide = schema.properties.slides.items;
  expect(slide.properties.layout.enum).toEqual(expect.arrayContaining(["pagina", "captura"]));
  const pagina = slide.allOf.find((rule: any) => rule.if.properties.layout.const === "pagina").then;
  expect(pagina.required).toEqual(["pagina"]);
  expect(pagina.properties.pagina.oneOf[1].properties.zoom.type).toBe("number");
  expect(pagina.properties.captura.oneOf).toHaveLength(2);
  const captura = slide.allOf.find((rule: any) => rule.if.properties.layout.const === "captura").then;
  expect(captura.required).toEqual(["captura"]);
});

test("project pages are found in the project and in assets/pages, never outside", async () => {
  const dir = await mkdtemp(join(tmpdir(), "slidesfy-pagina-"));
  try {
    await mkdir(join(dir, "demo"), { recursive: true });
    await mkdir(join(dir, "assets", "pages", "noticia"), { recursive: true });
    await Bun.write(join(dir, "demo", "index.html"), "<p>demo</p>");
    await Bun.write(join(dir, "assets", "pages", "noticia", "index.html"), "<p>noticia</p>");
    await Bun.write(join(dir, "assets", "pages", "noticia", "estilo.css"), "p{}");
    expect(resolvePageFile(dir, dir, "demo/index.html")).toBe(join(dir, "demo", "index.html"));
    expect(resolvePageFile(dir, dir, "noticia/index.html")).toBe(join(dir, "assets", "pages", "noticia", "index.html"));
    expect(resolvePageFile(dir, dir, "noticia/estilo.css")).toBe(join(dir, "assets", "pages", "noticia", "estilo.css"));
    expect(resolvePageFile(dir, dir, "../etc/passwd")).toBeNull();
    expect(resolvePageFile(dir, dir, "demo")).toBeNull();
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("headers decide whether a page embeds", () => {
  const url = "https://news.example/a";
  expect(embeddingFromHeaders({}, url).status).toBe("embeddable");
  expect(embeddingFromHeaders({ "X-Frame-Options": "DENY" }, url)).toEqual({ status: "blocked", reason: "X-Frame-Options DENY" });
  expect(embeddingFromHeaders({ "x-frame-options": "sameorigin" }, url).status).toBe("blocked");
  expect(embeddingFromHeaders({ "content-security-policy": "default-src 'self'; frame-ancestors 'none'" }, url).status).toBe("blocked");
  expect(embeddingFromHeaders({ "content-security-policy": "frame-ancestors 'self' https://partner.example" }, url, "http://localhost:4321").status).toBe("blocked");
  expect(embeddingFromHeaders({ "content-security-policy": "frame-ancestors *" }, url).status).toBe("embeddable");
  expect(embeddingFromHeaders({ "content-security-policy": "frame-ancestors http://localhost:*" }, url, "http://localhost:4321").status).toBe("embeddable");
  // frame-ancestors wins over X-Frame-Options, as in browsers.
  expect(embeddingFromHeaders({ "content-security-policy": "frame-ancestors https:", "x-frame-options": "DENY" }, url).status).toBe("embeddable");
  expect(embeddingFromHeaders(new Headers({ "X-Frame-Options": "DENY" }), url).status).toBe("blocked");
});

let server: ReturnType<typeof Bun.serve>;
beforeAll(() => {
  server = Bun.serve({
    port: 0,
    hostname: "127.0.0.1",
    async fetch(request) {
      const path = new URL(request.url).pathname;
      if (path === "/deny") return new Response("<p>deny</p>", { headers: { "content-type": "text/html", "X-Frame-Options": "DENY" } });
      if (path === "/csp") return new Response("<p>csp</p>", { headers: { "content-security-policy": "frame-ancestors 'none'" } });
      if (path === "/erro") return new Response("erro", { status: 503 });
      if (path === "/lento") { await Bun.sleep(2000); return new Response("lento"); }
      if (path === "/volta") return Response.redirect("/deny", 302);
      return new Response("<p>livre</p>", { headers: { "content-type": "text/html" } });
    },
  });
});
afterAll(() => server.stop(true));

test("a local server that sends X-Frame-Options DENY is reported as blocked", async () => {
  const base = `http://127.0.0.1:${server.port}`;
  expect(await checkPageEmbedding(`${base}/deny`)).toEqual({ url: `${base}/deny`, status: "blocked", reason: "X-Frame-Options DENY", httpStatus: 200 });
  expect((await checkPageEmbedding(`${base}/csp`)).status).toBe("blocked");
  expect((await checkPageEmbedding(`${base}/volta`)).status).toBe("blocked");
  expect(await checkPageEmbedding(`${base}/livre`)).toEqual({ url: `${base}/livre`, status: "embeddable", reason: "", httpStatus: 200 });
});

test("errors, deadlines and missing network become unreachable without throwing", async () => {
  const base = `http://127.0.0.1:${server.port}`;
  expect(await checkPageEmbedding(`${base}/erro`)).toEqual({ url: `${base}/erro`, status: "unreachable", reason: "HTTP 503", httpStatus: 503 });
  expect(await checkPageEmbedding(`${base}/lento`, { timeoutMs: 200 })).toEqual({ url: `${base}/lento`, status: "unreachable", reason: "No answer in 200 ms" });
  expect((await checkPageEmbedding("http://127.0.0.1:1/")).status).toBe("unreachable");
  expect((await checkPageEmbedding("demo/index.html")).status).toBe("unreachable");
  const offline = (() => Promise.reject(new TypeError("fetch failed"))) as unknown as typeof fetch;
  expect(await checkPageEmbedding("https://example.com", { fetch: offline })).toEqual({ url: "https://example.com", status: "unreachable", reason: "Network error" });
});
