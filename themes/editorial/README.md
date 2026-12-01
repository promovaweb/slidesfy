# Tema Editorial

Tema de revista, com manchetes enormes, fios e colunas de texto. Proporção 16:9, desenhado em 1920 × 1080.

![Capa do tema Editorial](preview/01-capa.png)

Papel claro, fio petróleo no alto com a etiqueta e o número da página, manchetes em Manrope de até 170 px e texto em duas colunas. Aberturas em petróleo com um numeral gigante.

## Quando usar

- Palestra de conceito e apresentação de ideias.
- Relatório e retrospectiva com números.
- Conteúdo com texto corrido que precisa de leitura confortável.

## Como usar

No `slidesfy.toml` da pasta, `tema = "editorial"`. Em um slide, `tema: editorial` no frontmatter. A apresentação de exemplo deste tema está em [slides.md](slides.md), com um slide de cada layout, e a skill `slidesfy-theme-editorial` traz a estrutura completa para um agente escrever os slides.

## Layouts

### `capa`

![Layout capa do tema Editorial](preview/01-capa.png)

Manchete gigante sobre papel claro, com a edição no fio do alto. Use para: primeiro slide.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `apoio` | texto de uma linha | não |
| `edicao` | texto de uma linha | não |

### `abertura`

![Layout abertura do tema Editorial](preview/02-abertura.png)

Fundo petróleo com o numeral da parte em tamanho gigante. Use para: começo de cada parte.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `apoio` | texto de uma linha | não |

### `manchete`

![Layout manchete do tema Editorial](preview/03-manchete.png)

Uma manchete de largura inteira e uma linha fina. Use para: afirmação principal de um trecho.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `apoio` | texto de uma linha | não |

### `texto`

![Layout texto do tema Editorial](preview/04-texto.png)

Título à esquerda e texto em Markdown em duas colunas. Use para: explicação que precisa de parágrafos.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |

### `destaque`

![Layout destaque do tema Editorial](preview/05-destaque.png)

Frase grande com barra turquesa e autoria. Use para: citação ou frase para guardar.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `frase` | texto de uma linha | sim |
| `autor` | texto de uma linha | não |

### `dados`

![Layout dados do tema Editorial](preview/06-dados.png)

Título e uma fileira de números com legenda, separados por fios. Use para: dois a quatro números lado a lado.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `dados` | lista de objetos | sim |

### `lista`

![Layout lista do tema Editorial](preview/07-lista.png)

Título à esquerda e itens numerados com fios à direita. Use para: passos ou tópicos.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `itens` | lista de textos | sim |

### `imagem`

![Layout imagem do tema Editorial](preview/08-imagem.png)

Imagem sangrada à direita e título com legenda à esquerda. Use para: foto, captura ou diagrama.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `imagem` | nome do arquivo de imagem ou vídeo (pasta da apresentação, assets/images ou assets/videos) | sim |
| `legenda` | texto de uma linha | não |

### `encerramento`

![Layout encerramento do tema Editorial](preview/09-encerramento.png)

Fundo petróleo, manchete final e endereço. Use para: último slide.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `apoio` | texto de uma linha | não |
| `link` | texto de uma linha | não |

## Cuidados

- A manchete carrega o slide: escreva uma afirmação curta.
- Use o layout texto com parcimônia, porque coluna longa é para ler, não para projetar.
- No layout dados, mostre só números que o material traz.
