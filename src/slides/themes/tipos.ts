/**
 * Contrato de um tema do Slidesfy. Um tema é um pacote: proporção, layouts,
 * os campos de cada layout no slidesfy.json e a orientação para o agente que escreve os slides.
 * A skill de cada tema é gerada a partir desta definição.
 */

/** Native canvases shared by the theme definitions and the rendering surfaces. */
export const proporcoes = ["16:9", "6:5"] as const;
export type Proporcao = (typeof proporcoes)[number];

export const tamanhos = {
  "16:9": { largura: 1920, altura: 1080 },
  "6:5": { largura: 1296, altura: 1080 },
} as const;

/** Checks whether a value is a current slide ratio. */
export function isRatio(value: unknown): value is Proporcao {
  return proporcoes.some((ratio) => ratio === value);
}

/** Returns a supported ratio or undefined for an invalid or missing value. */
export function normalizeRatio(value: unknown): Proporcao | undefined {
  return isRatio(value) ? value : undefined;
}

/** Forma de um campo de slide. */
export type TipoDeCampo = "texto" | "lista" | "objetos" | "markdown" | "codigo" | "imagem" | "numero";

export interface CampoDef {
  nome: string;
  tipo: TipoDeCampo;
  obrigatorio?: boolean;
  descricao: string;
  /** Em campo de lista: os itens entram um por vez a cada avanço. */
  passos?: boolean;
  /** Maximum number of items in a list or object list on one page. */
  porPagina?: number | Record<Proporcao, number>;
  /** Repeat the first list item as a heading on every page, within the page limit. */
  repetirPrimeiro?: boolean;
  /** Em campo de objetos: as chaves de cada item. */
  chaves?: string[];
}

export interface LayoutDef {
  nome: string;
  descricao: string;
  quandoUsar: string;
  campos: CampoDef[];
  /** Etiqueta padrão mostrada acima do título, quando o layout tem etiqueta. */
  rotulo?: string;
  /** Usa o texto em Markdown do campo corpo. */
  corpo?: boolean;
  /** Exemplo dos campos do layout, usado na skill, no modelo e no projeto de exemplo. */
  exemplo: Record<string, unknown>;
  /** Exemplo do texto do campo corpo. */
  exemploDeCorpo?: string;
}

export interface TemaDef {
  id: string;
  nome: string;
  /** The first supported ratio is the default. */
  proporcoes: readonly [Proporcao, ...Proporcao[]];
  tamanhos: Record<Proporcao, { largura: number; altura: number }>;
  descricao: string;
  aparencia: string;
  quandoUsar: string[];
  cuidados: string[];
  /** Como montar a sequência de slides neste tema. */
  roteiro: string[];
  layouts: LayoutDef[];
  /** Theme family: themes of the same family share layouts and fields, so a project moves between them by changing `tema`. */
  familia?: string;
}

/** Campos aceitos em todo slide, de qualquer tema. */
export const camposGerais: CampoDef[] = [
  { nome: "tema", tipo: "texto", descricao: "Tema do slide. Sem ele, vale o tema da apresentação ou o da coleção." },
  { nome: "proporcao", tipo: "texto", descricao: "Fixa a proporção do slide em 16:9 ou 6:5. Sem ela, vale a escolha do projeto ou o padrão do tema." },
  { nome: "layout", tipo: "texto", obrigatorio: true, descricao: "Layout do tema que desenha o slide." },
  { nome: "fala", tipo: "texto", descricao: "Nota do apresentador. Aparece só no painel e na impressão com notas." },
  { nome: "parte", tipo: "texto", descricao: "Abre uma parte da apresentação com este nome. Os slides seguintes pertencem a ela." },
  { nome: "rotulo", tipo: "texto", descricao: "Troca a etiqueta do layout neste slide." },
  { nome: "som", tipo: "texto", descricao: "Com true, o público ouve o som do vídeo. Sem essa opção, o vídeo fica mudo." },
  { nome: "audio", tipo: "imagem", descricao: "Áudio (.mp3, .wav, .ogg, .m4a) reproduzido na janela do público quando o slide entra. Aceita arquivo do projeto, URL ou objeto com src." },
];
