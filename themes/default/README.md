# Tema Default

Tema de aula da Promovaweb, claro, com capa e aberturas escuras. Proporções 16:9 (1920 × 1080) e 6:5 (1296 × 1080). Padrão 16:9.

![Capa do tema Default](preview/01-capa.png)

Fundo quase branco, títulos em petróleo e destaques em turquesa. Capa, fecho, citação, número e abertura de parte ficam em fundo escuro. Manrope nos títulos e Inter no texto. Trilha de partes no alto de cada slide.

## Quando usar

- Aula ao vivo com compartilhamento de tela.
- Sala clara ou projetor fraco.
- Material que também vira PDF.
- Apresentação institucional da marca.

## Como usar

No `slidesfy.json` do projeto, `"tema": "default"`. Em um slide só, `"tema": "default"` no objeto do slide. O projeto de exemplo deste tema está em [slidesfy.json](slidesfy.json), com um slide de cada layout, e a skill `slidesfy-theme-default` traz o modelo completo para um agente escrever os slides.

Use o seletor do painel ou a chave `proporcao` para trocar de formato. As prévias do formato padrão ficam em `preview/`. Depois de rodar `bun run themes:previews`, as do outro formato ficam em um subdiretório `16x9/` ou `6x5/`.

## Como customizar este tema

No `slidesfy.json`, use `estilo.cores` e `estilo.fontes` para a apresentação inteira. Use `estilo.temas` para trocar valores em um tema específico.

Em `capa` e `convite`, troque `fundo-inverso`, `titulo-inverso` e `grafismo-primario`. Em `citacao` e `parte`, use `fundo-profundo`. O `fundo` aparece nas páginas claras, como `ideia`, ou nas páginas corridas de um tema escuro.

| Cor | Padrão do tema | Onde aparece |
| --- | --- | --- |
| `fundo` | `#F2F8F9` | Fundo principal do slide. |
| `fundo-inverso` | `#003E51` | Fundo das variações de alto contraste, como capas escuras. |
| `fundo-profundo` | `#00161E` | Fundo mais escuro, como em citações e aberturas de parte. |
| `fundo-alternativo` | `#FFFFFF` | Fundo secundário, como no slide de perguntas. |
| `superficie` | `#FFFFFF` | Cartões, blocos e superfícies elevadas. |
| `superficie-forte` | `#00161E` | Superfície de alto contraste, como blocos em destaque. |
| `titulo` | `#003E51` | Títulos e manchetes. |
| `texto` | `#003E51` | Texto principal e itens de lista. |
| `texto-suave` | `#3D5A66` | Texto complementar, apoios e legendas. |
| `titulo-inverso` | `#FFFFFF` | Títulos sobre fundo de alto contraste. |
| `texto-inverso` | `#FFFFFF` | Texto sobre fundo de alto contraste. |
| `texto-inverso-suave` | `#B7D3D9` | Apoios e legendas em fundo de alto contraste. |
| `acento` | `#15626A` | Etiquetas, marcadores e outros destaques de leitura. |
| `acento-forte` | `#01E3C4` | Realce principal em links, números, formas e indicadores. |
| `acento-contraste` | `#15626A` | Realce ajustado ao contraste do fundo. |
| `acento-suave` | `#B9EEE8` | Texto e detalhes com realce mais suave. |
| `sobre-acento` | `#00161E` | Texto e ícones sobre uma faixa, selo ou botão colorido. |
| `borda` | `#B9EEE8` | Contorno de cartões e quadros. |
| `linha` | `#B9EEE8` | Divisórias, fios e grades. |
| `sombra` | `rgb(0 0 0 / .45)` | Sombra de cartões e elementos elevados. |
| `brilho` | `rgb(120 140 255 / .08)` | Brilho suave de fundos e grafismos. |
| `brilho-secundario` | `rgba(1,227,196,.45)` | Anéis e segunda camada de brilho. |
| `brilho-terciario` | `rgba(255,255,255,.018)` | Textura sutil sobre o fundo. |
| `sombra-texto` | `rgba(244,241,228,.35)` | Sombra ou halo ao redor de letras. |
| `grafismo-primario` | `#01E3C4` | Forma decorativa principal. |
| `grafismo-secundario` | `#003E51` | Forma decorativa secundária. |
| `grafismo-contorno` | `#7A5433` | Contorno externo de uma moldura decorativa. |
| `grafismo-contorno-interno` | `#4E3420` | Contorno interno da moldura decorativa. |
| `trilha-texto` | `#5A7783` | Etapas inativas da trilha. |
| `trilha-inversa` | `#8FB0BC` | Etapas inativas da trilha sobre fundo escuro. |
| `link-fundo` | `#01E3C4` | Fundo de links apresentados como botão. |
| `link-texto` | `#00161E` | Texto de links apresentados como botão. |
| `sucesso` | `#01E3C4` | Confirmações e canal estável. |
| `aviso` | `#FFB547` | Alertas, pontos de atenção e canal beta. |
| `perigo` | `#FF5A47` | Quebras de compatibilidade e ações destrutivas. |
| `info` | `#7CC4FF` | Informações, melhorias e suporte prolongado. |
| `neutro` | `#9AA7B0` | Estados neutros, canal nightly e remoções. |
| `destaque` | `#003E51` | Destaques alternativos, pré-release e segurança. |
| `destaque-secundario` | `#FF8A5B` | Destaques secundários, desempenho e canal alpha. |
| `codigo-fundo` | `#00161E` | Fundo de código, comandos e terminal. |
| `codigo-texto` | `#FFFFFF` | Texto dos blocos de código e comandos. |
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
| `titulo` | `Manrope` |
| `texto` | `Inter` |
| `mono` | `ui-monospace,Menlo,Consolas,monospace` |

