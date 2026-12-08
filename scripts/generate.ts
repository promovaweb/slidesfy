#!/usr/bin/env bun
/**
 * Generates, from the theme definitions: the skill of each theme in
 * `skills/slidesfy-theme-<id>/` (SKILL.md plus a complete `modelo.json` with every layout
 * and field), the showcase project of each theme in `themes/<id>/slidesfy.json`, the
 * showcase README files and the JSON Schema in `schema/slidesfy.schema.json`.
 * Usage: `bun run themes:generate`, in the Slidesfy folder.
 */
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { temas } from "../src/slides/themes/definicoes.ts";
import { camposGerais, type CampoDef, type LayoutDef, type TemaDef } from "../src/slides/themes/tipos.ts";
import { layoutsUniversais } from "../src/slides/universais.ts";
import { ENDERECO_DO_SCHEMA, type ProjetoJson, type SlideJson } from "../src/slides/projeto.ts";
import { construirSchema } from "../src/slides/schema.ts";
import { themePalette } from "../src/slides/themes/palette.ts";

const raiz = resolve(import.meta.dir, "..");
const formas: Record<string, string> = {
  texto: "texto",
  numero: "número",
  lista: "lista de textos",
  objetos: "lista de objetos",
  markdown: "texto em Markdown",
  codigo: "texto com quebras de linha (\\n)",
  imagem: "mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito }",
};
const linhaDeCampo = (c: CampoDef) => {
  const keys = c.chaves ? ` com as chaves ${c.chaves.map((key) => `\`${key}\``).join(" e ")}` : "";
  const steps = c.passos ? " Os itens entram um por vez a cada avanço." : "";
  const limit = typeof c.porPagina === "number" ? String(c.porPagina) : Object.entries(c.porPagina ?? {})
    .map(([ratio, count]) => `${count} em ${ratio}`).join(" e ");
  const pagination = limit ? ` Cabem ${limit} por página. O excedente vira página de continuação automática.` : "";
  return `| \`${c.nome}\` | ${formas[c.tipo]}${keys} | ${c.obrigatorio ? "sim" : "não"} | ${c.descricao}${steps}${pagination} |`;
};
const json = (valor: unknown) => JSON.stringify(valor, null, 2);

const traditionalExample = "Em `capa` e `convite`, troque `fundo-inverso`, `titulo-inverso` e `grafismo-primario`. Em `citacao` e `parte`, use `fundo-profundo`. O `fundo` aparece nas páginas claras, como `ideia`, ou nas páginas corridas de um tema escuro.";
const articleExample = "Na capa `release`, `fundo` muda a base, `linha` muda a grade e `titulo` muda o sistema e a versão. `sucesso` colore o canal estável. `aviso` colore o beta e os cards de `atencao`. `destaque` acompanha pre-release, `destaque-secundario` acompanha alpha, `info` acompanha LTS e `neutro` acompanha nightly. `perigo` colore os avisos em `breaking`. `codigo-fundo` e `codigo-texto` valem em `atualizar`.";
const layoutExamples: Record<string, string> = {
  default: traditionalExample,
  dark: traditionalExample + " Em `comparacao`, `superficie-forte` colore o cartão de destaque.",
  chalkboard: traditionalExample + " `aviso`, `info` e `destaque-secundario` são os realces de giz. `grafismo-contorno` e `grafismo-contorno-interno` mudam a moldura.",
  gradient: traditionalExample + " `acento-forte`, `aviso` e `info` são as três luzes da malha de cor. `superficie` e `borda` mudam o vidro dos cartões. Em `numero`, o número leva o degradê de `acento-forte` para `aviso`.",
  blocks: traditionalExample + " `grafismo-primario`, `grafismo-secundario` e `info` colorem o quarto de círculo, o triângulo e o quadrado. `borda` é a tinta dos cartões. `fundo-alternativo` colore o slide de perguntas.",
  paper: traditionalExample + " `aviso` é o marca-texto da linha, da trilha e do link. `linha` muda os fios da página. `acento` colore etiquetas e marcadores.",
  neon: traditionalExample + " As três luzes são `acento-forte` (rosa), `acento` (lima) e `acento-contraste` (ciano). `borda` colore o contorno dos cartões e `linha` muda a grade do fundo. `brilho` é a luz rosa dos slides de abertura.",
  changelog: articleExample,
  classic: "Na capa, `fundo-inverso` colore a página e `acento-forte` colore a faixa lateral. Em `imagem`, `superficie` e `borda` definem a área da figura.",
  editorial: "Em `abertura`, `acento-forte` colore o contorno do numeral. Em `texto`, `linha` define a divisória. Em `dados`, `acento-contraste` realça os números.",
  minimal: "Em `palavra`, `fundo` colore a página e `titulo` colore a palavra. Em `imagem-cheia`, `fundo-profundo` colore a base da legenda.",
  pitch: "Em `problema`, `fundo-inverso` colore o painel lateral. Em `beneficios`, `superficie`, `borda` e `acento` mudam os cartões e seus marcadores.",
  poster: "Em `numero`, `acento-contraste` realça o número. Em `imagem`, `imagem-sombra` e `imagem-sombra-final` controlam o degradê atrás do texto.",
  technical: "Em `codigo` e `antes-depois`, use `codigo-fundo`, `codigo-borda` e `codigo-texto`. Em `terminal`, `codigo-saida` colore a saída. `codigo-comentario` colore comentários e rótulos de comparação.",
};

