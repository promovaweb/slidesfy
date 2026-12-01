/**
 * Contrato de um tema do Slidesfy. Um tema é um pacote: proporção, layouts,
 * a estrutura de frontmatter de cada layout e a orientação para o agente que escreve os slides.
 * A skill de cada tema é gerada a partir desta definição.
 */

/** Forma de um campo do frontmatter. */
export type TipoDeCampo = "texto" | "lista" | "objetos" | "markdown" | "codigo" | "imagem" | "numero";

export interface CampoDef {
  nome: string;
  tipo: TipoDeCampo;
  obrigatorio?: boolean;
  descricao: string;
  /** Em campo de lista: os itens entram um por vez a cada avanço. */
  passos?: boolean;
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
  /** Usa o texto em Markdown abaixo do frontmatter. */
  corpo?: boolean;
  /** Exemplo completo de frontmatter, usado na skill e na apresentação de exemplo. */
  exemplo: Record<string, unknown>;
  /** Exemplo do texto em Markdown abaixo do frontmatter. */
  exemploDeCorpo?: string;
}

export interface TemaDef {
  id: string;
  nome: string;
  proporcao: "16:9" | "4:3";
  largura: number;
  altura: number;
  descricao: string;
  aparencia: string;
  quandoUsar: string[];
  cuidados: string[];
  /** Como montar a sequência de slides neste tema. */
  roteiro: string[];
  layouts: LayoutDef[];
}

/** Campos aceitos em todo slide, de qualquer tema. */
export const camposGerais: CampoDef[] = [
  { nome: "tema", tipo: "texto", descricao: "Tema do slide. Sem ele, vale o tema da apresentação ou o da coleção." },
  { nome: "layout", tipo: "texto", obrigatorio: true, descricao: "Layout do tema que desenha o slide." },
  { nome: "fala", tipo: "texto", descricao: "Nota do apresentador. Aparece só no painel e na impressão com notas." },
  { nome: "parte", tipo: "texto", descricao: "Abre uma parte da apresentação com este nome. Os slides seguintes pertencem a ela." },
  { nome: "rotulo", tipo: "texto", descricao: "Troca a etiqueta do layout neste slide." },
  { nome: "som", tipo: "texto", descricao: "Com true, o vídeo do slide toca com som na janela do público. Sem ele, o vídeo toca mudo." },
];
