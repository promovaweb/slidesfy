import { tamanhos, type TemaDef } from "../tipos.ts";
export const minimal: TemaDef = {
  id: "minimal", nome: "Minimal", proporcoes: ["16:9", "6:5"], tamanhos,
  descricao: "Tema de uma ideia por slide, com muito espaço vazio.",
  aparencia: "Fundo claro, um único elemento por slide alinhado ao centro vertical, tipografia grande em Manrope e um ponto turquesa como única marca. Sem trilha e sem etiquetas.",
  quandoUsar: ["Palestra com o conteúdo principal na fala.", "Abertura e fechamento de evento.", "Apresentação curta, de cinco a dez minutos."],
  cuidados: ["A tela mostra pouco: a nota de fala precisa trazer o conteúdo.", "No layout palavra, use uma ou duas palavras.", "Imagem cheia pede arquivo em alta resolução."],
  roteiro: ["Abra com capa.", "Use frase como base e palavra para os pontos de virada.", "Feche com fim."],
  layouts: [
    { nome: "capa", descricao: "Título e uma linha, com o ponto turquesa.", quandoUsar: "Primeiro slide.", campos: [{ nome: "titulo", tipo: "texto", obrigatorio: true, descricao: "Título." }, { nome: "apoio", tipo: "texto", descricao: "Linha de apoio." }],
      exemplo: { titulo: "Menos", apoio: "O que o Getting Real ensina sobre começar." } },
    { nome: "frase", descricao: "Uma frase centralizada na altura do slide.", quandoUsar: "Cada ideia da fala.", campos: [{ nome: "frase", tipo: "texto", obrigatorio: true, descricao: "A frase." }],
      exemplo: { frase: "Para lançar, bastou cortar um item da lista." } },
    { nome: "palavra", descricao: "Uma palavra gigante e uma linha pequena.", quandoUsar: "Ponto de virada.", campos: [{ nome: "palavra", tipo: "texto", obrigatorio: true, descricao: "Uma ou duas palavras." }, { nome: "apoio", tipo: "texto", descricao: "Linha pequena abaixo." }],
      exemplo: { palavra: "Corte", apoio: "A metade que importa fica." } },
    { nome: "lista", descricao: "Título pequeno e itens grandes, sem marcador.", quandoUsar: "Poucos pontos.", campos: [{ nome: "titulo", tipo: "texto", descricao: "Título pequeno." }, { nome: "itens", tipo: "lista", porPagina: 4, obrigatorio: true, passos: true, descricao: "Itens. Entram um por vez." }],
      exemplo: { titulo: "Nesta semana", itens: ["Escreva o problema", "Reserve duas horas", "Mostre a dois clientes"] } },
    { nome: "imagem-cheia", descricao: "Imagem ocupando o slide inteiro, com legenda em faixa.", quandoUsar: "Foto ou captura que fala sozinha.", campos: [{ nome: "imagem", tipo: "imagem", obrigatorio: true, descricao: "Imagem ou vídeo: na pasta da apresentação, em assets/images ou em assets/videos." }, { nome: "legenda", tipo: "texto", descricao: "Legenda." }],
      exemplo: { imagem: "exemplo.svg", legenda: "A primeira versão, no dia do lançamento." } },
    { nome: "fim", descricao: "Mensagem final e endereço.", quandoUsar: "Último slide.", campos: [{ nome: "titulo", tipo: "texto", obrigatorio: true, descricao: "Mensagem final." }, { nome: "link", tipo: "texto", descricao: "Endereço." }],
      exemplo: { titulo: "Comece hoje", link: "promovaweb.com" } },
  ],
};
