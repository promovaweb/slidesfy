/**
 * JSON Schema of slidesfy.json, built from the theme definitions and the universal layouts.
 * Agents validate the file they write against it. A slide is checked by its layout: the
 * schema lists the fields of every layout name, and the doctor checks the layout against the
 * theme of each slide, which the schema cannot know.
 */
import { ENDERECO_DO_SCHEMA } from "./projeto.ts";
import { camposGerais, proporcoes, type CampoDef } from "./themes/tipos.ts";
import { temas } from "./themes/definicoes.ts";
import { layoutsUniversais } from "./universais.ts";
import { BRAND_COLOR_ROLES } from "./media.ts";
import { colorRoles, fontRoles } from "./themes/palette.ts";
import { colorPattern, familyPattern, weightPattern } from "./style.ts";

type Esquema = Record<string, unknown>;

const family = { type: "string", pattern: familyPattern, description: "One font family name, such as Inter or JetBrains Mono." };
const families = Object.fromEntries(fontRoles.map((role) => [role, family]));
const colors = { $ref: "#/$defs/styleColors" };
const themeStyle = {
  type: "object",
  properties: {
    cores: colors,
    fontes: { type: "object", properties: families, additionalProperties: false },
  },
  additionalProperties: false,
};
const projectStyle = {
  type: "object",
  description: "Optional project palette and fonts. Overrides under temas have priority over project-wide overrides.",
  properties: {
    cores: colors,
    fontes: {
      type: "object",
      additionalProperties: false,
      properties: {
        ...families,
        arquivos: {
          type: "array",
          description: "Fonts to load from the project or an HTTP(S) address.",
          items: {
            type: "object",
            required: ["familia", "src"],
            additionalProperties: false,
            properties: {
              familia: family,
              src: { type: "string", minLength: 1, description: "Project-relative file path or HTTP(S) URL." },
              peso: { type: "string", pattern: weightPattern, default: "400", description: "CSS weight or ascending range for a variable font, such as 400 800." },
            },
          },
        },
      },
    },
    temas: {
      type: "object",
      propertyNames: { enum: Object.keys(temas) },
      additionalProperties: themeStyle,
      description: "Color and font overrides by theme id. The same roles work in every theme.",
    },
  },
  additionalProperties: false,
};

const midia: Esquema = {
  description: "File of the project (looked up in the root, assets/images, assets/videos and assets/audio), an http(s) URL, or an object with the address and its meta information.",
  oneOf: [
    { type: "string" },
    {
      type: "object",
      required: ["src"],
      properties: {
        src: { type: "string", description: "File or URL." },
        alt: { type: "string", description: "Alternative text." },
        legenda: { type: "string", description: "Caption." },
        credito: { type: "string", description: "Credit, shown over the media." },
      },
      additionalProperties: false,
    },
  ],
};

/** The pagina field of the universal layout pagina: an address, a project HTML file or an object with zoom. */
const pagina: Esquema = {
  description: "Web page shown in the whole slide: an https:// address, a project HTML file (looked up in the project and in assets/pages), or an object with src, zoom and legenda.",
  oneOf: [
    { type: "string", minLength: 1 },
    {
      type: "object",
      required: ["src"],
      properties: {
        src: { type: "string", minLength: 1, description: "Address or project HTML file." },
        zoom: { type: "number", exclusiveMinimum: 0, default: 1, description: "Scale of the page inside the slide, from 0.25 to 4." },
        legenda: { type: "string", description: "Caption shown on the presenter card." },
      },
      additionalProperties: false,
    },
  ],
};

/** Schemas that replace the generic one of a field of a universal layout, by layout and field. */
const camposEspeciais: Record<string, Record<string, Esquema>> = { pagina: { pagina } };

const traco: Esquema = {
  type: "object",
  description: "A mark drawn in the presenter panel and saved by Slidesfy.",
  required: ["id", "pontos"],
  properties: {
    id: { type: "string" },
    pagina: { type: "integer", minimum: 2, description: "Page of a split slide. Omitted on the first page." },
    pontos: { type: "array", items: { type: "number" }, description: "x0, y0, x1, y1… in slide pixels." },
    ferramenta: { enum: ["caneta", "marcador", "seta", "circulo", "retangulo", "check", "xis", "texto"] },
    cor: { type: "string", pattern: "^#[0-9a-fA-F]{3,8}$" },
    espessura: { type: "number" },
    texto: { type: "string" },
  },
};

/** Schema of one field, by its kind. */
function campo(c: CampoDef): Esquema {
  const base = { description: c.descricao };
  switch (c.tipo) {
    case "numero": return { ...base, type: ["number", "string"] };
    case "lista": return { ...base, type: "array", items: { type: "string" } };
    case "objetos": return { ...base, type: "array", items: { type: "object", properties: Object.fromEntries((c.chaves ?? []).map((k) => [k, { type: "string" }])) } };
    case "imagem": return { ...base, ...midia };
    default: return { ...base, type: "string" };
  }
}

