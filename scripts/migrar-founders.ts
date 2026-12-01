#!/usr/bin/env bun
/** Converte os `conteudo.md` do formato antigo (seções `## Slide`) para o formato de frontmatter por slide. Uso único. */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { bloco } from "./yaml.ts";

const pasta = process.argv[2]!;
const chaves: Record<string, string> = { "Título": "titulo", Apoio: "apoio", Fala: "fala", "Citação": "citacao", Fonte: "fonte", Cena: "cena", "Lição": "licao", "Número": "numero", Legenda: "legenda", Esquerda: "esquerda", Direita: "direita", Itens: "itens", "Início": "inicio", Link: "link", "Rótulo": "rotulo" };
const pastas = readdirSync(pasta).filter((n) => /^encontro-\d+$/.test(n)).sort();
pastas.forEach((nome, ordem) => {
  const arquivo = join(pasta, nome, "conteudo.md");
  const texto = readFileSync(arquivo, "utf8");
  if (texto.startsWith("---")) return;
  const cabeca = texto.match(/^# (.+?\d+) · (.+)$/m)!;
  const slides: Record<string, unknown>[] = [];
  let slide: Record<string, unknown> | null = null;
  let campo = "";
  for (const linha of texto.split("\n")) {
    let m: RegExpMatchArray | null;
    if ((m = linha.match(/^## Slide [\d.]+ · (.+)$/))) { slide = { layout: m[1]!.trim() }; slides.push(slide); }
    else if (slide && (m = linha.match(/^- \*\*(.+?):\*\*\s*(.*)$/))) { campo = chaves[m[1]!] ?? m[1]!; slide[campo] = m[2] === "" ? [] : campo === "inicio" ? Number(m[2]) : m[2]!; }
    else if (slide && (m = linha.match(/^ {2}- (.*)$/))) (slide[campo] as string[]).push(m[1]!);
  }
  const ultimo = slides[slides.length - 1]!;
  if (ordem === pastas.length - 1 && ultimo.layout === "proximo" && !ultimo.rotulo) ultimo.rotulo = "Fechamento";
  const blocos = slides.map((s) => {
    const { layout, fala, ...resto } = s;
    return bloco({ layout, ...(layout === "parte" ? { parte: resto.titulo } : {}), ...resto, fala });
  });
  writeFileSync(arquivo, [bloco({ apresentacao: cabeca[2]!.trim(), etiqueta: cabeca[1]!.trim() }), ...blocos].join("\n"));
  console.log(nome, slides.length, "slides");
});
