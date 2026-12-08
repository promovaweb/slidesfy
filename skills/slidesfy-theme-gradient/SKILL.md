---
name: slidesfy-theme-gradient
description: "Escreve slides no tema Gradient do Slidesfy, o framework de slides da Promovaweb, no slidesfy.json do projeto. Os mesmos layouts do tema default, com luz de fim de tarde em malha de cor e cartões de vidro. Use quando o slidesfy.json trouxer tema gradient, quando a pessoa pedir slides no tema Gradient, ou quando pedir para converter um texto para a estrutura deste tema. Proporções 16:9 e 6:5. Layouts capa, parte, ideia, citacao, numero, historia, comparacao, pratica, lista, aplicativo, software-house, plano, perguntas, caminho, texto, imagem, proximo, convite, além dos universais lousa, video, tweet, audio, pagina e captura. Traz o modelo completo em modelo.json."
---

# Slidesfy: tema Gradient

Esta skill traz a estrutura do tema `gradient` no `slidesfy.json`, o arquivo único do projeto. Cada tema tem os seus layouts e os seus campos. Um slide escrito para outro tema precisa ser convertido para os layouts daqui.

O arquivo [modelo.json](modelo.json) é um projeto completo neste tema, com todos os layouts, todos os campos e os layouts universais. Comece por ele: copie para `slidesfy.json`, troque o conteúdo e apague os slides que não servem.

Esta skill e o modelo são gerados por `bun run themes:generate` a partir de `src/slides/themes/`. Para mudar a estrutura, altere a definição do tema e gere de novo.

## O tema

| Item | Valor |
| --- | --- |
| Identificador | `gradient` |
| Proporções | 16:9 (1920 × 1080) e 6:5 (1296 × 1080). Padrão 16:9. |
| Layouts | 18, mais os universais `lousa`, `video`, `tweet`, `audio`, `pagina` e `captura` |

Fundo branco quente com três manchas de luz desfocadas, em coral, âmbar e verde-água. Capa, parte, citação, número e fecho levam a mesma malha sobre um vinho profundo. Cartões translúcidos com desfoque do fundo e cantos de 44 px, linha de destaque em pílula de coral para âmbar e link em pílula cheia. Bricolage Grotesque nos títulos e Inter no texto.

## Quando usar

- Lançamento, aula aberta e evento com clima leve.
- Conteúdo de produto, marketing e criatividade.
- Gravação para redes sociais e vídeo curto.
- Apresentação que precisa parecer atual sem perder leitura.

## Estrutura do arquivo

O projeto é a pasta com o `slidesfy.json` e a pasta `assets/` (`brand/`, `images/`, `videos/`). O JSON traz as configurações no topo e os slides em `slides`, na ordem da apresentação:

```json
{
  "$schema": "https://raw.githubusercontent.com/promovaweb/slidesfy/main/schema/slidesfy.schema.json",
  "versao": 1,
  "titulo": "Título da apresentação",
  "etiqueta": "Encontro 01",
  "tema": "gradient",
  "duracao_minutos": 40,
  "camera": "direita",
  "slides": [
    {
      "layout": "capa",
      "titulo": "Comece o seu sistema com o que você tem hoje",
      "apoio": "Aula 1 do curso.",
      "fala": "O que o apresentador faz neste slide."
    }
  ]
}
```

O tema de um slide vem do campo `tema` do próprio slide e, sem ele, do `tema` do projeto. Um projeto pode misturar temas: escreva cada slide na estrutura do tema dele e carregue a skill daquele tema. Valide o arquivo com `slidesfy schema` (JSON Schema) e `slidesfy doctor`.

A chave `proporcao` no projeto escolhe o formato padrão dos slides. A mesma chave em um slide fixa o formato dele. Você também pode trocar a proporção do projeto no painel.

## Como customizar este tema

No `slidesfy.json`, use `estilo.cores` e `estilo.fontes` para a apresentação inteira. Use `estilo.temas` para trocar valores em um tema específico.