/** Builds the JSON Schema of the project file. */
export function construirSchema(): Esquema {
  const layouts = new Map<string, { temas: string[]; campos: Map<string, CampoDef>; obrigatorios: string[][] }>();
  const registrar = (nome: string, tema: string, campos: CampoDef[]) => {
    const atual = layouts.get(nome) ?? { temas: [] as string[], campos: new Map<string, CampoDef>(), obrigatorios: [] as string[][] };
    atual.temas.push(tema);
    atual.obrigatorios.push(campos.filter((c) => c.obrigatorio).map((c) => c.nome));
    for (const c of campos) if (!atual.campos.has(c.nome)) atual.campos.set(c.nome, c);
    layouts.set(nome, atual);
  };
  for (const tema of Object.values(temas)) for (const l of tema.layouts) registrar(l.nome, tema.id, l.campos);
  for (const l of layoutsUniversais) registrar(l.nome, "*", l.campos);

  const gerais: Esquema = Object.fromEntries(camposGerais.filter((c) => c.nome !== "layout").map((c) => [c.nome, campo(c)]));
  gerais.tema = { enum: Object.keys(temas), description: "Theme of this slide. Without it, the project theme." };
  gerais.proporcao = { enum: proporcoes, description: "Fixed aspect ratio of this slide." };
  gerais.som = { type: "boolean", description: "true plays the video of the slide with sound." };
  gerais.corpo = { type: "string", description: "Markdown text, for layouts that read a free text body." };
  gerais.anotacoes = { type: "array", items: traco, description: "Written by Slidesfy when the presenter draws. Keep it as it is." };

  // A layout name used by several themes (resumo in technical and changelog) only requires the
  // fields every one of those themes requires; the doctor checks each theme in full.
  const porLayout = [...layouts].map(([nome, { temas: deTemas, campos, obrigatorios }]) => ({
    if: { properties: { layout: { const: nome } }, required: ["layout"] },
    then: {
      description: `Layout ${nome} (${deTemas.includes("*") ? "every theme" : deTemas.join(", ")}).`,
      properties: Object.fromEntries([...campos.values()].map((c) => [c.nome, camposEspeciais[nome]?.[c.nome] ? { ...camposEspeciais[nome]![c.nome], description: c.descricao } : campo(c)])),
      required: (obrigatorios[0] ?? []).filter((nomeDoCampo) => obrigatorios.every((lista) => lista.includes(nomeDoCampo))),
    },
  }));

  return {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    $id: ENDERECO_DO_SCHEMA,
    title: "Slidesfy project",
    description: "A whole Slidesfy project in one file: settings, brand, slides, notes and saved drawings. Media files stay next to it, in assets/.",
    type: "object",
    required: ["slides"],
    $defs: {
      styleColors: {
        type: "object",
        additionalProperties: false,
        properties: Object.fromEntries(colorRoles.map(({ name, usage }) => [name, {
          type: "string", pattern: colorPattern, description: usage,
        }])),
      },
    },
    properties: {
      $schema: { type: "string" },
      versao: { const: 1 },
      titulo: { type: "string", description: "Title of the presentation." },
      descricao: { type: "string" },
      etiqueta: { type: "string", description: "Short label shown above the title, as \"Encontro 01\"." },
      tema: { enum: Object.keys(temas), default: "default" },
      proporcao: { enum: proporcoes, description: "Project aspect ratio. Defaults to the first ratio of its theme." },
      acento: { type: "string", pattern: "^#[0-9a-fA-F]{3,8}$" },
      duracao_minutos: { type: "number", description: "Planned duration. Enables the pace ruler of the panel." },
      camera: { description: "Corner kept free for the camera in 16:9.", oneOf: [{ enum: ["direita", "esquerda"] }, { const: false }] },
      marca: {
        type: "object",
        properties: {
          nome: { type: "string" },
          logo: { type: "string", description: "Logo for light backgrounds, as assets/brand/logo.png." },
          logo_escuro: { type: "string", description: "Logo for dark backgrounds." },
          cores: { type: "object", properties: Object.fromEntries(BRAND_COLOR_ROLES.map((p) => [p, { type: "string", pattern: "^#[0-9a-fA-F]{3,8}$" }])), additionalProperties: false },
        },
      },
      estilo: projectStyle,
      rotulos: { type: "object", additionalProperties: { type: "string" }, description: "Label of each layout, shown above the title." },
      partes_por_layout: { type: "object", additionalProperties: { type: "string" } },
      slides: {
        type: "array",
        items: {
          type: "object",
          required: ["layout"],
          properties: { layout: { enum: [...layouts.keys()], description: "Layout of the slide theme, or a universal layout: lousa, video, tweet, audio, pagina, captura." }, ...gerais },
          allOf: porLayout,
        },
      },
    },
  };
}
