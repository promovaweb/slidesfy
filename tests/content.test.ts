import { expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { carregarApresentacao, carregarColecao, montarApresentacao, separarBlocos } from "../src/slides/content.ts";
import { avancar, proximaParte, voltar } from "../src/web/app/navegacao.ts";
import { temas } from "../src/slides/themes/definicoes.ts";

const texto = `---
apresentacao: "Título da aula"
etiqueta: "Aula 03"
tema: "editorial"
---

---
layout: capa
titulo: Abertura
fala: Receba a turma.
---

---
layout: abertura
parte: Primeira parte
titulo: Primeira parte
---

---
layout: lista
titulo: Lista
itens:
  - Um
  - Dois
---

---
tema: poster
layout: frase
parte: Segunda parte
frase: Uma frase
---

---
layout: texto
titulo: Texto livre
---

Um parágrafo com **negrito**.

---
layout: nao-existe
---
`;

test("separa os blocos de frontmatter e o corpo de cada slide", () => {
  const blocos = separarBlocos(texto);
  expect(blocos).toHaveLength(7);
  expect(blocos[3]!.campos["itens"]).toEqual(["Um", "Dois"]);
  expect(blocos[5]!.corpo).toBe("Um parágrafo com **negrito**.");
});

test("resolve o tema de cada slide, as partes, os passos e os avisos", () => {
  const a = montarApresentacao("aula-03", texto, { tema: "default" });
  expect(a.titulo).toBe("Título da aula");
  expect(a.etiqueta).toBe("Aula 03");
  expect(a.slides.map((s) => s.tema)).toEqual(["editorial", "editorial", "editorial", "poster", "editorial", "editorial"]);
  expect(a.partes).toEqual(["Primeira parte", "Segunda parte"]);
  expect(a.slides.map((s) => s.parte)).toEqual([-1, 0, 0, 1, 1, 1]);
  expect(a.slides[0]!.fala).toBe("Receba a turma.");
  expect(a.slides[2]!.passos).toBe(2);
  expect(a.slides[2]!.avisos).toEqual([]);
  expect(a.slides[5]!.avisos[0]).toContain("não tem o layout");
});

test("avisa quando falta um campo obrigatório e usa o tema da coleção sem outro tema", () => {
  const a = montarApresentacao("x", "---\nlayout: historia\ntitulo: Só o título\n---\n", { tema: "dark", rotulos: { historia: "Caso" } });
  expect(a.slides[0]!.tema).toBe("dark");
  expect(a.slides[0]!.rotulo).toBe("Caso");
  expect(a.slides[0]!.avisos).toEqual(["Falta o campo cena", "Falta o campo licao"]);
});

test("avança item por item, volta e pula para a parte seguinte", () => {
  const a = montarApresentacao("aula-03", texto, {});
  expect(avancar(a, { i: 2, p: 0 })).toEqual({ i: 2, p: 1 });
  expect(avancar(a, { i: 2, p: 2 })).toEqual({ i: 3, p: 0 });
  expect(voltar(a, { i: 3, p: 0 })).toEqual({ i: 2, p: 2 });
  expect(proximaParte(a, { i: 1, p: 0 })).toEqual({ i: 3, p: 0 });
});

test("todo exemplo de layout cumpre a estrutura do próprio tema", () => {
  const pasta = resolve(import.meta.dir, "../themes");
  const colecao = carregarColecao(pasta);
  expect(colecao.apresentacoes).toHaveLength(Object.keys(temas).length);
  for (const resumo of colecao.apresentacoes) {
    const a = carregarApresentacao(pasta, resumo.id)!;
    expect(a.slides).toHaveLength(temas[resumo.id]!.layouts.length);
    expect(a.slides.flatMap((s) => s.avisos)).toEqual([]);
  }
});

const founders = resolve(import.meta.dir, "../../formacoes/founders/slides");

// Runs only inside the Promovaweb Hub, where the Founders slides live next to this repository.
test.skipIf(!existsSync(founders))("carrega cada encontro do Founders, um projeto por encontro, sem avisos de estrutura", () => {
  for (let n = 1; n <= 16; n++) {
    const colecao = carregarColecao(resolve(founders, `encontro-${String(n).padStart(2, "0")}`));
    expect(colecao.apresentacoes).toHaveLength(1);
    expect(colecao.apresentacoes[0]!.avisos).toBe(0);
  }
  const aula1 = carregarApresentacao(resolve(founders, "encontro-01"), "encontro-01")!;
  // Whiteboards created during a class do not count: they come and go with the encontro.
  expect(aula1.slides.filter((s) => s.layout !== "lousa")).toHaveLength(22);
  expect(aula1.partes).toHaveLength(5);
  expect(carregarApresentacao(resolve(founders, "encontro-16"), "encontro-16")!.slides.at(-1)!.rotulo).toBe("Fechamento");
});