Em `capa` e `convite`, troque `fundo-inverso`, `titulo-inverso` e `grafismo-primario`. Em `citacao` e `parte`, use `fundo-profundo`. O `fundo` aparece nas páginas claras, como `ideia`, ou nas páginas corridas de um tema escuro. `acento-forte`, `aviso` e `info` são as três luzes da malha de cor. `superficie` e `borda` mudam o vidro dos cartões. Em `numero`, o número leva o degradê de `acento-forte` para `aviso`.

| Cor | Padrão do tema | Onde aparece |
| --- | --- | --- |
| `fundo` | `#FFF8F1` | Fundo principal do slide. |
| `fundo-inverso` | `#2A1420` | Fundo das variações de alto contraste, como capas escuras. |
| `fundo-profundo` | `#1C0B15` | Fundo mais escuro, como em citações e aberturas de parte. |
| `fundo-alternativo` | `#FFFCF8` | Fundo secundário, como no slide de perguntas. |
| `superficie` | `rgba(255,255,255,.55)` | Cartões, blocos e superfícies elevadas. |
| `superficie-forte` | `#2A1420` | Superfície de alto contraste, como blocos em destaque. |
| `titulo` | `#2A1420` | Títulos e manchetes. |
| `texto` | `#2A1420` | Texto principal e itens de lista. |
| `texto-suave` | `#6A4650` | Texto complementar, apoios e legendas. |
| `titulo-inverso` | `#FFF8F1` | Títulos sobre fundo de alto contraste. |
| `texto-inverso` | `#FFF8F1` | Texto sobre fundo de alto contraste. |
| `texto-inverso-suave` | `#F2D3C8` | Apoios e legendas em fundo de alto contraste. |
| `acento` | `#B23A1C` | Etiquetas, marcadores e outros destaques de leitura. |
| `acento-forte` | `#FF6B4A` | Realce principal em links, números, formas e indicadores. |
| `acento-contraste` | `#B23A1C` | Realce ajustado ao contraste do fundo. |
| `acento-suave` | `#FFC6A6` | Texto e detalhes com realce mais suave. |
| `sobre-acento` | `#2A1420` | Texto e ícones sobre uma faixa, selo ou botão colorido. |
| `borda` | `rgba(255,255,255,.78)` | Contorno de cartões e quadros. |
| `linha` | `rgba(42,20,32,.14)` | Divisórias, fios e grades. |
| `sombra` | `rgba(42,20,32,.10)` | Sombra de cartões e elementos elevados. |
| `brilho` | `rgba(255,255,255,.4)` | Brilho suave de fundos e grafismos. |
| `brilho-secundario` | `rgba(62,214,192,.6)` | Anéis e segunda camada de brilho. |
| `brilho-terciario` | `rgba(255,255,255,.018)` | Textura sutil sobre o fundo. |
| `sombra-texto` | `rgba(244,241,228,.35)` | Sombra ou halo ao redor de letras. |
| `grafismo-primario` | `#FF6B4A` | Forma decorativa principal. |
| `grafismo-secundario` | `#3ED6C0` | Forma decorativa secundária. |
| `grafismo-contorno` | `#7A5433` | Contorno externo de uma moldura decorativa. |
| `grafismo-contorno-interno` | `#4E3420` | Contorno interno da moldura decorativa. |
| `trilha-texto` | `#85606A` | Etapas inativas da trilha. |
| `trilha-inversa` | `#D9B3A9` | Etapas inativas da trilha sobre fundo escuro. |
| `link-fundo` | `#2A1420` | Fundo de links apresentados como botão. |
| `link-texto` | `#FFF8F1` | Texto de links apresentados como botão. |
| `sucesso` | `#FF6B4A` | Confirmações e canal estável. |
| `aviso` | `#FFB84D` | Alertas, pontos de atenção e canal beta. |
| `perigo` | `#FF5A47` | Quebras de compatibilidade e ações destrutivas. |
| `info` | `#3ED6C0` | Informações, melhorias e suporte prolongado. |
| `neutro` | `#9AA7B0` | Estados neutros, canal nightly e remoções. |
| `destaque` | `#1F9C8A` | Destaques alternativos, pré-release e segurança. |
| `destaque-secundario` | `#FFB84D` | Destaques secundários, desempenho e canal alpha. |
| `codigo-fundo` | `#2A1420` | Fundo de código, comandos e terminal. |
| `codigo-texto` | `#FFF8F1` | Texto dos blocos de código e comandos. |
| `codigo-borda` | `#14505F` | Bordas de código e mídia técnica. |
| `codigo-comentario` | `#7FA3AE` | Comentários, rótulos e detalhes técnicos de menor ênfase. |
| `codigo-saida` | `#9FC2CB` | Saída do terminal. |
| `imagem-sombra` | `rgba(0,22,30,.85)` | Sombra sob texto sobreposto a imagens. |
| `imagem-sombra-final` | `rgba(0,22,30,0)` | Extremidade translúcida da sombra da imagem. |
| `midia-fundo` | `#000` | Fundo do vídeo e do palco de mídia. |
| `midia-fundo-alternativo` | `#0a0d10` | Fundo alternativo da mídia e da lousa preta. |
| `midia-titulo` | `#f2f8f9` | Título no áudio, no post e na lousa escura. |
| `midia-texto` | `#f2f8f9` | Texto principal nos layouts universais. |
| `midia-texto-suave` | `#8fb0bc` | Contadores, créditos e informações secundárias da mídia. |
| `midia-sem-conteudo` | `#5a7783` | Mensagem de mídia ausente e detalhes da lousa clara. |
| `midia-legenda-fundo` | `rgb(0 0 0 / 0.55)` | Fundo da legenda do vídeo. |
| `midia-borda` | `#1f2a30` | Borda do cartão que representa um post. |
| `midia-superficie` | `#0f1418` | Fundo do cartão que representa um post. |
| `midia-apoio` | `#b7d3d9` | Linha de apoio do slide de áudio. |
| `midia-realce` | `#01e3c4` | Barras do áudio e luz principal do palco de mídia. |
| `midia-luz` | `rgb(120 140 255 / 0.05)` | Luz secundária sobre o fundo de mídia. |
| `quadro-claro` | `#fff` | Fundo da lousa branca. |
| `quadro-colorido` | `#22342d` | Fundo da lousa verde. |
| `quadro-escuro` | `#00161e` | Fundo da lousa na opção escura. |
| `quadro-titulo-claro` | `#003e51` | Título na lousa branca. |
| `transparente` | `transparent` | Extremidades de degradês e elementos sem preenchimento. |
| `contorno` | `currentColor` | Bordas e ícones que acompanham a cor atual do texto. |
| `mascara-opaca` | `#000` | Trecho opaco da máscara usada em grafismos. |

