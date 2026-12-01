# Tema Default

Tema de aula da Promovaweb, claro, com capa e aberturas escuras. Proporção 16:9, desenhado em 1920 × 1080.

![Capa do tema Default](preview/01-capa.png)

Fundo quase branco, títulos em petróleo e destaques em turquesa. Capa, fecho, citação, número e abertura de parte ficam em fundo escuro. Manrope nos títulos e Inter no texto. Trilha de partes no alto de cada slide.

## Quando usar

- Aula ao vivo com compartilhamento de tela.
- Sala clara ou projetor fraco.
- Material que também vira PDF.
- Apresentação institucional da marca.

## Como usar

No `slidesfy.toml` da pasta, `tema = "default"`. Em um slide, `tema: default` no frontmatter. A apresentação de exemplo deste tema está em [slides.md](slides.md), com um slide de cada layout, e a skill `slidesfy-theme-default` traz a estrutura completa para um agente escrever os slides.

## Layouts

### `capa`

![Layout capa do tema Default](preview/01-capa.png)

Abertura em fundo petróleo, com a etiqueta da apresentação acima do título. Use para: primeiro slide da apresentação.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `apoio` | texto de uma linha | não |

### `parte`

![Layout parte do tema Default](preview/02-parte.png)

Abertura de parte em fundo profundo, com a contagem Parte N de total. Use para: começo de cada bloco. Use junto com o campo geral parte.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `apoio` | texto de uma linha | não |

### `ideia`

![Layout ideia do tema Default](preview/03-ideia.png)

Linha turquesa, título grande e uma frase de apoio. Use para: uma afirmação que pede atenção.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `apoio` | texto de uma linha | não |

### `citacao`

![Layout citacao do tema Default](preview/04-citacao.png)

Aspas grandes e a passagem em branco sobre fundo profundo. Use para: passagem de livro ou fala de terceiro, com fonte real.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `citacao` | texto de uma linha | sim |
| `fonte` | texto de uma linha | sim |

### `numero`

![Layout numero do tema Default](preview/05-numero.png)

Número em Display turquesa com a legenda ao lado. Use para: um dado que resume o argumento.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `numero` | texto de uma linha | sim |
| `legenda` | texto de uma linha | sim |

### `historia`

![Layout historia do tema Default](preview/06-historia.png)

Título à esquerda e um cartão com a cena e a lição. Use para: um caso real.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `cena` | texto de uma linha | sim |
| `licao` | texto de uma linha | sim |

### `comparacao`

![Layout comparacao do tema Default](preview/07-comparacao.png)

Título e dois cartões lado a lado. Use para: diferença entre duas coisas.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `esquerda` | lista de textos | sim |
| `direita` | lista de textos | sim |

### `pratica`

![Layout pratica do tema Default](preview/08-pratica.png)

Etiqueta em destaque, título e itens numerados. Use para: passos, regras ou tarefas em ordem.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `itens` | lista de textos | sim |

### `lista`

![Layout lista do tema Default](preview/09-lista.png)

Título e itens com marcador turquesa. Use para: lista sem ordem.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `itens` | lista de textos | sim |

### `aplicativo`

![Layout aplicativo do tema Default](preview/10-aplicativo.png)

Lista com faixa turquesa na borda esquerda. Use para: primeira de um par de listas.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `itens` | lista de textos | sim |

### `software-house`

![Layout software-house do tema Default](preview/11-software-house.png)

Lista com faixa petróleo na borda esquerda. Use para: segunda de um par de listas.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `itens` | lista de textos | sim |

### `plano`

![Layout plano do tema Default](preview/12-plano.png)

Lista com marcador na cor de destaque. Use para: o que uma oferta inclui.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `itens` | lista de textos | sim |

### `perguntas`

![Layout perguntas do tema Default](preview/13-perguntas.png)

Fundo branco e perguntas com números grandes. Use para: perguntas para a turma.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `itens` | lista de textos | sim |

### `caminho`

![Layout caminho do tema Default](preview/14-caminho.png)

Grade de duas colunas com itens numerados, todos juntos. Use para: visão do percurso.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `itens` | lista de textos | sim |
| `inicio` | número | não |

### `texto`

![Layout texto do tema Default](preview/15-texto.png)

Título e texto livre em Markdown. Use para: conteúdo que não cabe nos outros layouts.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |

### `imagem`

![Layout imagem do tema Default](preview/16-imagem.png)

Título à esquerda e imagem à direita, com legenda. Use para: foto, captura de tela ou diagrama.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `imagem` | nome do arquivo de imagem ou vídeo (pasta da apresentação, assets/images ou assets/videos) | sim |
| `legenda` | texto de uma linha | não |

### `proximo`

![Layout proximo do tema Default](preview/17-proximo.png)

Fecho em fundo petróleo. Use para: gancho para o encontro seguinte.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `apoio` | texto de uma linha | não |

### `convite`

![Layout convite do tema Default](preview/18-convite.png)

Fecho em fundo petróleo com o endereço em destaque. Use para: chamada para ação com endereço.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `apoio` | texto de uma linha | não |
| `link` | texto de uma linha | não |

## Cuidados

- Intercale slides escuros (parte, citacao, numero) para a tela não ficar clara por muitos slides seguidos.
- Evite cor de destaque muito clara no slidesfy.toml, porque ela some no fundo claro.
