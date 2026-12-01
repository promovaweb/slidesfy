#!/usr/bin/env bun
/**
 * Gera, a partir das definições de tema, a skill de cada tema em `skills/slidesfy-theme-<id>/`
 * e a apresentação de exemplo de cada tema em `exemplos/<id>/`.
 * Uso: `bun scripts/gerar.ts`, na pasta do Slidesfy.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { temas } from "../src/slides/themes/definicoes.ts";
import { camposGerais, type CampoDef, type TemaDef } from "../src/slides/themes/tipos.ts";
import { bloco } from "../src/slides/yaml.ts";

const raiz = resolve(import.meta.dir, "..");
const formas: Record<string, string> = {
  texto: "texto de uma linha",
  numero: "número",
  lista: "lista de textos",
  objetos: "lista de objetos",
  markdown: "Markdown",
  codigo: "texto em bloco literal, com a barra vertical",
  imagem: "nome do arquivo de imagem ou vídeo (pasta da apresentação, assets/images ou assets/videos)",
};
const linhaDeCampo = (c: CampoDef) => `| \`${c.nome}\` | ${formas[c.tipo]}${c.chaves ? ` com as chaves ${c.chaves.map((k) => `\`${k}\``).join(" e ")}` : ""} | ${c.obrigatorio ? "sim" : "não"} | ${c.descricao}${c.passos ? " Os itens entram um por vez a cada avanço." : ""} |`;

function skill(tema: TemaDef): string {
  const nomes = tema.layouts.map((l) => l.nome).join(", ");
  const layouts = tema.layouts
    .map((l) => {
      const exemplo = bloco({ layout: l.nome, ...l.exemplo, fala: "O que o apresentador faz neste slide." }, l.exemploDeCorpo);
      return `### \`${l.nome}\`

${l.descricao} Use para: ${l.quandoUsar.charAt(0).toLowerCase()}${l.quandoUsar.slice(1)}${l.rotulo ? ` Etiqueta padrão: ${l.rotulo}.` : ""}${l.corpo ? " O texto em Markdown abaixo do frontmatter vira o conteúdo do slide." : ""}

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
${l.campos.map(linhaDeCampo).join("\n")}

\`\`\`markdown
${exemplo.trim()}
\`\`\``;
    })
    .join("\n\n");

  return `---
name: slidesfy-theme-${tema.id}
description: Escreve e converte slides no tema ${tema.nome} do Slidesfy, o framework de slides da Promovaweb. ${tema.descricao} Use quando o slidesfy.toml da pasta ou o frontmatter de um slide trouxer tema ${tema.id}, quando a pessoa pedir slides no tema ${tema.nome}, ou quando pedir para converter um Markdown para a estrutura deste tema. Proporção ${tema.proporcao}. Layouts ${nomes}.
---

# Slidesfy: tema ${tema.nome}

Esta skill traz a estrutura de Markdown do tema \`${tema.id}\`. Cada tema do Slidesfy tem os seus layouts e os seus campos. Um slide escrito para outro tema precisa ser convertido para os layouts daqui.

Este arquivo é gerado por \`slidesfy/scripts/gerar.ts\` a partir de \`slidesfy/src/temas/\`. Para mudar a estrutura, altere a definição do tema e gere de novo.

## O tema

| Item | Valor |
| --- | --- |
| Identificador | \`${tema.id}\` |
| Proporção | ${tema.proporcao}, desenhado em ${tema.largura} × ${tema.altura} |
| Layouts | ${tema.layouts.length} |

${tema.aparencia}

## Quando usar

${tema.quandoUsar.map((q) => `- ${q}`).join("\n")}

## Estrutura do arquivo

Cada apresentação é uma pasta com um ou mais arquivos Markdown, lidos em ordem alfabética. O arquivo é uma sequência de blocos de frontmatter YAML entre linhas \`---\`. O primeiro bloco é o cabeçalho da apresentação. Cada bloco seguinte é um slide.

\`\`\`markdown
---
apresentacao: "Título da apresentação"
etiqueta: "Aula 01"
tema: "${tema.id}"
---

${bloco({ layout: tema.layouts[0]!.nome, ...tema.layouts[0]!.exemplo, fala: "O que o apresentador faz neste slide." }).trim()}
\`\`\`

O tema de um slide vem do campo \`tema\` do próprio slide. Sem ele, vale o \`tema\` do cabeçalho da apresentação e, por último, o \`tema\` do \`slidesfy.toml\` da pasta. Uma apresentação pode misturar temas: escreva cada slide na estrutura do tema dele e carregue a skill daquele tema.

Dentro do texto de um slide, não use uma linha só com \`---\`, porque ela abre outro bloco.

## Campos gerais

Valem em todo slide, de qualquer tema.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
${camposGerais.map(linhaDeCampo).join("\n")}

## Layouts

| Layout | Use para |
| --- | --- |
${tema.layouts.map((l) => `| \`${l.nome}\` | ${l.quandoUsar} |`).join("\n")}

${layouts}

## Roteiro neste tema

${tema.roteiro.map((r) => `- ${r}`).join("\n")}

## Converter um Markdown para este tema

1. Leia o arquivo de origem inteiro e separe as ideias, uma por slide.
2. Para cada ideia, escolha o layout pela tabela "Layouts". Quando a ideia não couber em um layout, divida em dois slides.
3. Escreva o bloco do slide com \`layout\` e os campos da tabela do layout. Use só os nomes de campo desta skill, em minúsculas e sem acento.
4. Copie o texto da origem sem inventar caso, número, depoimento ou citação. O que a origem não traz fica de fora.
5. Escreva o campo \`fala\` de cada slide com o que o apresentador conta além da tela.
6. Marque o começo de cada parte com o campo geral \`parte\`.
7. Slide vindo de outro tema: troque o \`layout\` pelo equivalente daqui e renomeie os campos. Campo sem equivalente vai para a \`fala\`.

## Cuidados

${tema.cuidados.map((c) => `- ${c}`).join("\n")}
- Texto longo é reduzido automaticamente para caber no slide. Prefira dividir o slide a depender da redução.

## Conferência

1. Rode \`slidesfy doctor <pasta>\`. Ele confere cada slide contra os layouts e campos deste tema e sai com o exit code 10 quando algum slide falha. A tool MCP \`slides_doctor\` dá o mesmo diagnóstico.
2. Suba \`slidesfy serve <pasta>\` e abra \`/<apresentacao>/imprimir\` para ver todos os slides sem animação.
3. Abra o painel da apresentação e passe pelos slides lendo a \`fala\`. O contorno tracejado mostra a área da câmera.
4. A vitrine deste tema fica em \`themes/${tema.id}/\`, com a apresentação de exemplo e os prints reais de cada layout em \`preview/\`.
`;
}

function exemplo(tema: TemaDef): string {
  const cabecalho = bloco({ apresentacao: `Tema ${tema.nome}`, etiqueta: "Exemplo", tema: tema.id });
  const slides = tema.layouts.map((l, i) => bloco({ layout: l.nome, ...(i === 1 && !("parte" in l.exemplo) ? { parte: "Layouts" } : {}), ...l.exemplo, fala: `Layout ${l.nome}. ${l.quandoUsar}` }, l.exemploDeCorpo));
  return [cabecalho, ...slides].join("\n");
}

/** Imagem usada nos layouts de imagem das apresentações de exemplo. */
const imagemDeExemplo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000"><rect width="1600" height="1000" fill="#003E51"/><circle cx="1280" cy="180" r="420" fill="#01E3C4"/><circle cx="380" cy="900" r="300" fill="none" stroke="#01E3C4" stroke-width="6"/><rect x="160" y="300" width="760" height="400" rx="32" fill="#F2F8F9"/><rect x="220" y="370" width="420" height="36" rx="18" fill="#003E51"/><rect x="220" y="450" width="620" height="24" rx="12" fill="#B9EEE8"/><rect x="220" y="500" width="540" height="24" rx="12" fill="#B9EEE8"/><rect x="220" y="590" width="220" height="56" rx="28" fill="#01E3C4"/></svg>`;