/** Ready-to-copy project override shown in the theme model and its customization guide. */
function exampleStyle(theme: TemaDef): ProjetoJson["estilo"] {
  const dark = ["dark", "chalkboard", "neon", "technical", "changelog"].includes(theme.id);
  return {
    temas: {
      [theme.id]: {
        cores: dark
          ? { fundo: "#231635", titulo: "#F5EAFB", texto: "#F5EAFB", "texto-suave": "#E4CEE9", "acento-forte": "#EEA8FF" }
          : { fundo: "#F4EBFC", titulo: "#32174D", texto: "#32174D", "fundo-inverso": "#32174D", "titulo-inverso": "#F4EBFC" },
        fontes: { titulo: "serif" },
      },
    },
  };
}

/** Project customization instructions generated from the same palette used by the slides. */
function customization(theme: TemaDef): string {
  const { colors, fonts } = themePalette(theme.id);
  return [
    "## Como customizar este tema",
    "",
    "No `slidesfy.json`, use `estilo.cores` e `estilo.fontes` para a apresentação inteira. Use `estilo.temas` para trocar valores em um tema específico.",
    "",
    layoutExamples[theme.id] ?? "Use a tabela para escolher os papéis de cor dos layouts da apresentação.",
    "",
    "| Cor | Padrão do tema | Onde aparece |",
    "| --- | --- | --- |",
    ...colors.map(({ name, value, usage }) => `| \`${name}\` | \`${value}\` | ${usage} |`),
    "",
    "| Fonte | Família padrão |",
    "| --- | --- |",
    ...fonts.map(({ name, value }) => `| \`${name}\` | \`${value}\` |`),
    "",
    "Copie `estilo` para o seu projeto. Use os nomes da tabela como chaves e preserve as outras configurações do arquivo.",
    "",
    "```json",
    json({ estilo: exampleStyle(theme) }),
    "```",
    "",
    "Use `estilo.fontes.arquivos` para carregar uma família de um arquivo ou URL. Rode `slidesfy doctor` e abra `/imprimir` para conferir contraste e quebras de linha.",
  ].join("\n");
}

/** A value for a field the layout example leaves out, so the template shows every option. */
function valorDeModelo(c: CampoDef): unknown {
  switch (c.tipo) {
    case "numero": return "90";
    case "lista": return ["Primeiro item", "Segundo item", "Terceiro item"];
    case "objetos": return [Object.fromEntries((c.chaves ?? ["texto"]).map((k) => [k, `Texto de ${k}`]))];
    case "imagem": return { src: "assets/images/exemplo.png", alt: "Descrição da imagem", legenda: "Legenda", credito: "Crédito" };
    case "codigo": return "linha 1\nlinha 2";
    default: return `Texto do campo ${c.nome}`;
  }
}

