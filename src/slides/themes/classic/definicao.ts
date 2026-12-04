import { tamanhos, type TemaDef } from "../tipos.ts";
const titulo = { nome: "titulo", tipo: "texto", obrigatorio: true, descricao: "Título do slide." } as const;
export const classic: TemaDef = {
  id: "classic", nome: "Classic", proporcoes: ["6:5", "16:9"], tamanhos,
  descricao: "Tema claro em 6:5, no formato tradicional de título e conteúdo.",
  aparencia: "fundo claro, faixa de título no alto com fio turquesa, texto em Inter e títulos em Manrope. Rodapé com o logo do projeto.",
  quandoUsar: ["Apresentação em tela compacta.", "Sala de aula e treinamento presencial.", "Material que vai ser impresso em folha."],
  cuidados: ["A tela é mais estreita: prefira listas a frases longas lado a lado.", "Use duas-colunas só com textos curtos em cada lado.", "Em tela 16:9, o slide aparece com faixas nas laterais."],
  roteiro: ["Abra com capa.", "Use texto e lista como base, com imagem e citacao para variar.", "Feche com encerramento."],
  layouts: [
    { nome: "capa", descricao: "Título centralizado à esquerda sobre faixa petróleo.", quandoUsar: "Primeiro slide.", campos: [titulo, { nome: "apoio", tipo: "texto", descricao: "Subtítulo." }, { nome: "autor", tipo: "texto", descricao: "Autor ou data." }],
      exemplo: { titulo: "Introdução ao n8n", apoio: "Automação para iniciantes.", autor: "Promovaweb" } },
    { nome: "texto", descricao: "Título no alto e texto em Markdown.", quandoUsar: "Explicação em parágrafos ou tópicos livres.", corpo: true, campos: [titulo],
      exemplo: { titulo: "O que é um fluxo" }, exemploDeCorpo: "Um fluxo liga um **gatilho** a uma sequência de ações.\n\n- O gatilho inicia\n- Os Nodes executam\n- O resultado é gravado" },
    { nome: "lista", descricao: "Título no alto e itens com marcador.", quandoUsar: "Tópicos da aula.", campos: [titulo, { nome: "itens", tipo: "lista", porPagina: 7, obrigatorio: true, passos: true, descricao: "Tópicos. Entram um por vez." }],
      exemplo: { titulo: "O que você vai aprender", itens: ["Criar um fluxo", "Ligar um gatilho", "Tratar um erro"] } },
    { nome: "duas-colunas", descricao: "Título e duas colunas com subtítulo e itens.", quandoUsar: "Comparação ou dois grupos.", campos: [titulo, { nome: "esquerda", tipo: "lista", obrigatorio: true, descricao: "Primeiro item é o subtítulo. Os demais são tópicos." }, { nome: "direita", tipo: "lista", obrigatorio: true, descricao: "Primeiro item é o subtítulo. Os demais são tópicos." }],
      exemplo: { titulo: "Nuvem ou servidor próprio", esquerda: ["Nuvem", "Começa em minutos", "Custo por execução"], direita: ["Servidor próprio", "Controle dos dados", "Custo fixo"] } },
    { nome: "imagem", descricao: "Título no alto e imagem ocupando a área central.", quandoUsar: "Captura de tela ou diagrama.", campos: [titulo, { nome: "imagem", tipo: "imagem", obrigatorio: true, descricao: "Imagem ou vídeo: na pasta da apresentação, em assets/images ou em assets/videos." }, { nome: "legenda", tipo: "texto", descricao: "Legenda." }],
      exemplo: { titulo: "A tela do editor", imagem: "exemplo.svg", legenda: "Nodes ligados da esquerda para a direita." } },
    { nome: "citacao", descricao: "Citação centralizada com aspas turquesa.", quandoUsar: "Frase de terceiro, com fonte.", campos: [{ nome: "citacao", tipo: "texto", obrigatorio: true, descricao: "Texto exato." }, { nome: "fonte", tipo: "texto", descricao: "Autor ou obra." }],
      exemplo: { citacao: "Automatize a tarefa que você já fez à mão três vezes.", fonte: "Regra da aula" } },
    { nome: "encerramento", descricao: "Faixa petróleo com a mensagem final e o endereço.", quandoUsar: "Último slide.", campos: [titulo, { nome: "apoio", tipo: "texto", descricao: "Frase final." }, { nome: "link", tipo: "texto", descricao: "Endereço." }],
      exemplo: { titulo: "Obrigado", apoio: "Na próxima aula, o primeiro fluxo.", link: "promovaweb.com" } },
  ],
};
