# Tema Clássico

Tema claro em 4:3, no formato tradicional de título e conteúdo. Proporção 4:3, desenhado em 1440 × 1080.

![Capa do tema Clássico](preview/01-capa.png)

Proporção 4:3, fundo claro, faixa de título no alto com fio turquesa, texto em Inter e títulos em Manrope. Rodapé com o logo e o número do slide.

## Quando usar

- Projetor ou tela em 4:3.
- Sala de aula e treinamento presencial.
- Material que vai ser impresso em folha.

## Como usar

No `slidesfy.toml` da pasta, `tema = "classico"`. Em um slide, `tema: classico` no frontmatter. A apresentação de exemplo deste tema está em [slides.md](slides.md), com um slide de cada layout, e a skill `slidesfy-tema-classico` traz a estrutura completa para um agente escrever os slides.

## Layouts

### `capa`

![Layout capa do tema Clássico](preview/01-capa.png)

Título centralizado à esquerda sobre faixa petróleo. Use para: primeiro slide.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `apoio` | texto de uma linha | não |
| `autor` | texto de uma linha | não |

### `texto`

![Layout texto do tema Clássico](preview/02-texto.png)

Título no alto e texto em Markdown. Use para: explicação em parágrafos ou tópicos livres.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |

### `lista`

![Layout lista do tema Clássico](preview/03-lista.png)

Título no alto e itens com marcador. Use para: tópicos da aula.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `itens` | lista de textos | sim |

### `duas-colunas`

![Layout duas-colunas do tema Clássico](preview/04-duas-colunas.png)

Título e duas colunas com subtítulo e itens. Use para: comparação ou dois grupos.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `esquerda` | lista de textos | sim |
| `direita` | lista de textos | sim |

### `imagem`

![Layout imagem do tema Clássico](preview/05-imagem.png)

Título no alto e imagem ocupando a área central. Use para: captura de tela ou diagrama.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `imagem` | nome de arquivo da pasta da apresentação | sim |
| `legenda` | texto de uma linha | não |

### `citacao`

![Layout citacao do tema Clássico](preview/06-citacao.png)

Citação centralizada com aspas turquesa. Use para: frase de terceiro, com fonte.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `citacao` | texto de uma linha | sim |
| `fonte` | texto de uma linha | não |

### `encerramento`

![Layout encerramento do tema Clássico](preview/07-encerramento.png)

Faixa petróleo com a mensagem final e o endereço. Use para: último slide.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `apoio` | texto de uma linha | não |
| `link` | texto de uma linha | não |

## Cuidados

- A tela é mais estreita: prefira listas a frases longas lado a lado.
- Use duas-colunas só com textos curtos em cada lado.
- Em tela 16:9, o slide aparece com faixas nas laterais.