/** Nome do arquivo de print de um layout, igual ao que scripts/previews.ts grava. */
const print = (i: number, layout: string) => `preview/${String(i + 1).padStart(2, "0")}-${layout}.png`;
const tick = "`";
const codigo = (texto: string) => tick + texto + tick;

/** README da pasta de um tema na vitrine: aparência, uso e cada layout com o print e os campos. */
function leiaMe(tema: TemaDef): string {
  const layouts = tema.layouts.map((l, i) => [
    `### ${codigo(l.nome)}`,
    "",
    `![Layout ${l.nome} do tema ${tema.nome}](${print(i, l.nome)})`,
    "",
    `${l.descricao} Use para: ${l.quandoUsar.charAt(0).toLowerCase()}${l.quandoUsar.slice(1)}`,
    "",
    "| Campo | Forma | Obrigatório |",
    "| --- | --- | --- |",
    ...l.campos.map((c) => `| ${codigo(c.nome)} | ${formas[c.tipo]} | ${c.obrigatorio ? "sim" : "não"} |`),
  ].join("\n")).join("\n\n");
  return [
    `# Tema ${tema.nome}`,
    "",
    `${tema.descricao} Proporção ${tema.proporcao}, desenhado em ${tema.largura} × ${tema.altura}.`,
    "",
    `![Capa do tema ${tema.nome}](${print(0, tema.layouts[0]!.nome)})`,
    "",
    tema.aparencia,
    "",
    "## Quando usar",
    "",
    ...tema.quandoUsar.map((q) => `- ${q}`),
    "",
    "## Como usar",
    "",
    `No ${codigo("slidesfy.toml")} da pasta, ${codigo(`tema = "${tema.id}"`)}. Em um slide, ${codigo(`tema: ${tema.id}`)} no frontmatter. A apresentação de exemplo deste tema está em [slides.md](slides.md), com um slide de cada layout, e a skill ${codigo(`slidesfy-theme-${tema.id}`)} traz a estrutura completa para um agente escrever os slides.`,
    "",
    "## Layouts",
    "",
    layouts,
    "",
    "## Cuidados",
    "",
    ...tema.cuidados.map((c) => `- ${c}`),
    "",
  ].join("\n");
}