/** One slide of a layout: the example values plus, in the template, every other field. */
function slideDe(l: LayoutDef, completo: boolean, extra: Partial<SlideJson> = {}): SlideJson {
  const slide: SlideJson = { layout: l.nome, ...extra, ...l.exemplo };
  if (completo) for (const c of l.campos) if (!(c.nome in slide) && c.nome !== "lousa") slide[c.nome] = valorDeModelo(c);
  if (l.corpo) slide.corpo = l.exemploDeCorpo ?? "Texto em **Markdown** do slide.";
  slide.fala = extra.fala ?? "O que o apresentador faz neste slide.";
  return slide;
}

/** Complete project template of a theme: settings, every layout with every field and the universal layouts. */
function modelo(tema: TemaDef): ProjetoJson {
  return {
    $schema: ENDERECO_DO_SCHEMA,
    versao: 1,
    titulo: `Apresentação no tema ${tema.nome}`,
    descricao: "Uma frase sobre a apresentação.",
    etiqueta: "Encontro 01",
    tema: tema.id,
    acento: "#FF4A1C",
    duracao_minutos: 40,
    camera: "direita",
    marca: { nome: "Minha marca", logo: "assets/brand/logo.png", logo_escuro: "assets/brand/logo-dark.png", cores: { primaria: "#003E51", profunda: "#00161E", destaque: "#01E3C4", destaque_escuro: "#15626A", fundo: "#F2F8F9" } },
    estilo: exampleStyle(tema),
    rotulos: Object.fromEntries(tema.layouts.slice(0, 1).map((l) => [l.nome, "Etiqueta do layout"])),
    slides: [
      ...tema.layouts.map((l, i) => slideDe(l, true, i === 1 ? { parte: "Primeira parte" } : {})),
      ...layoutsUniversais.map((l, i) => slideDe(l, true, i === 0 ? { parte: "Mídia e lousa" } : {})),
      { ...slideDe(tema.layouts[0]!, false), tema: tema.id, som: false, audio: "assets/vinheta.mp3", rotulo: "Etiqueta só deste slide", fala: "Campos gerais: tema, rotulo, som e audio valem em qualquer slide." },
    ],
  };
}

/** Lists the native canvas sizes in default-first order. */
function formatSizes(tema: TemaDef): string {
  return tema.proporcoes.map((ratio) => {
    const { largura, altura } = tema.tamanhos[ratio];
    return `${ratio} (${largura} × ${altura})`;
  }).join(" e ");
}