| Fonte | Família padrão |
| --- | --- |
| `titulo` | `"Bricolage Grotesque"` |
| `texto` | `Inter` |
| `mono` | `"JetBrains Mono",ui-monospace,Menlo,Consolas,monospace` |

Copie `estilo` para o seu projeto. Use os nomes da tabela como chaves e preserve as outras configurações do arquivo.

```json
{
  "estilo": {
    "temas": {
      "gradient": {
        "cores": {
          "fundo": "#F4EBFC",
          "titulo": "#32174D",
          "texto": "#32174D",
          "fundo-inverso": "#32174D",
          "titulo-inverso": "#F4EBFC"
        },
        "fontes": {
          "titulo": "serif"
        }
      }
    }
  }
}
```

Use `estilo.fontes.arquivos` para carregar uma família de um arquivo ou URL. Rode `slidesfy doctor` e abra `/imprimir` para conferir contraste e quebras de linha.

## Campos gerais

Valem em todo slide, de qualquer tema.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `tema` | texto | não | Tema do slide. Sem ele, vale o tema da apresentação ou o da coleção. |
| `proporcao` | texto | não | Fixa a proporção do slide em 16:9 ou 6:5. Sem ela, vale a escolha do projeto ou o padrão do tema. |
| `layout` | texto | sim | Layout do tema que desenha o slide. |
| `fala` | texto | não | Nota do apresentador. Aparece só no painel e na impressão com notas. |
| `parte` | texto | não | Abre uma parte da apresentação com este nome. Os slides seguintes pertencem a ela. |
| `rotulo` | texto | não | Troca a etiqueta do layout neste slide. |
| `som` | texto | não | Com true, o público ouve o som do vídeo. Sem essa opção, o vídeo fica mudo. |
| `audio` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | não | Áudio (.mp3, .wav, .ogg, .m4a) reproduzido na janela do público quando o slide entra. Aceita arquivo do projeto, URL ou objeto com src. |
| `corpo` | texto em Markdown | não | Texto livre, para os layouts que leem o corpo. |
| `anotacoes` | lista de traços | não | Escrito pelo Slidesfy quando o apresentador desenha no painel. Preserve como está. |

