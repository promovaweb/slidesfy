/**
 * Theme route of the presenter panel (spec 0015): POST /api/apresentacoes/<id>/tema switches the
 * top-level `tema` of slidesfy.json within the theme family, keeps the other fields and the slides
 * with a theme of their own, tells the live windows, and refuses a theme outside the family or an
 * unknown one. The static render server neither writes nor offers the panel switch.
 */
import { afterAll, beforeAll, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { gravarProjetoJson } from "../src/slides/projeto.ts";
import { startServer, type RunningServer } from "../src/web/server.ts";

let dir = "";
let server: RunningServer;

beforeAll(async () => {
  dir = await mkdtemp(join(tmpdir(), "slidesfy-theme-selector-"));
  gravarProjetoJson(dir, {
    titulo: "Aula", tema: "default", proporcao: "16:9", duracao_minutos: 30,
    slides: [
      { layout: "capa", titulo: "Aula", fala: "Abertura." },
      { layout: "ideia", tema: "chalkboard", titulo: "Ideia", fala: "Ideia." },
    ],
  } as never);
  server = startServer({ dir, port: 0 });
});

afterAll(async () => {
  server?.stop();
  await rm(dir, { recursive: true, force: true });
});

const file = () => JSON.parse(readFileSync(join(dir, "slidesfy.json"), "utf8"));
const post = (body: unknown, type = "application/json") => fetch(`${server.url}api/apresentacoes/${encodeURIComponent(basename(dir))}/tema`, {
  method: "POST", headers: { "content-type": type }, body: JSON.stringify(body),
});

test("the server says it writes", async () => {
  expect(await (await fetch(`${server.url}api/servidor`)).json()).toEqual({ editavel: true });
});

test("a theme of the family is saved and the slide with its own theme keeps it", async () => {
  const answer = await post({ tema: "dark" });
  expect(answer.status).toBe(200);
  const update = await answer.json() as { tipo: string; apresentacao: { tema: string; slides: { tema: string }[] } };
  expect(update.tipo).toBe("tema");
  expect(update.apresentacao.tema).toBe("dark");
  expect(update.apresentacao.slides.map((s) => s.tema)).toEqual(["dark", "chalkboard"]);
  const saved = file();
  expect(saved).toMatchObject({ titulo: "Aula", tema: "dark", proporcao: "16:9", duracao_minutos: 30 });
  expect(saved.slides[1].tema).toBe("chalkboard");
  expect((await post({ tema: "escuro" })).status).toBe(200);
  expect(file().tema).toBe("dark");
  expect((await post({ tema: "default" })).status).toBe(200);
  expect(file().tema).toBe("default");
});

test("a theme outside the family, an unknown theme and a bad request are refused", async () => {
  const outside = await post({ tema: "editorial" });
  expect(outside.status).toBe(400);
  expect((await outside.json()).motivo).toBe("outside-family");
  const unknown = await post({ tema: "nada" });
  expect(unknown.status).toBe(400);
  expect((await unknown.json()).motivo).toBe("unknown-theme");
  expect((await post({})).status).toBe(400);
  expect((await post({ tema: "dark" }, "text/plain")).status).toBe(415);
  expect(file().tema).toBe("default");
});

test("the render server neither writes nor offers the switch", async () => {
  const render = startServer({ dir, port: 0, renderOnly: true });
  try {
    expect(await (await fetch(`${render.url}api/servidor`)).json()).toEqual({ editavel: false });
    const answer = await fetch(`${render.url}api/apresentacoes/x/tema`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ tema: "dark" }) });
    expect(answer.status).toBe(404);
    expect(file().tema).toBe("default");
  } finally {
    render.stop();
  }
});
