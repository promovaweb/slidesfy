/** Verifies the slidesfy.json project: reading, media values, universal layouts, the whiteboard API, libraries and the schema. */
import { afterEach, beforeEach, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { carregarApresentacao, carregarColecao, listarPastas } from "../src/slides/content.ts";
import { diagnoseSlides } from "../src/slides/doctor.ts";
import { startServer } from "../src/web/server.ts";
import { campoDeMidia } from "../src/slides/midia.ts";
import { gravarProjetoJson, lerProjetoJson } from "../src/slides/projeto.ts";
import { construirSchema } from "../src/slides/schema.ts";
import { idDoTweet, idDoYoutube } from "../src/slides/universais.ts";

let dir: string;
beforeEach(() => { dir = mkdtempSync(join(tmpdir(), "projeto-")); });
afterEach(() => rmSync(dir, { recursive: true, force: true }));

test("a JSON project is one presentation with settings, slides, body and saved drawings", () => {
  gravarProjetoJson(dir, {
    titulo: "Palestra", etiqueta: "Encontro 01", tema: "editorial", duracao_minutos: 30, camera: "esquerda",
    slides: [
      { layout: "capa", titulo: "Palestra", fala: "Abra." },
      { layout: "texto", parte: "Ideia", titulo: "Corpo", corpo: "Texto **forte**.", fala: "b", anotacoes: [{ id: "a", pontos: [1, 2, 3, 4] }] },
      { layout: "video", video: "https://youtu.be/dQw4w9WgXcQ", fala: "c" },
      { layout: "tweet", tweet: "https://x.com/jack/status/20", fala: "d" },
      { layout: "lousa", fala: "e" },
    ],
  });
  expect(listarPastas(dir)).toHaveLength(1);
  const a = carregarApresentacao(dir, listarPastas(dir)[0]!.id)!;
  expect(a.titulo).toBe("Palestra");
  expect(a.etiqueta).toBe("Encontro 01");
  expect(a.camera).toBe("esquerda");
  expect(a.slides.map((s) => s.tema)).toEqual(["editorial", "editorial", "editorial", "editorial", "editorial"]);
  expect(a.slides[1]!.corpo).toBe("Texto **forte**.");
  expect(a.slides[1]!.campos).not.toHaveProperty("anotacoes");
  expect(a.slides[1]!.anotacoes).toHaveLength(1);
  expect(a.slides.flatMap((s) => s.avisos)).toEqual([]);
  expect(carregarColecao(dir).duracaoMinutos).toBe(30);
  expect(diagnoseSlides(dir).summary.fail).toBe(0);
});

test("universal layouts check their own required fields and invalid JSON is a doctor failure", () => {
  gravarProjetoJson(dir, { slides: [{ layout: "video", fala: "a" }, { layout: "audio", audio: "x.mp3", fala: "b" }] });
  const avisos = carregarApresentacao(dir, listarPastas(dir)[0]!.id)!.slides.map((s) => s.avisos);
  expect(avisos[0]).toContain("Falta o campo video");
  expect(avisos[1]).toContain("Falta o campo titulo");
  writeFileSync(join(dir, "slidesfy.json"), "{ \"slides\": [ ");
  expect(diagnoseSlides(dir).collectionIssues[0]!.message).toContain("slidesfy.json is not valid JSON");
});

test("media values take a file, a URL or an object with meta information", () => {
  expect(campoDeMidia("a.png")).toEqual({ src: "a.png", alt: "", legenda: "", credito: "" });
  expect(campoDeMidia({ src: "https://x.y/v.mp4", credito: "Fulano" })?.credito).toBe("Fulano");
  expect(campoDeMidia({ alt: "sem src" })).toBeNull();
  expect(idDoYoutube("https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=3")).toBe("dQw4w9WgXcQ");
  expect(idDoYoutube("https://youtube.com/shorts/abcdefghijk")).toBe("abcdefghijk");
  expect(idDoTweet("https://twitter.com/jack/status/20")).toBe("20");
});

test("the panel API inserts and removes whiteboards in slidesfy.json, keeping the drawings of the other slides", async () => {
  gravarProjetoJson(dir, { titulo: "Aula", slides: [
    { layout: "capa", titulo: "Aula", fala: "a" },
    { layout: "ideia", titulo: "Ideia", fala: "b", anotacoes: [{ id: "x", pontos: [1, 1, 2, 2] }] },
  ] });
  const servidor = startServer({ dir, port: 0 });
  try {
    const id = listarPastas(dir)[0]!.id;
    const novo = await fetch(`${servidor.url}api/apresentacoes/${id}/lousas`, { method: "POST", body: JSON.stringify({ depois: 0 }) }).then((r) => r.json());
    expect(novo).toEqual({ indice: 1 });
    let projeto = lerProjetoJson(dir)!;
    expect(projeto.slides.map((s) => s.layout)).toEqual(["capa", "lousa", "ideia"]);
    expect(projeto.slides[2]!.anotacoes).toHaveLength(1);
    expect((await fetch(`${servidor.url}api/apresentacoes/${id}/lousas/0`, { method: "DELETE" })).status).toBe(400);
    expect((await fetch(`${servidor.url}api/apresentacoes/${id}/lousas/1`, { method: "DELETE" })).status).toBe(200);
    projeto = lerProjetoJson(dir)!;
    expect(projeto.slides.map((s) => s.layout)).toEqual(["capa", "ideia"]);
    expect(projeto.slides[1]!.anotacoes).toHaveLength(1);
  } finally {
    servidor.stop();
  }
});

test("a folder whose subfolders are projects opens as a library", () => {
  for (const sub of ["encontro-01", "encontro-02"]) {
    mkdirSync(join(dir, sub));
    gravarProjetoJson(join(dir, sub), { titulo: sub, slides: [{ layout: "capa", titulo: sub, fala: "a" }] });
  }
  mkdirSync(join(dir, "assets"));
  expect(listarPastas(dir).map((p) => p.id)).toEqual(["encontro-01", "encontro-02"]);
  expect(carregarColecao(dir).apresentacoes.map((a) => a.titulo)).toEqual(["encontro-01", "encontro-02"]);
  expect(diagnoseSlides(dir).summary).toMatchObject({ presentations: 2, fail: 0 });
});

test("the schema lists every layout, the universal ones and the media forms", () => {
  const schema = construirSchema() as { properties: { slides: { items: { properties: { layout: { enum: string[] } }; allOf: unknown[] } } } };
  const layouts = schema.properties.slides.items.properties.layout.enum;
  expect(layouts).toEqual(expect.arrayContaining(["capa", "codigo", "lousa", "video", "tweet", "audio"]));
  expect(schema.properties.slides.items.allOf.length).toBe(layouts.length);
  const gerado = JSON.parse(readFileSync(join(import.meta.dir, "..", "schema", "slidesfy.schema.json"), "utf8"));
  expect(gerado).toEqual(construirSchema());
});