## Mídia

Campos de imagem, vídeo e áudio aceitam o nome de um arquivo do projeto (procurado na raiz, em `assets/images` e em `assets/videos`), uma URL, ou um objeto com metadados:

```json
{ "imagem": { "src": "assets/images/tela.png", "alt": "Painel do sistema", "legenda": "A primeira versão", "credito": "Promovaweb" } }
```

Arquivos `.mp4`, `.webm` e `.mov` num campo de imagem são reproduzidos em repetição e sem som. Use `"som": true` para ligar o som. O campo geral `audio` reproduz o arquivo quando o slide entra.

## Layouts

| Layout | Use para |
| --- | --- |
| `capa` | Primeiro slide da apresentação. |
| `parte` | Começo de cada bloco. Use junto com o campo geral parte. |
| `ideia` | Uma afirmação que pede atenção. |
| `citacao` | Passagem de livro ou fala de terceiro, com fonte real. |
| `numero` | Um dado que resume o argumento. |
| `historia` | Um caso real. |
| `comparacao` | Diferença entre duas coisas. |
| `pratica` | Passos, regras ou tarefas em ordem. |
| `lista` | Lista sem ordem. |
| `aplicativo` | Primeira de um par de listas. |
| `software-house` | Segunda de um par de listas. |
| `plano` | O que uma oferta inclui. |
| `perguntas` | Perguntas para a turma. |
| `caminho` | Visão do percurso. |
| `texto` | Conteúdo que não cabe nos outros layouts. |
| `imagem` | Foto, captura de tela ou diagrama. |
| `proximo` | Gancho para o encontro seguinte. |
| `convite` | Chamada para ação com endereço. |

### `capa`

Abertura em fundo petróleo, com a etiqueta da apresentação acima do título. Use para: primeiro slide da apresentação.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Frase principal do slide, escrita como afirmação. |
| `apoio` | texto | não | Frase que completa o título. |

```json
{
  "layout": "capa",
  "titulo": "Comece o seu sistema com o que você tem hoje",
  "apoio": "Aula 1 do curso.",
  "fala": "O que o apresentador faz neste slide."
}
```

### `parte`

Abertura de parte em fundo profundo, com o número da parte e o total. Use para: começo de cada bloco. Use junto com o campo geral parte.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Frase principal do slide, escrita como afirmação. |
| `apoio` | texto | não | Frase que completa o título. |

```json
{
  "layout": "parte",
  "parte": "Comecei com pouco",
  "titulo": "Comecei com pouco",
  "apoio": "Duas histórias e uma mudança a seu favor.",
  "fala": "O que o apresentador faz neste slide."
}
```

### `ideia`

Linha turquesa, título grande e uma frase de apoio. Use para: uma afirmação que pede atenção.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Frase principal do slide, escrita como afirmação. |
| `apoio` | texto | não | Frase que completa o título. |

```json
{
  "layout": "ideia",
  "titulo": "O livro é de 2006 e ficou mais útil com a IA",
  "apoio": "O trabalho difícil passou a ser escolher o problema.",
  "fala": "O que o apresentador faz neste slide."
}
```

