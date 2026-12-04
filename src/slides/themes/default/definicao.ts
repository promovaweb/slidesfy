/** Definição dos temas padrão, escuro e lousa. Os três compartilham os mesmos layouts e mudam a aparência. */
import { tamanhos, type LayoutDef, type TemaDef } from "../tipos.ts";

const titulo = { nome: "titulo", tipo: "texto", obrigatorio: true, descricao: "Frase principal do slide, escrita como afirmação." } as const;
const apoio = { nome: "apoio", tipo: "texto", descricao: "Frase que completa o título." } as const;
const itens = { nome: "itens", tipo: "lista", obrigatorio: true, passos: true, descricao: "Frases paralelas. Entram uma por vez a cada avanço." } as const;

export const layoutsPadrao: LayoutDef[] = [
  { nome: "capa", descricao: "Abertura em fundo petróleo, com a etiqueta da apresentação acima do título.", quandoUsar: "Primeiro slide da apresentação.", campos: [titulo, apoio],
    exemplo: { titulo: "Comece o seu sistema com o que você tem hoje", apoio: "Aula 1 do curso." } },
  { nome: "parte", descricao: "Abertura de parte em fundo profundo, com o número da parte e o total.", quandoUsar: "Começo de cada bloco. Use junto com o campo geral parte.", campos: [titulo, apoio],
    exemplo: { parte: "Comecei com pouco", titulo: "Comecei com pouco", apoio: "Duas histórias e uma mudança a seu favor." } },
  { nome: "ideia", descricao: "Linha turquesa, título grande e uma frase de apoio.", quandoUsar: "Uma afirmação que pede atenção.", campos: [titulo, apoio],
    exemplo: { titulo: "O livro é de 2006 e ficou mais útil com a IA", apoio: "O trabalho difícil passou a ser escolher o problema." } },
  { nome: "citacao", descricao: "Aspas grandes e a passagem em branco sobre fundo profundo.", quandoUsar: "Passagem de livro ou fala de terceiro, com fonte real.",
    campos: [{ nome: "citacao", tipo: "texto", obrigatorio: true, descricao: "Texto exato da passagem." }, { nome: "fonte", tipo: "texto", obrigatorio: true, descricao: "Obra e trecho, separados por vírgula." }],
    exemplo: { citacao: "Menos massa, menos software, menos funcionalidades.", fonte: "Getting Real, Introdução" } },
  { nome: "numero", descricao: "Número em Display turquesa com a legenda ao lado.", quandoUsar: "Um dado que resume o argumento.",
    campos: [{ nome: "numero", tipo: "texto", obrigatorio: true, descricao: "Algarismos ou palavras." }, { nome: "legenda", tipo: "texto", obrigatorio: true, descricao: "O que o número mede." }],
    exemplo: { numero: "noventa dias", legenda: "O prazo para ter alguma coisa real nas mãos." } },
  { nome: "historia", rotulo: "História", descricao: "Título à esquerda e um cartão com a cena e a lição.", quandoUsar: "Um caso real.",
    campos: [titulo, { nome: "cena", tipo: "texto", obrigatorio: true, descricao: "O que aconteceu." }, { nome: "licao", tipo: "texto", obrigatorio: true, descricao: "O que o caso mostra." }],
    exemplo: { titulo: "Montei a empresa sozinho, com uma webcam simples", cena: "Fiquei um ano inteiro sozinho na empresa.", licao: "Quis saber primeiro se o negócio daria certo." } },
  { nome: "comparacao", descricao: "Título e dois cartões lado a lado.", quandoUsar: "Diferença entre duas coisas.",
    campos: [titulo, { nome: "esquerda", tipo: "lista", obrigatorio: true, descricao: "Dois itens: o nome do lado e a frase." }, { nome: "direita", tipo: "lista", obrigatorio: true, descricao: "Dois itens: o nome do lado e a frase." }],
    exemplo: { titulo: "Escrever código deixou de ser a barreira", esquerda: ["Antes", "Cada recurso custava duas semanas."], direita: ["Hoje", "O agente faz em duas horas."] } },
  { nome: "pratica", rotulo: "Prática", descricao: "Etiqueta em destaque, título e itens numerados.", quandoUsar: "Passos, regras ou tarefas em ordem.", campos: [titulo, { ...itens, porPagina: 5 }],
    exemplo: { titulo: "Três tarefas para a semana", itens: ["Escreva o problema", "Reserve duas horas por dia", "Mostre a ideia a dois clientes"] } },
  { nome: "lista", descricao: "Título e itens com marcador turquesa.", quandoUsar: "Lista sem ordem.", campos: [titulo, { ...itens, porPagina: 5 }],
    exemplo: { rotulo: "Resumo", titulo: "O que levar desta aula", itens: ["Comece pequeno", "Corte a lista", "Mostre cedo"] } },
  { nome: "aplicativo", rotulo: "No aplicativo próprio", descricao: "Lista com faixa turquesa na borda esquerda.", quandoUsar: "Primeira de um par de listas.", campos: [titulo, { ...itens, porPagina: 4 }],
    exemplo: { titulo: "No aplicativo próprio, comece pelo problema", itens: ["Escreva o problema", "Escolha o cliente"] } },
  { nome: "software-house", rotulo: "Na software house", descricao: "Lista com faixa petróleo na borda esquerda.", quandoUsar: "Segunda de um par de listas.", campos: [titulo, { ...itens, porPagina: 4 }],
    exemplo: { titulo: "Na software house, o corte entra na proposta", itens: ["Prazo fixo", "Escopo ajustável"] } },
  { nome: "plano", rotulo: "Plano", descricao: "Lista com marcador na cor de destaque.", quandoUsar: "O que uma oferta inclui.", campos: [titulo, { ...itens, porPagina: 5 }],
    exemplo: { titulo: "O que acompanha o plano", itens: ["Um encontro por dia útil", "Uma consultoria individual"] } },
  { nome: "perguntas", rotulo: "Perguntas", descricao: "Fundo branco e perguntas com números grandes.", quandoUsar: "Perguntas para a turma.", campos: [titulo, { ...itens, porPagina: 4 }],
    exemplo: { titulo: "Escreva agora, no chat", itens: ["Qual sistema você quer montar?", "Qual problema ele resolve?"] } },
  { nome: "caminho", rotulo: "O percurso", descricao: "Grade de duas colunas com itens numerados, todos juntos.", quandoUsar: "Visão do percurso.",
    campos: [titulo, { nome: "itens", tipo: "lista", obrigatorio: true, porPagina: 8, descricao: "Etapas do percurso." }, { nome: "inicio", tipo: "numero", descricao: "Primeiro número da lista." }],
    exemplo: { titulo: "As quatro primeiras aulas", inicio: 1, itens: ["Comece com o que tem", "O problema que você conhece", "Pouco tempo a seu favor", "O cliente certo"] } },
  { nome: "texto", descricao: "Título e texto livre em Markdown.", quandoUsar: "Conteúdo que não cabe nos outros layouts.", corpo: true, campos: [titulo],
    exemplo: { titulo: "Como os encontros funcionam" }, exemploDeCorpo: "Leia o capítulo antes do encontro.\n\n- Responda às perguntas por escrito\n- Leve **uma** dúvida" },
  { nome: "imagem", descricao: "Título à esquerda e imagem à direita, com legenda.", quandoUsar: "Foto, captura de tela ou diagrama.",
    campos: [titulo, { nome: "imagem", tipo: "imagem", obrigatorio: true, descricao: "Imagem ou vídeo: na pasta da apresentação, em assets/images ou em assets/videos." }, { nome: "legenda", tipo: "texto", descricao: "Legenda da imagem." }],
    exemplo: { titulo: "A primeira tela do sistema", imagem: "exemplo.svg", legenda: "Versão mostrada ao primeiro cliente." } },
  { nome: "proximo", rotulo: "Próximo encontro", descricao: "Fecho em fundo petróleo.", quandoUsar: "Gancho para o encontro seguinte.", campos: [titulo, apoio],
    exemplo: { titulo: "Próximo: comece pelo problema que você conhece", apoio: "Leia o capítulo 2." } },
  { nome: "convite", rotulo: "Convite", descricao: "Fecho em fundo petróleo com o endereço em destaque.", quandoUsar: "Chamada para ação com endereço.",
    campos: [titulo, apoio, { nome: "link", tipo: "texto", descricao: "Endereço mostrado em uma pílula." }],
    exemplo: { titulo: "O seu sistema começa nesta semana", apoio: "Veja como entrar na turma.", link: "promovaweb.com/planos/founders" } },
];

