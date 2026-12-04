/**
 * Changelog theme: release videos of a software system. A release cover with the system logo,
 * version, date, channel and breaking changes, then the changes by type, the breaking changes,
 * the points of attention, the version timeline and the update command.
 */
import { tamanhos, type CampoDef, type TemaDef } from "../tipos.ts";

const titulo = (obrigatorio = false, descricao = "Título do slide."): CampoDef => ({ nome: "titulo", tipo: "texto", obrigatorio, descricao });

export const changelog: TemaDef = {
  id: "changelog", nome: "Changelog", proporcoes: ["16:9", "6:5"], tamanhos,
  descricao: "Tema para vídeos de changelog: uma release por vez, com versão, data, canal, breaking changes e linha do tempo das versões.",
  aparencia: "Fundo grafite quase preto com um brilho turquesa que se move devagar. A capa traz o logo do sistema num bloco claro, a versão em letras enormes, a data e os selos de canal e de breaking changes, com a linha do tempo das versões embaixo. Os slides internos mantêm uma faixa no topo com o logo, o sistema, a versão e o canal da release.",
  quandoUsar: [
    "Vídeo de changelog de uma versão de um sistema ou biblioteca.",
    "Resumo semanal com várias releases: um slide release abre cada sistema.",
    "Apresentação interna do que mudou numa versão antes de atualizar.",
  ],
  cuidados: [
    "Versão, data, canal e breaking changes vêm da release oficial ou do changelog do site, nunca de memória.",
    "Sem breaking change descrita na origem, use breaking 0 e não crie o slide breaking.",
    "O logo do sistema fica em assets/brand ou assets/images do projeto; não desenhe um logo de imitação.",
    "O rodapé mostra o logo da marca do projeto (marca.logo e marca.logo_escuro). Sem marca, mostra o logo da Promovaweb.",
    "Cada item de mudança diz o que muda no uso do sistema, em uma frase curta.",
  ],
  roteiro: [
    "Abra sempre com espera, a tela de espera com o logo no centro.",
    "Siga com release, com sistema, versao, data, canal, breaking e a linha do tempo das versões anteriores.",
    "Siga com resumo e depois um slide mudancas por tipo (novidades, melhorias, correcoes, seguranca, desempenho, remocoes). Lista maior que o limite da página vira página de continuação sozinha: não divida à mão.",
    "Abra cada parte do vídeo com um slide secao; o título dele vira o nome da parte na trilha.",
    "Quando breaking for maior que zero, use breaking logo depois do resumo, com o antes e o depois de cada mudança.",
    "Use atencao para os testes sugeridos e atualizar para o comando de atualização.",
    "Num resumo com vários sistemas, repita a sequência a partir de um novo slide release; a faixa do topo acompanha a release mais recente.",
    "Termine em encerramento, com o link do changelog completo.",
    "Num changelog com seções, cada seção vira um layout: Resumo vira resumo; Novidades, Melhorias e Correções viram um mudancas de cada tipo; Breaking changes vira breaking; Ponto de atenção vira atencao, com o teste sugerido em teste; o link da release vai para o encerramento.",
    "O canal sai da release: tag com -beta, -alpha ou -rc, ou release marcada como pre-release no GitHub, define o canal; sem marca, estavel.",
  ],
  layouts: [
    {
      nome: "espera",
      descricao: "Tela de espera: fundo preto com um gradiente de luz em movimento lento e o logo no centro.",
      quandoUsar: "Primeiro slide de todo vídeo ou apresentação, no ar enquanto a gravação ou a transmissão começa.",
      campos: [
        { nome: "logo", tipo: "imagem", descricao: "Logo no centro. Sem ele, vale o logo da marca do projeto (marca.logo_escuro ou marca.logo) e, sem marca, o da Promovaweb." },
        { nome: "texto", tipo: "texto", descricao: "Frase curta embaixo do logo, como Já vamos começar. Opcional." },
      ],
      exemplo: {},
    },
    {
      nome: "release",
      descricao: "Capa da release: logo do sistema, nome, versão enorme, data, selos de canal e de breaking changes e a linha do tempo das versões.",
      quandoUsar: "Primeiro slide de cada release.",
      campos: [
        { nome: "sistema", tipo: "texto", obrigatorio: true, descricao: "Nome do sistema, como aparece na release." },
        { nome: "versao", tipo: "texto", obrigatorio: true, descricao: "Versão, sem o v na frente (ex.: 2.4.0)." },
        { nome: "data", tipo: "texto", obrigatorio: true, descricao: "Data da release em AAAA-MM-DD. O slide escreve por extenso." },
        { nome: "canal", tipo: "texto", obrigatorio: true, descricao: "Canal da versão: estavel, beta, pre-release, rc, alpha, lts ou nightly." },
        { nome: "breaking", tipo: "numero", descricao: "Quantidade de breaking changes. 0 mostra o selo de versão sem breaking changes." },
        { nome: "logo", tipo: "imagem", descricao: "Logo do sistema: arquivo do projeto, URL ou objeto com src." },
        { nome: "resumo", tipo: "texto", descricao: "O que a versão traz, em uma frase." },
        { nome: "linha", tipo: "objetos", chaves: ["versao", "data", "canal"], descricao: "Versões anteriores na linha do tempo, da mais antiga para a mais nova. A versão do slide entra no fim, marcada." },
      ],
      exemplo: {
        sistema: "Orbit CLI", versao: "2.4.0", data: "2026-12-01", canal: "estavel", breaking: 2, logo: "assets/images/logo.svg",
        resumo: "Plugins assinados, modo offline e uma nova forma de configurar perfis.",
        linha: [{ versao: "2.2.0", data: "2026-10-02", canal: "estavel" }, { versao: "2.3.0", data: "2026-11-04", canal: "estavel" }, { versao: "2.4.0-beta.1", data: "2026-11-20", canal: "beta" }],
      },
    },
    {
      nome: "secao",
      descricao: "Abertura de uma parte da apresentação: o número da parte em letras enormes, o título da seção, uma frase de apoio e a trilha com todas as partes, a atual em destaque.",
      quandoUsar: "No começo de cada parte do vídeo, para o público saber onde está. Sem o campo parte, o título do slide abre a parte.",
      campos: [
        titulo(true, "Título da seção. Sem o campo parte, também vira o nome da parte na trilha."),
        { nome: "numero", tipo: "texto", descricao: "Número mostrado em destaque. Sem ele, vale a posição da parte (01, 02...)." },
        { nome: "apoio", tipo: "texto", descricao: "O que a seção cobre, em uma frase." },
      ],
      exemplo: { titulo: "O que mudou", apoio: "As novidades, as melhorias e as correções da 2.4.0." },
    },
    {
      nome: "resumo",
      rotulo: "Resumo",
      descricao: "Texto do resumo da versão e números de mudanças por tipo em cartões.",
      quandoUsar: "Logo depois da capa, para dizer o tamanho da versão.",
      campos: [
        titulo(),
        { nome: "texto", tipo: "texto", obrigatorio: true, descricao: "Resumo da versão em até três frases." },
        { nome: "numeros", tipo: "objetos", chaves: ["valor", "rotulo"], descricao: "Até quatro números da versão, cada um com valor e rotulo (ex.: 4 novidades)." },
      ],
      exemplo: {
        titulo: "O que mudou na 2.4.0",
        texto: "A versão traz plugins assinados e um modo offline para trabalhar sem rede. Perfis passam a ficar num arquivo próprio.",
        numeros: [{ valor: "4", rotulo: "novidades" }, { valor: "6", rotulo: "melhorias" }, { valor: "9", rotulo: "correções" }, { valor: "2", rotulo: "breaking changes" }],
      },
    },
    {
      nome: "mudancas",
      descricao: "Mudanças de um tipo numa linha do tempo vertical, com a cor e o ícone do tipo. Os itens entram um por vez.",
      quandoUsar: "Um slide por tipo de mudança: novidades, melhorias, correções, segurança, desempenho ou remoções.",
      campos: [
        { nome: "tipo", tipo: "texto", obrigatorio: true, descricao: "Tipo das mudanças: novidades, melhorias, correcoes, seguranca, desempenho ou remocoes." },
        titulo(false, "Título do slide. Sem ele, vale o nome do tipo."),
        { nome: "itens", tipo: "objetos", obrigatorio: true, passos: true, chaves: ["titulo", "texto"], porPagina: { "16:9": 4, "6:5": 4 }, descricao: "Mudanças, cada uma com titulo curto e texto de uma frase." },
      ],
      exemplo: {
        tipo: "novidades",
        itens: [
          { titulo: "Plugins assinados", texto: "O CLI confere a assinatura de cada plugin antes de carregar." },
          { titulo: "Modo offline", texto: "orbit --offline usa o cache local e não chama a rede." },
          { titulo: "Perfis em arquivo", texto: "Cada perfil fica em profiles.toml, separado da configuração." },
        ],
      },
    },
    {
      nome: "breaking",
      rotulo: "Breaking changes",
      descricao: "Faixa de aviso e, para cada breaking change, o que era e como fica, lado a lado.",
      quandoUsar: "Quando a versão quebra compatibilidade. Logo depois do resumo.",
      campos: [
        titulo(false, "Título do slide. Sem ele, vale Breaking changes."),
        { nome: "itens", tipo: "objetos", obrigatorio: true, passos: true, chaves: ["titulo", "antes", "depois"], porPagina: { "16:9": 2, "6:5": 3 }, descricao: "Breaking changes, cada uma com titulo, antes e depois (comando, chave ou comportamento)." },
      ],
      exemplo: {
        titulo: "Duas mudanças pedem ajuste",
        itens: [
          { titulo: "Perfis saem do config.toml", antes: "[profiles.dev] em config.toml", depois: "profiles.toml na mesma pasta" },
          { titulo: "Flag renomeada", antes: "orbit sync --force", depois: "orbit sync --overwrite" },
        ],
      },
    },
    {
      nome: "atencao",
      rotulo: "Ponto de atenção",
      descricao: "Cartões com o que conferir depois de atualizar e o teste sugerido de cada um.",
      quandoUsar: "Antes do comando de atualização, quando há algo para testar.",
      campos: [
        titulo(),
        { nome: "itens", tipo: "objetos", obrigatorio: true, passos: true, chaves: ["titulo", "texto", "teste"], porPagina: { "16:9": 2, "6:5": 3 }, descricao: "Pontos, cada um com titulo, texto e teste sugerido." },
      ],
      exemplo: {
        titulo: "Confira depois de atualizar",
        itens: [
          { titulo: "Automações com --force", texto: "Scripts antigos param com a flag removida.", teste: "Rode o script de deploy em modo de ensaio." },
          { titulo: "Plugins sem assinatura", texto: "Plugins locais deixam de carregar por padrão.", teste: "orbit plugins list --verify" },
        ],
      },
    },
    {
      nome: "linha-do-tempo",
      rotulo: "Linha do tempo",
      descricao: "Linha do tempo horizontal das versões, com data, canal e destaque de cada uma. A versão atual fica marcada.",
      quandoUsar: "Para mostrar o caminho até a versão, ou fechar um resumo de várias releases.",
      campos: [
        titulo(),
        { nome: "versoes", tipo: "objetos", obrigatorio: true, passos: true, chaves: ["versao", "data", "canal", "destaque", "atual"], porPagina: 5, descricao: "Versões, da mais antiga para a mais nova: versao, data (AAAA-MM-DD), canal, destaque em poucas palavras e atual: sim na versão do vídeo." },
      ],
      exemplo: {
        titulo: "Do 2.2 ao 2.4",
        versoes: [
          { versao: "2.2.0", data: "2026-10-02", canal: "estavel", destaque: "Sincronização em lote" },
          { versao: "2.3.0", data: "2026-11-04", canal: "estavel", destaque: "Login por navegador" },
          { versao: "2.4.0-beta.1", data: "2026-11-20", canal: "beta", destaque: "Plugins assinados" },
          { versao: "2.4.0", data: "2026-12-01", canal: "estavel", destaque: "Modo offline", atual: "sim" },
        ],
      },
    },
    {
      nome: "atualizar",
      rotulo: "Como atualizar",
      descricao: "Janela de terminal com o comando de atualização e uma observação.",
      quandoUsar: "Para mostrar como instalar ou atualizar a versão.",
      campos: [
        titulo(),
        { nome: "comando", tipo: "codigo", obrigatorio: true, descricao: "Comando de instalação ou atualização, uma linha por comando." },
        { nome: "observacao", tipo: "texto", descricao: "Requisito ou cuidado, em uma frase." },
      ],
      exemplo: { titulo: "Atualize pelo gerenciador", comando: "npm install -g orbit-cli@2.4.0\norbit --version", observacao: "Requer Node.js 20 ou mais novo." },
    },
    {
      nome: "encerramento",
      descricao: "Fechamento com o link do changelog completo e o QR code desse endereço, gerado na hora.",
      quandoUsar: "Último slide.",
      campos: [
        titulo(true),
        { nome: "apoio", tipo: "texto", descricao: "O que a pessoa encontra no link." },
        { nome: "link", tipo: "texto", obrigatorio: true, descricao: "Endereço do changelog completo ou da release." },
        { nome: "qr", tipo: "texto", descricao: "Endereço do QR code. Sem ele, o QR code usa o link." },
      ],
      exemplo: { titulo: "O changelog completo está no site", apoio: "Todas as versões, com notas e links das releases.", link: "promovaweb.com/changelog/" },
    },
  ],
};
