/**
 * Layouts that belong to no theme and work in every one: whiteboard, full screen video,
 * embedded post (tweet), audio, web page (pagina) and full page screenshot (captura). They
 * draw on their own dark stage, so a deck in any theme can mix them in. `pagina` and
 * `captura` fill 100% of the slide in both ratios, under the camera corner of 16:9. The reader, the doctor, the schema and the skills read from here.
 */
import type { LayoutDef } from "./themes/tipos.ts";

export const layoutsUniversais: LayoutDef[] = [
  {
    nome: "lousa",
    descricao: "Quadro para desenhar ao vivo com a paleta do painel. Os traços ficam salvos no próprio slide, em anotacoes.",
    quandoUsar: "Explicar algo desenhando durante a apresentação.",
    campos: [
      { nome: "fundo", tipo: "texto", descricao: "preto (padrão, com brilho discreto em movimento), branco, quadro (verde de giz) ou escuro." },
      { nome: "titulo", tipo: "texto", descricao: "Título opcional no alto da lousa." },
      { nome: "lousa", tipo: "texto", descricao: "Só em projetos em Markdown anteriores à 0.5.0: arquivo SVG da lousa. No slidesfy.json, os traços ficam em anotacoes." },
    ],
    exemplo: { fundo: "preto", titulo: "Esboço da arquitetura" },
  },
  {
    nome: "video",
    descricao: "Vídeo em tela cheia, sobre fundo preto. Arquivo do projeto, link do YouTube ou link de um arquivo de vídeo.",
    quandoUsar: "Mostrar uma demonstração, um depoimento ou um trecho de vídeo inteiro na tela.",
    campos: [
      { nome: "video", tipo: "imagem", obrigatorio: true, descricao: "Arquivo (.mp4, .webm, .mov) em assets/videos, link do YouTube (youtube.com/watch, youtu.be, shorts) ou objeto com src, alt, legenda e credito." },
      { nome: "inicio", tipo: "numero", descricao: "Ponto inicial do vídeo, em segundos." },
      { nome: "legenda", tipo: "texto", descricao: "Linha discreta no rodapé, sobre o vídeo." },
    ],
    exemplo: { video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", legenda: "Demonstração do painel" },
  },
  {
    nome: "tweet",
    descricao: "Post do X (Twitter) no centro da tela, sobre fundo preto com movimento discreto.",
    quandoUsar: "Trazer uma frase, um anúncio ou uma discussão pública para a apresentação.",
    campos: [
      { nome: "tweet", tipo: "texto", obrigatorio: true, descricao: "Link do post, como `https://x.com/usuario/status/123`." },
      { nome: "legenda", tipo: "texto", descricao: "Linha discreta abaixo do post." },
    ],
    exemplo: { tweet: "https://x.com/promovaweb/status/1800000000000000000", legenda: "O anúncio da semana" },
  },
  {
    nome: "audio",
    descricao: "Áudio reproduzido na janela do público, com título e apoio sobre fundo escuro com movimento discreto.",
    quandoUsar: "Reproduzir um depoimento, um trecho de podcast ou uma gravação.",
    campos: [
      { nome: "audio", tipo: "imagem", obrigatorio: true, descricao: "Arquivo (.mp3, .wav, .ogg, .m4a) do projeto, link do áudio ou objeto com src e credito." },
      { nome: "titulo", tipo: "texto", obrigatorio: true, descricao: "O que o público está ouvindo." },
      { nome: "apoio", tipo: "texto", descricao: "Nome da pessoa ou fonte do áudio." },
    ],
    exemplo: { audio: "depoimento.mp3", titulo: "O primeiro cliente", apoio: "Depoimento gravado em março" },
  },
  {
    nome: "pagina",
    descricao: "Página da web ou HTML do projeto ocupando 100% do slide, de borda a borda, sem nenhum elemento do tema. Interativa na janela do público; no painel e nas miniaturas aparece um cartão com o endereço.",
    quandoUsar: "Comentar uma notícia, mostrar um site ou uma demonstração em HTML ao vivo.",
    campos: [
      { nome: "pagina", tipo: "texto", obrigatorio: true, descricao: "URL (https://…), arquivo HTML do projeto (procurado na pasta do projeto e em assets/pages, como demo/index.html) ou objeto com src, zoom (padrão 1) e legenda." },
      { nome: "captura", tipo: "imagem", descricao: "Captura de tela inteira mostrada com rolagem quando o site proíbe ser embutido ou não responde. Arquivo, URL ou objeto com src, alt, legenda e credito." },
      { nome: "fonte", tipo: "texto", descricao: "Endereço da notícia, mostrado no painel do apresentador." },
    ],
    exemplo: { pagina: "https://example.com/", captura: "noticia.png", fonte: "https://example.com/" },
  },
  {
    nome: "captura",
    descricao: "Captura de tela inteira de uma página: imagem alta na largura total do slide, que rola na vertical com a roda, o arrasto e as teclas ↑ ↓ PageUp PageDown Home End. A rolagem do painel aparece na janela do público.",
    quandoUsar: "Comentar uma notícia ou página longa a partir de uma imagem, sem depender da rede.",
    campos: [
      { nome: "captura", tipo: "imagem", obrigatorio: true, descricao: "Imagem da página inteira: arquivo do projeto, URL ou objeto com src, alt, legenda e credito." },
      { nome: "fonte", tipo: "texto", descricao: "Endereço da notícia, mostrado no painel do apresentador." },
    ],
    exemplo: { captura: "noticia.png", fonte: "https://example.com/noticia" },
  },
];

/** Universal layouts by name. */
export const universais: Record<string, LayoutDef> = Object.fromEntries(layoutsUniversais.map((l) => [l.nome, l]));

/** YouTube video id of a link, or null. */
export function idDoYoutube(endereco: string): string | null {
  const m = endereco.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/);
  return m ? m[1]! : null;
}

/** Post id of an X or Twitter link, or null. */
export function idDoTweet(endereco: string): string | null {
  return endereco.match(/(?:x|twitter)\.com\/[^/]+\/status(?:es)?\/(\d+)/)?.[1] ?? null;
}