const roteiro = [
  "Abra com capa e feche com proximo ou convite.",
  "Divida em três a cinco partes, cada uma aberta por um slide parte com o campo geral parte.",
  "Depois de uma historia, tire a conclusão com ideia, numero ou comparacao.",
  "Inclua pelo menos um slide de perguntas ou pratica para a turma agir.",
];

export const defaultTheme: TemaDef = {
  id: "default", nome: "Default", proporcoes: ["16:9", "6:5"], tamanhos,
  descricao: "Tema de aula da Promovaweb, claro, com capa e aberturas escuras.",
  aparencia: "Fundo quase branco, títulos em petróleo e destaques em turquesa. Capa, fecho, citação, número e abertura de parte ficam em fundo escuro. Manrope nos títulos e Inter no texto. Trilha de partes no alto de cada slide.",
  quandoUsar: ["Aula ao vivo com compartilhamento de tela.", "Sala clara ou projetor fraco.", "Material que também vira PDF.", "Apresentação institucional da marca."],
  cuidados: ["Intercale slides escuros (parte, citacao, numero) para a tela não ficar clara por muitos slides seguidos.", "Evite cor de destaque muito clara no slidesfy.json, porque ela some no fundo claro."],
  roteiro, layouts: layoutsPadrao,
};

export const dark: TemaDef = {
  ...defaultTheme, id: "dark", nome: "Dark",
  descricao: "Os mesmos layouts do tema default, com todos os slides em fundo escuro.",
  aparencia: "Fundo profundo em todos os slides, títulos brancos, cartões em petróleo e destaques em turquesa. Na comparação, o lado de destaque fica turquesa.",
  quandoUsar: ["Palco, auditório ou sala escura.", "Gravação de vídeo com o apresentador sobreposto ao slide.", "Transmissão à noite e eventos."],
  cuidados: ["Projetor fraco em sala clara lava o fundo escuro.", "Para PDF impresso, gere com o tema padrão.", "Sem alternância de claro e escuro, declare as partes para a estrutura aparecer na trilha."],
};

export const chalkboard: TemaDef = {
  ...defaultTheme, id: "chalkboard", nome: "Chalkboard",
  descricao: "Os mesmos layouts do tema default, desenhados como um quadro de giz.",
  aparencia: "Quadro verde com moldura de madeira, títulos em Caveat Brush e texto em Patrick Hand. Cartões, linhas e formas em traço de giz, com giz amarelo, rosa e azul nos destaques.",
  quandoUsar: ["Aula com clima de sala de aula ou oficina.", "Conteúdo didático para iniciantes.", "Revisão, exercício em grupo e aula especial."],
  cuidados: ["A letra manuscrita pede frases curtas.", "Não use em apresentação institucional ou comercial.", "Endereços e números longos perdem leitura em letra manuscrita.", "As fontes manuscritas não fazem parte da marca."],
};