### `citacao`

Aspas grandes e a passagem em branco sobre fundo profundo. Use para: passagem de livro ou fala de terceiro, com fonte real.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `citacao` | texto | sim | Texto exato da passagem. |
| `fonte` | texto | sim | Obra e trecho, separados por vírgula. |

```json
{
  "layout": "citacao",
  "citacao": "Menos massa, menos software, menos funcionalidades.",
  "fonte": "Getting Real, Introdução",
  "fala": "O que o apresentador faz neste slide."
}
```

### `numero`

Número em Display turquesa com a legenda ao lado. Use para: um dado que resume o argumento.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `numero` | texto | sim | Algarismos ou palavras. |
| `legenda` | texto | sim | O que o número mede. |

```json
{
  "layout": "numero",
  "numero": "noventa dias",
  "legenda": "O prazo para ter alguma coisa real nas mãos.",
  "fala": "O que o apresentador faz neste slide."
}
```

### `historia`

Título à esquerda e um cartão com a cena e a lição. Use para: um caso real. Etiqueta padrão: História.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Frase principal do slide, escrita como afirmação. |
| `cena` | texto | sim | O que aconteceu. |
| `licao` | texto | sim | O que o caso mostra. |

```json
{
  "layout": "historia",
  "titulo": "Montei a empresa sozinho, com uma webcam simples",
  "cena": "Fiquei um ano inteiro sozinho na empresa.",
  "licao": "Quis saber primeiro se o negócio daria certo.",
  "fala": "O que o apresentador faz neste slide."
}
```

### `comparacao`

Título e dois cartões lado a lado. Use para: diferença entre duas coisas.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Frase principal do slide, escrita como afirmação. |
| `esquerda` | lista de textos | sim | Dois itens: o nome do lado e a frase. |
| `direita` | lista de textos | sim | Dois itens: o nome do lado e a frase. |

```json
{
  "layout": "comparacao",
  "titulo": "Escrever código deixou de ser a barreira",
  "esquerda": [
    "Antes",
    "Cada recurso custava duas semanas."
  ],
  "direita": [
    "Hoje",
    "O agente faz em duas horas."
  ],
  "fala": "O que o apresentador faz neste slide."
}
```

### `pratica`

Etiqueta em destaque, título e itens numerados. Use para: passos, regras ou tarefas em ordem. Etiqueta padrão: Prática.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Frase principal do slide, escrita como afirmação. |
| `itens` | lista de textos | sim | Frases paralelas. Entram uma por vez a cada avanço. Os itens entram um por vez a cada avanço. Cabem 5 por página. O excedente vira página de continuação automática. |

```json
{
  "layout": "pratica",
  "titulo": "Três tarefas para a semana",
  "itens": [
    "Escreva o problema",
    "Reserve duas horas por dia",
    "Mostre a ideia a dois clientes"
  ],
  "fala": "O que o apresentador faz neste slide."
}
```

### `lista`

Título e itens com marcador turquesa. Use para: lista sem ordem.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Frase principal do slide, escrita como afirmação. |
| `itens` | lista de textos | sim | Frases paralelas. Entram uma por vez a cada avanço. Os itens entram um por vez a cada avanço. Cabem 5 por página. O excedente vira página de continuação automática. |

```json
{
  "layout": "lista",
  "rotulo": "Resumo",
  "titulo": "O que levar desta aula",
  "itens": [
    "Comece pequeno",
    "Corte a lista",
    "Mostre cedo"
  ],
  "fala": "O que o apresentador faz neste slide."
}
```

### `aplicativo`

Lista com faixa turquesa na borda esquerda. Use para: primeira de um par de listas. Etiqueta padrão: No aplicativo próprio.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Frase principal do slide, escrita como afirmação. |
| `itens` | lista de textos | sim | Frases paralelas. Entram uma por vez a cada avanço. Os itens entram um por vez a cada avanço. Cabem 4 por página. O excedente vira página de continuação automática. |