function skill(tema: TemaDef): string {
  const nomes = tema.layouts.map((l) => l.nome).join(", ");
  const layouts = tema.layouts.map((l) => `### \`${l.nome}\`

${l.descricao} Use para: ${l.quandoUsar.charAt(0).toLowerCase()}${l.quandoUsar.slice(1)}${l.rotulo ? ` Etiqueta padrão: ${l.rotulo}.` : ""}${l.corpo ? " O campo `corpo`, em Markdown, vira o conteúdo do slide." : ""}

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
${l.campos.map(linhaDeCampo).join("\n")}

\`\`\`json
${json(slideDe(l, false))}
\`\`\``).join("\n\n");
  const universais = layoutsUniversais.map((l) => `### \`${l.nome}\`

${l.descricao} Use para: ${l.quandoUsar.charAt(0).toLowerCase()}${l.quandoUsar.slice(1)}

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
${l.campos.filter((c) => c.nome !== "lousa").map(linhaDeCampo).join("\n")}

\`\`\`json
${json(slideDe(l, false))}
\`\`\``).join("\n\n");

  return `---
name: slidesfy-theme-${tema.id}
description: ${JSON.stringify(`Escreve slides no tema ${tema.nome} do Slidesfy, o framework de slides da Promovaweb, no slidesfy.json do projeto. ${tema.descricao} Use quando o slidesfy.json trouxer tema ${tema.id}, quando a pessoa pedir slides no tema ${tema.nome}, ou quando pedir para converter um texto para a estrutura deste tema. Proporções ${tema.proporcoes.join(" e ")}. Layouts ${nomes}, além dos universais lousa, video, tweet, audio, pagina e captura. Traz o modelo completo em modelo.json.`)}
---

# Slidesfy: tema ${tema.nome}

Esta skill traz a estrutura do tema \`${tema.id}\` no \`slidesfy.json\`, o arquivo único do projeto. Cada tema tem os seus layouts e os seus campos. Um slide escrito para outro tema precisa ser convertido para os layouts daqui.

O arquivo [modelo.json](modelo.json) é um projeto completo neste tema, com todos os layouts, todos os campos e os layouts universais. Comece por ele: copie para \`slidesfy.json\`, troque o conteúdo e apague os slides que não servem.

Esta skill e o modelo são gerados por \`bun run themes:generate\` a partir de \`src/slides/themes/\`. Para mudar a estrutura, altere a definição do tema e gere de novo.

## O tema

| Item | Valor |
| --- | --- |
| Identificador | \`${tema.id}\` |
| Proporções | ${formatSizes(tema)}. Padrão ${tema.proporcoes[0]}. |
| Layouts | ${tema.layouts.length}, mais os universais \`lousa\`, \`video\`, \`tweet\`, \`audio\`, \`pagina\` e \`captura\` |

${tema.aparencia}

## Quando usar

${tema.quandoUsar.map((q) => `- ${q}`).join("\n")}

## Estrutura do arquivo

O projeto é a pasta com o \`slidesfy.json\` e a pasta \`assets/\` (\`brand/\`, \`images/\`, \`videos/\`). O JSON traz as configurações no topo e os slides em \`slides\`, na ordem da apresentação:

\`\`\`json
${json({ $schema: ENDERECO_DO_SCHEMA, versao: 1, titulo: "Título da apresentação", etiqueta: "Encontro 01", tema: tema.id, duracao_minutos: 40, camera: "direita", slides: [slideDe(tema.layouts[0]!, false)] })}
\`\`\`

O tema de um slide vem do campo \`tema\` do próprio slide e, sem ele, do \`tema\` do projeto. Um projeto pode misturar temas: escreva cada slide na estrutura do tema dele e carregue a skill daquele tema. Valide o arquivo com \`slidesfy schema\` (JSON Schema) e \`slidesfy doctor\`.

A chave \`proporcao\` no projeto escolhe o formato padrão dos slides. A mesma chave em um slide fixa o formato dele. Você também pode trocar a proporção do projeto no painel.

${customization(tema)}

## Campos gerais

Valem em todo slide, de qualquer tema.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
${camposGerais.map(linhaDeCampo).join("\n")}
| \`corpo\` | texto em Markdown | não | Texto livre, para os layouts que leem o corpo. |
| \`anotacoes\` | lista de traços | não | Escrito pelo Slidesfy quando o apresentador desenha no painel. Preserve como está. |

## Mídia

Campos de imagem, vídeo e áudio aceitam o nome de um arquivo do projeto (procurado na raiz, em \`assets/images\` e em \`assets/videos\`), uma URL, ou um objeto com metadados:

\`\`\`json
{ "imagem": { "src": "assets/images/tela.png", "alt": "Painel do sistema", "legenda": "A primeira versão", "credito": "Promovaweb" } }
\`\`\`

Arquivos \`.mp4\`, \`.webm\` e \`.mov\` num campo de imagem são reproduzidos em repetição e sem som. Use \`"som": true\` para ligar o som. O campo geral \`audio\` reproduz o arquivo quando o slide entra.

## Layouts

| Layout | Use para |
| --- | --- |
${tema.layouts.map((l) => `| \`${l.nome}\` | ${l.quandoUsar} |`).join("\n")}

${layouts}

## Layouts universais

Valem em qualquer tema e desenham o próprio palco escuro.

${universais}

## Roteiro neste tema

${tema.roteiro.map((r) => `- ${r}`).join("\n")}

## Converter um texto para este tema

