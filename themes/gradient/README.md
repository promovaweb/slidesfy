# Tema Gradient

Os mesmos layouts do tema default, com luz de fim de tarde em malha de cor e cartões de vidro. Proporções 16:9 (1920 × 1080) e 6:5 (1296 × 1080). Padrão 16:9.

![Capa do tema Gradient](preview/01-capa.png)

Fundo branco quente com três manchas de luz desfocadas, em coral, âmbar e verde-água. Capa, parte, citação, número e fecho levam a mesma malha sobre um vinho profundo. Cartões translúcidos com desfoque do fundo e cantos de 44 px, linha de destaque em pílula de coral para âmbar e link em pílula cheia. Bricolage Grotesque nos títulos e Inter no texto.

## Quando usar

- Lançamento, aula aberta e evento com clima leve.
- Conteúdo de produto, marketing e criatividade.
- Gravação para redes sociais e vídeo curto.
- Apresentação que precisa parecer atual sem perder leitura.

## Como usar

No `slidesfy.json` do projeto, `"tema": "gradient"`. Em um slide só, `"tema": "gradient"` no objeto do slide. O projeto de exemplo deste tema está em [slidesfy.json](slidesfy.json), com um slide de cada layout, e a skill `slidesfy-theme-gradient` traz o modelo completo para um agente escrever os slides.

Use o seletor do painel ou a chave `proporcao` para trocar de formato. As prévias do formato padrão ficam em `preview/`. Depois de rodar `bun run themes:previews`, as do outro formato ficam em um subdiretório `16x9/` ou `6x5/`.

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

## Layouts

### `capa`

![Layout capa do tema Gradient](preview/01-capa.png)

Abertura em fundo petróleo, com a etiqueta da apresentação acima do título. Use para: primeiro slide da apresentação.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |

### `parte`

![Layout parte do tema Gradient](preview/02-parte.png)

Abertura de parte em fundo profundo, com o número da parte e o total. Use para: começo de cada bloco. Use junto com o campo geral parte.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |

### `ideia`

![Layout ideia do tema Gradient](preview/03-ideia.png)

Linha turquesa, título grande e uma frase de apoio. Use para: uma afirmação que pede atenção.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |

### `citacao`

![Layout citacao do tema Gradient](preview/04-citacao.png)

Aspas grandes e a passagem em branco sobre fundo profundo. Use para: passagem de livro ou fala de terceiro, com fonte real.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `citacao` | texto | sim |
| `fonte` | texto | sim |

### `numero`

![Layout numero do tema Gradient](preview/05-numero.png)

Número em Display turquesa com a legenda ao lado. Use para: um dado que resume o argumento.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `numero` | texto | sim |
| `legenda` | texto | sim |

### `historia`

![Layout historia do tema Gradient](preview/06-historia.png)

Título à esquerda e um cartão com a cena e a lição. Use para: um caso real.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `cena` | texto | sim |
| `licao` | texto | sim |

### `comparacao`

![Layout comparacao do tema Gradient](preview/07-comparacao.png)

Título e dois cartões lado a lado. Use para: diferença entre duas coisas.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `esquerda` | lista de textos | sim |
| `direita` | lista de textos | sim |

### `pratica`

![Layout pratica do tema Gradient](preview/08-pratica.png)

Etiqueta em destaque, título e itens numerados. Use para: passos, regras ou tarefas em ordem.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |

### `lista`

![Layout lista do tema Gradient](preview/09-lista.png)

Título e itens com marcador turquesa. Use para: lista sem ordem.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |

### `aplicativo`

![Layout aplicativo do tema Gradient](preview/10-aplicativo.png)

Lista com faixa turquesa na borda esquerda. Use para: primeira de um par de listas.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |

### `software-house`

![Layout software-house do tema Gradient](preview/11-software-house.png)

Lista com faixa petróleo na borda esquerda. Use para: segunda de um par de listas.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |

### `plano`

![Layout plano do tema Gradient](preview/12-plano.png)

Lista com marcador na cor de destaque. Use para: o que uma oferta inclui.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |

### `perguntas`

![Layout perguntas do tema Gradient](preview/13-perguntas.png)

Fundo branco e perguntas com números grandes. Use para: perguntas para a turma.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |

### `caminho`

![Layout caminho do tema Gradient](preview/14-caminho.png)

Grade de duas colunas com itens numerados, todos juntos. Use para: visão do percurso.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |
| `inicio` | número | não |

### `texto`

![Layout texto do tema Gradient](preview/15-texto.png)

Título e texto livre em Markdown. Use para: conteúdo que não cabe nos outros layouts.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |

### `imagem`

![Layout imagem do tema Gradient](preview/16-imagem.png)

Título à esquerda e imagem à direita, com legenda. Use para: foto, captura de tela ou diagrama.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `imagem` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | sim |
| `legenda` | texto | não |

### `proximo`

![Layout proximo do tema Gradient](preview/17-proximo.png)

Fecho em fundo petróleo. Use para: gancho para o encontro seguinte.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |

### `convite`

![Layout convite do tema Gradient](preview/18-convite.png)

Fecho em fundo petróleo com o endereço em destaque. Use para: chamada para ação com endereço.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |
| `link` | texto | não |

## Cuidados

- A malha de cor pede pouco texto por slide: frases curtas no título e no apoio.
- Evite acento roxo ou azul no slidesfy.json, porque briga com a luz quente do tema.
- O desfoque dos cartões depende do navegador. No PDF, o cartão aparece como vidro liso.