```json
{
  "layout": "aplicativo",
  "titulo": "No aplicativo próprio, comece pelo problema",
  "itens": [
    "Escreva o problema",
    "Escolha o cliente"
  ],
  "fala": "O que o apresentador faz neste slide."
}
```

### `software-house`

Lista com faixa petróleo na borda esquerda. Use para: segunda de um par de listas. Etiqueta padrão: Na software house.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Frase principal do slide, escrita como afirmação. |
| `itens` | lista de textos | sim | Frases paralelas. Entram uma por vez a cada avanço. Os itens entram um por vez a cada avanço. Cabem 4 por página. O excedente vira página de continuação automática. |

```json
{
  "layout": "software-house",
  "titulo": "Na software house, o corte entra na proposta",
  "itens": [
    "Prazo fixo",
    "Escopo ajustável"
  ],
  "fala": "O que o apresentador faz neste slide."
}
```

### `plano`

Lista com marcador na cor de destaque. Use para: o que uma oferta inclui. Etiqueta padrão: Plano.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Frase principal do slide, escrita como afirmação. |
| `itens` | lista de textos | sim | Frases paralelas. Entram uma por vez a cada avanço. Os itens entram um por vez a cada avanço. Cabem 5 por página. O excedente vira página de continuação automática. |

```json
{
  "layout": "plano",
  "titulo": "O que acompanha o plano",
  "itens": [
    "Um encontro por dia útil",
    "Uma consultoria individual"
  ],
  "fala": "O que o apresentador faz neste slide."
}
```

### `perguntas`

Fundo branco e perguntas com números grandes. Use para: perguntas para a turma. Etiqueta padrão: Perguntas.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Frase principal do slide, escrita como afirmação. |
| `itens` | lista de textos | sim | Frases paralelas. Entram uma por vez a cada avanço. Os itens entram um por vez a cada avanço. Cabem 4 por página. O excedente vira página de continuação automática. |

```json
{
  "layout": "perguntas",
  "titulo": "Escreva agora, no chat",
  "itens": [
    "Qual sistema você quer montar?",
    "Qual problema ele resolve?"
  ],
  "fala": "O que o apresentador faz neste slide."
}
```

### `caminho`

Grade de duas colunas com itens numerados, todos juntos. Use para: visão do percurso. Etiqueta padrão: O percurso.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Frase principal do slide, escrita como afirmação. |
| `itens` | lista de textos | sim | Etapas do percurso. Cabem 8 por página. O excedente vira página de continuação automática. |
| `inicio` | número | não | Primeiro número da lista. |

```json
{
  "layout": "caminho",
  "titulo": "As quatro primeiras aulas",
  "inicio": 1,
  "itens": [
    "Comece com o que tem",
    "O problema que você conhece",
    "Pouco tempo a seu favor",
    "O cliente certo"
  ],
  "fala": "O que o apresentador faz neste slide."
}
```

### `texto`

Título e texto livre em Markdown. Use para: conteúdo que não cabe nos outros layouts. O campo `corpo`, em Markdown, vira o conteúdo do slide.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Frase principal do slide, escrita como afirmação. |

```json
{
  "layout": "texto",
  "titulo": "Como os encontros funcionam",
  "corpo": "Leia o capítulo antes do encontro.\n\n- Responda às perguntas por escrito\n- Leve **uma** dúvida",
  "fala": "O que o apresentador faz neste slide."
}
```

### `imagem`

Título à esquerda e imagem à direita, com legenda. Use para: foto, captura de tela ou diagrama.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Frase principal do slide, escrita como afirmação. |
| `imagem` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | sim | Imagem ou vídeo: na pasta da apresentação, em assets/images ou em assets/videos. |
| `legenda` | texto | não | Legenda da imagem. |

```json
{
  "layout": "imagem",
  "titulo": "A primeira tela do sistema",
  "imagem": "exemplo.svg",
  "legenda": "Versão mostrada ao primeiro cliente.",
  "fala": "O que o apresentador faz neste slide."
}
```

