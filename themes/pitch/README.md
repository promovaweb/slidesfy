# Tema Pitch

Tema de apresentação comercial, do problema à chamada para ação. Proporção 16:9, desenhado em 1920 × 1080.

![Capa do tema Pitch](preview/01-capa.png)

Painel petróleo à esquerda com o título e área clara à direita com o conteúdo. Cartões brancos para benefícios, depoimento em destaque e pílula turquesa na chamada.

## Quando usar

- Apresentação de um plano, de um curso ou de um serviço.
- Proposta para cliente.
- Aula aberta que termina em convite.

## Como usar

No `slidesfy.toml` da pasta, `tema = "pitch"`. Em um slide, `tema: pitch` no frontmatter. A apresentação de exemplo deste tema está em [slides.md](slides.md), com um slide de cada layout, e a skill `slidesfy-theme-pitch` traz a estrutura completa para um agente escrever os slides.

## Layouts

### `capa`

![Layout capa do tema Pitch](preview/01-capa.png)

Título grande sobre petróleo com círculo turquesa. Use para: primeiro slide.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `apoio` | texto de uma linha | não |

### `problema`

![Layout problema do tema Pitch](preview/02-problema.png)

Painel com o título e lista de dores à direita. Use para: situação atual do público.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `itens` | lista de textos | sim |

### `solucao`

![Layout solucao do tema Pitch](preview/03-solucao.png)

Painel com o título e a explicação à direita, com imagem opcional. Use para: como a oferta resolve.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `apoio` | texto de uma linha | sim |
| `imagem` | nome do arquivo de imagem ou vídeo (pasta da apresentação, assets/images ou assets/videos) | não |

### `beneficios`

![Layout beneficios do tema Pitch](preview/04-beneficios.png)

Título e cartões em grade. Use para: o que o cliente ganha.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `cartoes` | lista de objetos | sim |

### `prova`

![Layout prova do tema Pitch](preview/05-prova.png)

Depoimento em destaque com autoria. Use para: fala real de cliente ou aluno.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `depoimento` | texto de uma linha | sim |
| `autor` | texto de uma linha | sim |
| `cargo` | texto de uma linha | não |

### `plano`

![Layout plano do tema Pitch](preview/06-plano.png)

Lista de inclusões com marcas de conferência. Use para: conteúdo da oferta.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `itens` | lista de textos | sim |
| `observacao` | texto de uma linha | não |

### `chamada`

![Layout chamada do tema Pitch](preview/07-chamada.png)

Chamada para ação com o endereço em pílula turquesa. Use para: último slide.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `apoio` | texto de uma linha | não |
| `link` | texto de uma linha | sim |

## Cuidados

- Depoimento só com texto e autoria reais.
- Não escreva preço sem a confirmação da pessoa responsável pela oferta.
- Cada benefício descreve o que o cliente passa a conseguir.