1. Leia o texto de origem inteiro e separe as ideias, uma por slide.
2. Para cada ideia, escolha o layout pela tabela "Layouts". Quando a ideia não couber em um layout, divida em dois slides.
3. Escreva o objeto do slide com \`layout\` e os campos da tabela do layout. Use só os nomes de campo desta skill, em minúsculas e sem acento.
4. Copie o texto da origem sem inventar caso, número, depoimento ou citação. O que a origem não traz fica de fora.
5. Use o campo \`fala\` para escrever o que o apresentador acrescenta em voz alta.
6. Marque o começo de cada parte com o campo geral \`parte\`.
7. Vídeo, post do X ou áudio citados na origem entram pelos layouts universais \`video\`, \`tweet\` e \`audio\`. Uma notícia ou página da web entra pelo \`pagina\` (com \`captura\` de reserva) ou pelo \`captura\`, que ocupam o slide inteiro.

## Cuidados

${tema.cuidados.map((c) => `- ${c}`).join("\n")}
- Texto longo é reduzido automaticamente para caber no slide. Prefira dividir o slide a depender da redução.
- O \`slidesfy.json\` precisa continuar um JSON válido: aspas duplas, vírgulas entre os itens e nenhuma vírgula depois do último.

## Conferência

1. Rode \`slidesfy doctor <pasta>\`. Ele confere cada slide contra os layouts e campos deste tema e sai com o exit code 10 quando algum slide falha. A tool MCP \`slides_doctor\` dá o mesmo diagnóstico.
2. Suba \`slidesfy serve <pasta>\` e abra \`/imprimir\` para ver todos os slides sem animação.
3. Abra \`/painel\` e passe pelos slides lendo a \`fala\`. Em 16:9, o contorno tracejado mostra a área da câmera. Em 6:5, o slide usa a tela inteira.
4. A vitrine deste tema fica em \`themes/${tema.id}/\`, com o projeto de exemplo e os prints reais de cada layout em \`preview/\`.
`;
}

/** Showcase project of a theme: one slide of each layout, with the example values. */
function exemplo(tema: TemaDef): ProjetoJson {
  return {
    $schema: ENDERECO_DO_SCHEMA,
    versao: 1,
    titulo: `Tema ${tema.nome}`,
    descricao: "Um slide de cada layout.",
    etiqueta: "Exemplo",
    tema: tema.id,
    acento: "#FF4A1C",
    duracao_minutos: 20,
    camera: "direita",
    slides: tema.layouts.map((l, i) => slideDe(l, false, { ...(i === 1 && !("parte" in l.exemplo) ? { parte: "Layouts" } : {}), fala: `Layout ${l.nome}. ${l.quandoUsar}` })),
  };
}

/** Image used by the image layouts of the showcase projects. */
const imagemDeExemplo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000"><rect width="1600" height="1000" fill="#003E51"/><circle cx="1280" cy="180" r="420" fill="#01E3C4"/><circle cx="380" cy="900" r="300" fill="none" stroke="#01E3C4" stroke-width="6"/><rect x="160" y="300" width="760" height="400" rx="32" fill="#F2F8F9"/><rect x="220" y="370" width="420" height="36" rx="18" fill="#003E51"/><rect x="220" y="450" width="620" height="24" rx="12" fill="#B9EEE8"/><rect x="220" y="500" width="540" height="24" rx="12" fill="#B9EEE8"/><rect x="220" y="590" width="220" height="56" rx="28" fill="#01E3C4"/></svg>`;

/** Generic product mark used as the system logo in the changelog showcase. Not a real brand. */
const logoDeExemplo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><circle cx="100" cy="100" r="62" fill="none" stroke="#003E51" stroke-width="16"/><ellipse cx="100" cy="100" rx="92" ry="34" fill="none" stroke="#01E3C4" stroke-width="12" transform="rotate(-24 100 100)"/><circle cx="100" cy="100" r="22" fill="#003E51"/></svg>`;

/** Links to an existing preview, including one from before the layout order changed. */
function themePreviews(theme: TemaDef) {
  const folder = join(raiz, "themes", theme.id, "preview");
  const files = existsSync(folder) ? readdirSync(folder).filter((file) => /^\d+-[\w-]+\.png$/.test(file)).sort() : [];
  return theme.layouts.map(({ nome }, index) => {
    const expected = `${String(index + 1).padStart(2, "0")}-${nome}.png`;
    const file = files.includes(expected) ? expected : files.findLast((name) => name.replace(/^\d+-/, "") === `${nome}.png`);
    return file ? `preview/${file}` : undefined;
  });
}
const tick = "`";
const codigo = (texto: string) => tick + texto + tick;