### `proximo`

Fecho em fundo petróleo. Use para: gancho para o encontro seguinte. Etiqueta padrão: Próximo encontro.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Frase principal do slide, escrita como afirmação. |
| `apoio` | texto | não | Frase que completa o título. |

```json
{
  "layout": "proximo",
  "titulo": "Próximo: comece pelo problema que você conhece",
  "apoio": "Leia o capítulo 2.",
  "fala": "O que o apresentador faz neste slide."
}
```

### `convite`

Fecho em fundo petróleo com o endereço em destaque. Use para: chamada para ação com endereço. Etiqueta padrão: Convite.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Frase principal do slide, escrita como afirmação. |
| `apoio` | texto | não | Frase que completa o título. |
| `link` | texto | não | Endereço mostrado em uma pílula. |

```json
{
  "layout": "convite",
  "titulo": "O seu sistema começa nesta semana",
  "apoio": "Veja como entrar na turma.",
  "link": "promovaweb.com/planos/founders",
  "fala": "O que o apresentador faz neste slide."
}
```

## Layouts universais

Valem em qualquer tema e desenham o próprio palco escuro.

### `lousa`

Quadro para desenhar ao vivo com a paleta do painel. Os traços ficam salvos no próprio slide, em anotacoes. Use para: explicar algo desenhando durante a apresentação.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `fundo` | texto | não | preto (padrão, com brilho discreto em movimento), branco, quadro (verde de giz) ou escuro. |
| `titulo` | texto | não | Título opcional no alto da lousa. |

```json
{
  "layout": "lousa",
  "fundo": "preto",
  "titulo": "Esboço da arquitetura",
  "fala": "O que o apresentador faz neste slide."
}
```

### `video`

Vídeo em tela cheia, sobre fundo preto. Arquivo do projeto, link do YouTube ou link de um arquivo de vídeo. Use para: mostrar uma demonstração, um depoimento ou um trecho de vídeo inteiro na tela.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `video` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | sim | Arquivo (.mp4, .webm, .mov) em assets/videos, link do YouTube (youtube.com/watch, youtu.be, shorts) ou objeto com src, alt, legenda e credito. |
| `inicio` | número | não | Ponto inicial do vídeo, em segundos. |
| `legenda` | texto | não | Linha discreta no rodapé, sobre o vídeo. |

```json
{
  "layout": "video",
  "video": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "legenda": "Demonstração do painel",
  "fala": "O que o apresentador faz neste slide."
}
```

### `tweet`

Post do X (Twitter) no centro da tela, sobre fundo preto com movimento discreto. Use para: trazer uma frase, um anúncio ou uma discussão pública para a apresentação.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `tweet` | texto | sim | Link do post, como `https://x.com/usuario/status/123`. |
| `legenda` | texto | não | Linha discreta abaixo do post. |

```json
{
  "layout": "tweet",
  "tweet": "https://x.com/promovaweb/status/1800000000000000000",
  "legenda": "O anúncio da semana",
  "fala": "O que o apresentador faz neste slide."
}
```

### `audio`

Áudio reproduzido na janela do público, com título e apoio sobre fundo escuro com movimento discreto. Use para: reproduzir um depoimento, um trecho de podcast ou uma gravação.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `audio` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | sim | Arquivo (.mp3, .wav, .ogg, .m4a) do projeto, link do áudio ou objeto com src e credito. |
| `titulo` | texto | sim | O que o público está ouvindo. |
| `apoio` | texto | não | Nome da pessoa ou fonte do áudio. |

```json
{
  "layout": "audio",
  "audio": "depoimento.mp3",
  "titulo": "O primeiro cliente",
  "apoio": "Depoimento gravado em março",
  "fala": "O que o apresentador faz neste slide."
}
```

### `pagina`

