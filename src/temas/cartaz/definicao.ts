import type { TemaDef } from "../tipos.ts";
export const cartaz: TemaDef = {
  id: "cartaz", nome: "Cartaz", proporcao: "4:3", largura: 1440, altura: 1080,
  descricao: "Tema em 4:3 com tipografia enorme e blocos de cor, como um cartaz.",
  aparencia: "Proporção 4:3, fundos inteiros em petróleo, turquesa ou claro, alternados pelo layout. Uma frase ou um número ocupa quase o slide inteiro, em Manrope 800.",
  quandoUsar: ["Abertura de evento e palestra curta.", "Vinheta entre blocos de uma aula.", "Slides para rede social em 4:3."],
  cuidados: ["Cada slide leva uma frase só.", "Não use para conteúdo que precisa de leitura detalhada.", "O campo fundo aceita petroleo, turquesa ou claro."],
  roteiro: ["Abra com capa.", "Encadeie frase, numero e pergunta, trocando o fundo a cada slide.", "Use lista no máximo uma vez e feche com fim."],
  layouts: [
    { nome: "capa", descricao: "Título gigante sobre petróleo, com círculo turquesa.", quandoUsar: "Primeiro slide.", campos: [{ nome: "titulo", tipo: "texto", obrigatorio: true, descricao: "Título." }, { nome: "apoio", tipo: "texto", descricao: "Linha de apoio." }],
      exemplo: { titulo: "Comece pequeno", apoio: "Aula aberta da Promovaweb." } },
    { nome: "frase", descricao: "Uma frase ocupando o slide.", quandoUsar: "Afirmação forte.", campos: [{ nome: "frase", tipo: "texto", obrigatorio: true, descricao: "A frase." }, { nome: "fundo", tipo: "texto", descricao: "petroleo, turquesa ou claro." }],
      exemplo: { frase: "O não você já tem, então conquiste o sim.", fundo: "turquesa" } },
    { nome: "numero", descricao: "Número gigante com legenda embaixo.", quandoUsar: "Um dado.", campos: [{ nome: "numero", tipo: "texto", obrigatorio: true, descricao: "O número." }, { nome: "legenda", tipo: "texto", obrigatorio: true, descricao: "O que ele mede." }, { nome: "fundo", tipo: "texto", descricao: "petroleo, turquesa ou claro." }],
      exemplo: { numero: "90", legenda: "dias para a primeira versão no ar", fundo: "claro" } },
    { nome: "lista", descricao: "Título e itens grandes, numerados.", quandoUsar: "Três ou quatro pontos.", campos: [{ nome: "titulo", tipo: "texto", obrigatorio: true, descricao: "Título." }, { nome: "itens", tipo: "lista", obrigatorio: true, passos: true, descricao: "Itens. Entram um por vez." }, { nome: "fundo", tipo: "texto", descricao: "petroleo, turquesa ou claro." }],
      exemplo: { titulo: "Nesta semana", itens: ["Escreva o problema", "Reserve duas horas", "Mostre a dois clientes"] } },
    { nome: "pergunta", descricao: "Pergunta gigante com ponto de interrogação ao fundo.", quandoUsar: "Chamar a turma a responder.", campos: [{ nome: "pergunta", tipo: "texto", obrigatorio: true, descricao: "A pergunta." }, { nome: "apoio", tipo: "texto", descricao: "Como responder." }, { nome: "fundo", tipo: "texto", descricao: "petroleo, turquesa ou claro." }],
      exemplo: { pergunta: "Qual sistema você quer montar?", apoio: "Responda no chat, em duas frases." } },
    { nome: "fim", descricao: "Mensagem final e endereço.", quandoUsar: "Último slide.", campos: [{ nome: "titulo", tipo: "texto", obrigatorio: true, descricao: "Mensagem final." }, { nome: "link", tipo: "texto", descricao: "Endereço." }],
      exemplo: { titulo: "Até a próxima aula", link: "promovaweb.com" } },
  ],
};