/** README of a theme folder in the showcase: appearance, use and every layout with its print and fields. */
function leiaMe(tema: TemaDef): string {
  const previews = themePreviews(tema);
  const capa = previews.find((path) => path);
  const layouts = tema.layouts.map((l, i) => [
    `### ${codigo(l.nome)}`,
    "",
    ...(previews[i] ? [`![Layout ${l.nome} do tema ${tema.nome}](${previews[i]})`, ""] : []),
    `${l.descricao} Use para: ${l.quandoUsar.charAt(0).toLowerCase()}${l.quandoUsar.slice(1)}`,
    "",
    "| Campo | Forma | Obrigatório |",
    "| --- | --- | --- |",
    ...l.campos.map((c) => `| ${codigo(c.nome)} | ${formas[c.tipo]} | ${c.obrigatorio ? "sim" : "não"} |`),
  ].join("\n")).join("\n\n");
  return [
    `# Tema ${tema.nome}`,
    "",
    `${tema.descricao} Proporções ${formatSizes(tema)}. Padrão ${tema.proporcoes[0]}.`,
    "",
    ...(capa ? [`![Capa do tema ${tema.nome}](${capa})`, ""] : []),
    tema.aparencia,
    "",
    "## Quando usar",
    "",
    ...tema.quandoUsar.map((q) => `- ${q}`),
    "",
    "## Como usar",
    "",
    `No ${codigo("slidesfy.json")} do projeto, ${codigo(`"tema": "${tema.id}"`)}. Em um slide só, ${codigo(`"tema": "${tema.id}"`)} no objeto do slide. O projeto de exemplo deste tema está em [slidesfy.json](slidesfy.json), com um slide de cada layout, e a skill ${codigo(`slidesfy-theme-${tema.id}`)} traz o modelo completo para um agente escrever os slides.`,
    "",
    `Use o seletor do painel ou a chave ${codigo("proporcao")} para trocar de formato. As prévias do formato padrão ficam em ${codigo("preview/")}. Depois de rodar ${codigo("bun run themes:previews")}, as do outro formato ficam em um subdiretório ${codigo("16x9/")} ou ${codigo("6x5/")}.`,
    "",
    customization(tema),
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

/** Showcase README: one block per theme, with the cover, the ratio and the link to the folder. */
function vitrine(): string {
  const blocos = Object.values(temas).map((tema) => {
    const capa = themePreviews(tema).find((path) => path);
    return [
      `## [${tema.nome}](${tema.id}/)`,
      "",
      ...(capa ? [`[![Capa do tema ${tema.nome}](${tema.id}/${capa})](${tema.id}/)`, ""] : []),
      `${tema.descricao} Proporções ${formatSizes(tema)}.`,
      "",
      tema.layouts.map((l) => codigo(l.nome)).join(", ") + ".",
    ].join("\n");
  }).join("\n\n");
  return [
    "# Temas do Slidesfy",
    "",
    `Esta pasta é a vitrine dos temas. Cada tema tem uma pasta com um projeto de exemplo (${codigo("slidesfy.json")}, um slide por layout) e os prints reais de cada layout em ${codigo("preview/")}. Para ver um tema no navegador, rode ${codigo("slidesfy serve themes/<tema>")}.`,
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
  writeFileSync(join(pastaDaSkill, "modelo.json"), `${json(modelo(tema))}\n`);
  const pastaDoExemplo = join(raiz, "themes", tema.id);
  mkdirSync(join(pastaDoExemplo, "assets", "images"), { recursive: true });
  writeFileSync(join(pastaDoExemplo, "slidesfy.json"), `${json(exemplo(tema))}\n`);
  writeFileSync(join(pastaDoExemplo, "assets", "images", "exemplo.svg"), imagemDeExemplo);
  if (tema.id.startsWith("changelog")) writeFileSync(join(pastaDoExemplo, "assets", "images", "logo.svg"), logoDeExemplo);
  writeFileSync(join(pastaDoExemplo, "README.md"), leiaMe(tema));
}
writeFileSync(join(raiz, "themes", "README.md"), vitrine());
mkdirSync(join(raiz, "schema"), { recursive: true });
writeFileSync(join(raiz, "schema", "slidesfy.schema.json"), `${json(construirSchema())}\n`);
console.log(`${Object.keys(temas).length} temas: skills, modelos, exemplos e schema gerados.`);
