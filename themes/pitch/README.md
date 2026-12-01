# Tema Pitch

Tema de apresentação comercial, do problema à chamada para ação. Proporção 16:9, desenhado em 1920 × 1080.

![Capa do tema Pitch](preview/01-capa.png)

Painel petróleo à esquerda com o título e área clara à direita com o conteúdo. Cartões brancos para benefícios, depoimento em destaque e pílula turquesa na chamada.

## Quando usar

- Apresentação de um plano, de um curso ou de um serviço.
- Proposta para cliente.
- Aula aberta que termina em convite.

## Como usar

No `slidesfy.json` do projeto, `"tema": "pitch"`. Em um slide só, `"tema": "pitch"` no objeto do slide. O projeto de exemplo deste tema está em [slidesfy.json](slidesfy.json), com um slide de cada layout, e a skill `slidesfy-theme-pitch` traz o modelo completo para um agente escrever os slides.

## Layouts

### `capa`

![Layout capa do tema Pitch](preview/01-capa.png)

Título grande sobre petróleo com círculo turquesa. Use para: primeiro slide.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |

### `problema`

![Layout problema do tema Pitch](preview/02-problema.png)

Painel com o título e lista de dores à direita. Use para: situação atual do público.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |

### `solucao`

![Layout solucao do tema Pitch](preview/03-solucao.png)

Painel com o título e a explicação à direita, com imagem opcional. Use para: como a oferta resolve.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | sim |
| `imagem` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | não |

### `beneficios`

![Layout beneficios do tema Pitch](preview/04-beneficios.png)

Título e cartões em grade. Use para: o que o cliente ganha.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `cartoes` | lista de objetos | sim |

### `prova`

![Layout prova do tema Pitch](preview/05-prova.png)

Depoimento em destaque com autoria. Use para: fala real de cliente ou aluno.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `depoimento` | texto | sim |
| `autor` | texto | sim |
| `cargo` | texto | não |

### `plano`

![Layout plano do tema Pitch](preview/06-plano.png)

Lista de inclusões com marcas de conferência. Use para: conteúdo da oferta.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |
| `observacao` | texto | não |

### `chamada`

![Layout chamada do tema Pitch](preview/07-chamada.png)

Chamada para ação com o endereço em pílula turquesa. Use para: último slide.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |
| `link` | texto | sim |

## Cuidados

- Depoimento só com texto e autoria reais.
- Não escreva preço sem a confirmação da pessoa responsável pela oferta.
- Cada benefício descreve o que o cliente passa a conseguir.