Página da web ou HTML do projeto ocupando 100% do slide, de borda a borda, sem nenhum elemento do tema. Interativa na janela do público; no painel e nas miniaturas aparece um cartão com o endereço. Use para: comentar uma notícia, mostrar um site ou uma demonstração em HTML ao vivo.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `pagina` | texto | sim | URL (https://…), arquivo HTML do projeto (procurado na pasta do projeto e em assets/pages, como demo/index.html) ou objeto com src, zoom (padrão 1) e legenda. |
| `captura` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | não | Captura de tela inteira mostrada com rolagem quando o site proíbe ser embutido ou não responde. Arquivo, URL ou objeto com src, alt, legenda e credito. |
| `fonte` | texto | não | Endereço da notícia, mostrado no painel do apresentador. |

```json
{
  "layout": "pagina",
  "pagina": "https://example.com/",
  "captura": "noticia.png",
  "fonte": "https://example.com/",
  "fala": "O que o apresentador faz neste slide."
}
```

### `captura`

Captura de tela inteira de uma página: imagem alta na largura total do slide, que rola na vertical com a roda, o arrasto e as teclas ↑ ↓ PageUp PageDown Home End. A rolagem do painel aparece na janela do público. Use para: comentar uma notícia ou página longa a partir de uma imagem, sem depender da rede.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `captura` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | sim | Imagem da página inteira: arquivo do projeto, URL ou objeto com src, alt, legenda e credito. |
| `fonte` | texto | não | Endereço da notícia, mostrado no painel do apresentador. |

```json
{
  "layout": "captura",
  "captura": "noticia.png",
  "fonte": "https://example.com/noticia",
  "fala": "O que o apresentador faz neste slide."
}
```

## Roteiro neste tema

- Abra com capa e feche com proximo ou convite.
- Divida em três a cinco partes, cada uma aberta por um slide parte com o campo geral parte.
- Depois de uma historia, tire a conclusão com ideia, numero ou comparacao.
- Inclua pelo menos um slide de perguntas ou pratica para a turma agir.

## Converter um texto para este tema

1. Leia o texto de origem inteiro e separe as ideias, uma por slide.
2. Para cada ideia, escolha o layout pela tabela "Layouts". Quando a ideia não couber em um layout, divida em dois slides.
3. Escreva o objeto do slide com `layout` e os campos da tabela do layout. Use só os nomes de campo desta skill, em minúsculas e sem acento.
4. Copie o texto da origem sem inventar caso, número, depoimento ou citação. O que a origem não traz fica de fora.
5. Use o campo `fala` para escrever o que o apresentador acrescenta em voz alta.
6. Marque o começo de cada parte com o campo geral `parte`.
7. Vídeo, post do X ou áudio citados na origem entram pelos layouts universais `video`, `tweet` e `audio`. Uma notícia ou página da web entra pelo `pagina` (com `captura` de reserva) ou pelo `captura`, que ocupam o slide inteiro.

## Cuidados

- A malha de cor pede pouco texto por slide: frases curtas no título e no apoio.
- Evite acento roxo ou azul no slidesfy.json, porque briga com a luz quente do tema.
- O desfoque dos cartões depende do navegador. No PDF, o cartão aparece como vidro liso.
- Texto longo é reduzido automaticamente para caber no slide. Prefira dividir o slide a depender da redução.
- O `slidesfy.json` precisa continuar um JSON válido: aspas duplas, vírgulas entre os itens e nenhuma vírgula depois do último.

## Conferência

1. Rode `slidesfy doctor <pasta>`. Ele confere cada slide contra os layouts e campos deste tema e sai com o exit code 10 quando algum slide falha. A tool MCP `slides_doctor` dá o mesmo diagnóstico.
2. Suba `slidesfy serve <pasta>` e abra `/imprimir` para ver todos os slides sem animação.
3. Abra `/painel` e passe pelos slides lendo a `fala`. Em 16:9, o contorno tracejado mostra a área da câmera. Em 6:5, o slide usa a tela inteira.
4. A vitrine deste tema fica em `themes/gradient/`, com o projeto de exemplo e os prints reais de cada layout em `preview/`.