Copie `estilo` para o seu projeto. Use os nomes da tabela como chaves e preserve as outras configurações do arquivo.

```json
{
  "estilo": {
    "temas": {
      "default": {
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

![Layout capa do tema Default](preview/01-capa.png)

Abertura em fundo petróleo, com a etiqueta da apresentação acima do título. Use para: primeiro slide da apresentação.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |

### `parte`

![Layout parte do tema Default](preview/02-parte.png)

Abertura de parte em fundo profundo, com o número da parte e o total. Use para: começo de cada bloco. Use junto com o campo geral parte.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |

### `ideia`

![Layout ideia do tema Default](preview/03-ideia.png)

Linha turquesa, título grande e uma frase de apoio. Use para: uma afirmação que pede atenção.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |

### `citacao`

![Layout citacao do tema Default](preview/04-citacao.png)

Aspas grandes e a passagem em branco sobre fundo profundo. Use para: passagem de livro ou fala de terceiro, com fonte real.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `citacao` | texto | sim |
| `fonte` | texto | sim |

### `numero`

![Layout numero do tema Default](preview/05-numero.png)

Número em Display turquesa com a legenda ao lado. Use para: um dado que resume o argumento.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `numero` | texto | sim |
| `legenda` | texto | sim |

### `historia`

![Layout historia do tema Default](preview/06-historia.png)

Título à esquerda e um cartão com a cena e a lição. Use para: um caso real.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `cena` | texto | sim |
| `licao` | texto | sim |

### `comparacao`

![Layout comparacao do tema Default](preview/07-comparacao.png)

Título e dois cartões lado a lado. Use para: diferença entre duas coisas.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `esquerda` | lista de textos | sim |
| `direita` | lista de textos | sim |

### `pratica`

![Layout pratica do tema Default](preview/08-pratica.png)

Etiqueta em destaque, título e itens numerados. Use para: passos, regras ou tarefas em ordem.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |

### `lista`

![Layout lista do tema Default](preview/09-lista.png)

Título e itens com marcador turquesa. Use para: lista sem ordem.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |

### `aplicativo`

![Layout aplicativo do tema Default](preview/10-aplicativo.png)

Lista com faixa turquesa na borda esquerda. Use para: primeira de um par de listas.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |

### `software-house`

![Layout software-house do tema Default](preview/11-software-house.png)

Lista com faixa petróleo na borda esquerda. Use para: segunda de um par de listas.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |

### `plano`

![Layout plano do tema Default](preview/12-plano.png)

Lista com marcador na cor de destaque. Use para: o que uma oferta inclui.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |

### `perguntas`

![Layout perguntas do tema Default](preview/13-perguntas.png)

Fundo branco e perguntas com números grandes. Use para: perguntas para a turma.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |

### `caminho`

![Layout caminho do tema Default](preview/14-caminho.png)

Grade de duas colunas com itens numerados, todos juntos. Use para: visão do percurso.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |
| `inicio` | número | não |

### `texto`

![Layout texto do tema Default](preview/15-texto.png)

Título e texto livre em Markdown. Use para: conteúdo que não cabe nos outros layouts.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |

### `imagem`

![Layout imagem do tema Default](preview/16-imagem.png)

Título à esquerda e imagem à direita, com legenda. Use para: foto, captura de tela ou diagrama.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `imagem` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | sim |
| `legenda` | texto | não |

### `proximo`

![Layout proximo do tema Default](preview/17-proximo.png)

Fecho em fundo petróleo. Use para: gancho para o encontro seguinte.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |

### `convite`

![Layout convite do tema Default](preview/18-convite.png)

Fecho em fundo petróleo com o endereço em destaque. Use para: chamada para ação com endereço.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |
| `link` | texto | não |

## Cuidados

- Intercale slides escuros (parte, citacao, numero) para a tela não ficar clara por muitos slides seguidos.
- Evite cor de destaque muito clara no slidesfy.json, porque ela some no fundo claro.
