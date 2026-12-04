import { tamanhos, type TemaDef } from "../tipos.ts";
const titulo = { nome: "titulo", tipo: "texto", obrigatorio: true, descricao: "Título do slide." } as const;
export const pitch: TemaDef = {
  id: "pitch", nome: "Pitch", proporcoes: ["16:9", "6:5"], tamanhos,
  descricao: "Tema de apresentação comercial, do problema à chamada para ação.",
  aparencia: "Painel petróleo à esquerda com o título e área clara à direita com o conteúdo. Cartões brancos para benefícios, depoimento em destaque e pílula turquesa na chamada.",
  quandoUsar: ["Apresentação de um plano, de um curso ou de um serviço.", "Proposta para cliente.", "Aula aberta que termina em convite."],
  cuidados: ["Depoimento só com texto e autoria reais.", "Não escreva preço sem a confirmação da pessoa responsável pela oferta.", "Cada benefício descreve o que o cliente passa a conseguir."],
  roteiro: ["Siga a ordem capa, problema, solucao, beneficios, prova, plano e chamada.", "Repita beneficios ou prova quando houver mais material.", "Termine sempre em chamada, com uma ação só."],
  layouts: [
    { nome: "capa", descricao: "Título grande sobre petróleo com círculo turquesa.", quandoUsar: "Primeiro slide.", campos: [titulo, { nome: "apoio", tipo: "texto", descricao: "Promessa em uma frase." }],
      exemplo: { titulo: "O Plano Founders", apoio: "Doze meses ao lado do seu projeto." } },
    { nome: "problema", rotulo: "O problema", descricao: "Painel com o título e lista de dores à direita.", quandoUsar: "Situação atual do público.", campos: [titulo, { nome: "itens", tipo: "lista", porPagina: 4, obrigatorio: true, passos: true, descricao: "Dores, uma por item." }],
      exemplo: { titulo: "O sistema fica pronto e não sai", itens: ["A lista de ajustes não acaba", "Nenhum cliente viu a tela", "O preço ainda não existe"] } },
    { nome: "solucao", rotulo: "A solução", descricao: "Painel com o título e a explicação à direita, com imagem opcional.", quandoUsar: "Como a oferta resolve.", campos: [titulo, { nome: "apoio", tipo: "texto", obrigatorio: true, descricao: "Explicação." }, { nome: "imagem", tipo: "imagem", descricao: "Imagem ou vídeo opcional: na pasta da apresentação, em assets/images ou em assets/videos." }],
      exemplo: { titulo: "Um encontro por dia útil", apoio: "Você traz o projeto e sai com a próxima tarefa definida." } },
    { nome: "beneficios", descricao: "Título e cartões em grade.", quandoUsar: "O que o cliente ganha.", campos: [titulo, { nome: "cartoes", tipo: "objetos", porPagina: 4, obrigatorio: true, chaves: ["titulo", "texto"], descricao: "Cada cartão traz titulo e texto." }],
      exemplo: { titulo: "O que você passa a ter", cartoes: [{ titulo: "Direção", texto: "Uma próxima tarefa a cada encontro." }, { titulo: "Companhia", texto: "Uma turma construindo junto." }, { titulo: "Revisão", texto: "Outros olhos sobre o seu sistema." }] } },
    { nome: "prova", descricao: "Depoimento em destaque com autoria.", quandoUsar: "Fala real de cliente ou aluno.", campos: [{ nome: "depoimento", tipo: "texto", obrigatorio: true, descricao: "Texto exato." }, { nome: "autor", tipo: "texto", obrigatorio: true, descricao: "Nome do autor." }, { nome: "cargo", tipo: "texto", descricao: "Papel ou empresa." }],
      exemplo: { depoimento: "Texto exato do depoimento recebido.", autor: "Nome do autor", cargo: "Papel ou empresa" } },
    { nome: "plano", rotulo: "O que está incluído", descricao: "Lista de inclusões com marcas de conferência.", quandoUsar: "Conteúdo da oferta.", campos: [titulo, { nome: "itens", tipo: "lista", porPagina: 6, obrigatorio: true, passos: true, descricao: "Inclusões." }, { nome: "observacao", tipo: "texto", descricao: "Condição ou prazo." }],
      exemplo: { titulo: "Doze meses de plano", itens: ["Encontro por dia útil", "Consultoria individual", "Formação Vibe Coding"], observacao: "Entrada a qualquer momento." } },
    { nome: "chamada", descricao: "Chamada para ação com o endereço em pílula turquesa.", quandoUsar: "Último slide.", campos: [titulo, { nome: "apoio", tipo: "texto", descricao: "O que acontece depois." }, { nome: "link", tipo: "texto", obrigatorio: true, descricao: "Endereço da ação." }],
      exemplo: { titulo: "Traga o seu sistema", apoio: "Fale com a equipe e veja como entrar.", link: "promovaweb.com/planos/founders" } },
  ],
};
