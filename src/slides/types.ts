/** Tipos compartilhados entre o servidor e a interface do Slidesfy. */
import type { PresentationStyle } from "./style.ts";
import type { Proporcao } from "./themes/tipos.ts";

/** Coordinates of one rendered page in its source slide. */
export interface Continuacao {
  pagina: number;
  total: number;
  /** Zero-based index in slidesfy.json. */
  origem: number;
}

/** Um slide lido do Markdown e já resolvido pelo servidor. */
export interface Slide {
  /** Tema do slide: o do próprio slide ou o do projeto. */
  tema: string;
  proporcao: Proporcao;
  /** Layout do tema que desenha o slide. */
  layout: string;
  /** Campos do slide no slidesfy.json, sem as chaves gerais. */
  campos: Record<string, unknown>;
  /** Texto em Markdown do campo corpo. */
  corpo: string;
  /** Nota do apresentador. */
  fala: string;
  /** Índice da parte a que o slide pertence, ou -1. */
  parte: number;
  /** Etiqueta resolvida: a do slide, a da coleção ou a do layout. */
  rotulo: string;
  /** Quantidade de itens que entram um por vez a cada avanço. */
  passos: number;
  continuacao?: Continuacao;
  /** Number of items in preceding pages, by source field. */
  itemOffsets?: Record<string, number>;
  /** Problemas encontrados ao conferir o slide com a estrutura do tema. */
  avisos: string[];
  /** Drawings saved in slidesfy.json: annotations, or the board of a whiteboard slide. */
  anotacoes?: Traco[];
}

/** Uma apresentação inteira, lida dos arquivos Markdown de uma pasta. */
/** Brand of the project: logo addresses for light and dark backgrounds and colors by role. */
export interface Marca {
  nome: string;
  /** Logo for light backgrounds. Empty when the project has no logo. */
  logo: string;
  /** Logo for dark backgrounds. Falls back to `logo`. */
  logoEscuro: string;
  /** Colors by role: primaria, profunda, destaque, destaque_escuro, fundo. */
  cores: Record<string, string>;
}

export interface Apresentacao {
  id: string;
  tema: string;
  proporcao: Proporcao;
  marca: Marca;
  acento?: string;
  estilo?: PresentationStyle;
  /** Canto da área reservada para a câmera: `direita`, `esquerda` ou vazio, sem reserva. */
  camera: "direita" | "esquerda" | "";
  etiqueta: string;
  titulo: string;
  partes: string[];
  slides: Slide[];
}

/** Resumo de uma apresentação para a biblioteca. */
export interface ResumoDaApresentacao {
  id: string;
  etiqueta: string;
  titulo: string;
  slides: number;
  partes: number;
  temas: string[];
  avisos: number;
}

/** A pasta em que o comando rodou: um projeto, ou uma biblioteca de projetos nas subpastas. */
export interface Colecao {
  titulo: string;
  descricao: string;
  acento: string;
  tema: string;
  duracaoMinutos: number;
  marca: Marca;
  apresentacoes: ResumoDaApresentacao[];
}

/** Posição da apresentação: slide atual e quantos itens dele já apareceram. */
export interface Estado {
  i: number;
  p: number;
}

/** Annotation tools that leave a mark on the slide. */
export type FerramentaDeTraco = "caneta" | "marcador" | "seta" | "circulo" | "retangulo" | "check" | "xis" | "texto";

/** Um traço feito com o mouse sobre um slide, em coordenadas do próprio slide (1920 × 1080 no 16:9). */
export interface Traco {
  /** Page of a split slide. Missing means the first page. */
  pagina?: number;
  /** Identificador do traço, para a janela que desenha atualizá-lo enquanto o mouse se move. */
  id: string;
  /** Pontos do traço em sequência: x0, y0, x1, y1… Formas guardam o ponto inicial e o final. */
  pontos: number[];
  /** Tool that drew it. Missing means pen, as in the drawings of version 0.1.0. */
  ferramenta?: FerramentaDeTraco;
  /** Stroke color in hexadecimal. */
  cor?: string;
  /** Stroke width in slide pixels. For text, it sets the font size. */
  espessura?: number;
  /** Text of a `texto` mark, written at its first point. */
  texto?: string;
}

/** Pointer shown to everyone while the presenter holds the mouse: laser dot or magnifier. */
export interface Ponteiro {
  modo: "laser" | "lupa";
  x: number;
  y: number;
}

/** Desenhos de uma apresentação, por índice do slide. */
export type Desenhos = Record<number, Traco[]>;

/**
 * Scroll offset of the full page screenshot of each slide (layouts `captura` and `pagina`
 * with a `captura` fallback), in slide pixels from the top of the image, by rendered slide index.
 * The presenter panel scrolls and every window mirrors it.
 */
export type Rolagens = Record<number, number>;