/** README da vitrine: um bloco por tema, com a capa, a proporção e o link para a pasta. */
function vitrine(): string {
  const blocos = Object.values(temas).map((tema) => [
    `## [${tema.nome}](${tema.id}/)`,
    "",
    `[![Capa do tema ${tema.nome}](${tema.id}/${print(0, tema.layouts[0]!.nome)})](${tema.id}/)`,
    "",
    `${tema.descricao} Proporção ${tema.proporcao}, ${tema.layouts.length} layouts: ${tema.layouts.map((l) => codigo(l.nome)).join(", ")}.`,
  ].join("\n")).join("\n\n");
  return [
    "# Temas do Slidesfy",
    "",
    `Esta pasta é a vitrine dos temas. Cada tema tem uma pasta com uma apresentação de exemplo, um slide por layout, e os prints reais de cada layout em ${codigo("preview/")}. A pasta também é uma coleção do Slidesfy: ${codigo("slidesfy serve themes")} abre todos os exemplos no navegador.`,
    "",
    `Os exemplos e este arquivo são gerados por ${codigo("bun run themes:generate")}, a partir das definições em ${codigo("src/slides/themes/")}. Os prints saem de ${codigo("bun run themes:previews")}.`,
    "",
    blocos,
    "",
  ].join("\n");
}

for (const tema of Object.values(temas)) {
  const pastaDaSkill = join(raiz, "skills", `slidesfy-theme-${tema.id}`);
  mkdirSync(pastaDaSkill, { recursive: true });
  writeFileSync(join(pastaDaSkill, "SKILL.md"), skill(tema));
  const pastaDoExemplo = join(raiz, "themes", tema.id);
  mkdirSync(pastaDoExemplo, { recursive: true });
  writeFileSync(join(pastaDoExemplo, "slides.md"), exemplo(tema));
  writeFileSync(join(pastaDoExemplo, "exemplo.svg"), imagemDeExemplo);
  writeFileSync(join(pastaDoExemplo, "README.md"), leiaMe(tema));
}
writeFileSync(join(raiz, "themes", "README.md"), vitrine());
writeFileSync(join(raiz, "themes", "slidesfy.toml"), `# Coleção de exemplo: uma apresentação por tema, com um slide de cada layout.\ntitulo = "Temas do Slidesfy"\ndescricao = "Um slide de cada layout, em cada tema."\nacento = "#FF4A1C"\nduracao_minutos = 20\ncamera = "direita"        # canto reservado para a câmera: direita, esquerda ou false\n`);
console.log(`${Object.keys(temas).length} temas: skills e exemplos gerados.`);
