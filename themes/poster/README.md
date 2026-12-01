# Tema Poster

Tema em 4:3 com tipografia enorme e blocos de cor, como um cartaz. Proporção 4:3, desenhado em 1440 × 1080.

![Capa do tema Poster](preview/01-capa.png)

Proporção 4:3, fundos inteiros em petróleo, turquesa ou claro, alternados pelo layout. Uma frase ou um número ocupa quase o slide inteiro, em Manrope 800.

## Quando usar

- Abertura de evento e palestra curta.
- Vinheta entre blocos de uma aula.
- Slides para rede social em 4:3.

## Como usar

No `slidesfy.toml` da pasta, `tema = "poster"`. Em um slide, `tema: poster` no frontmatter. A apresentação de exemplo deste tema está em [slides.md](slides.md), com um slide de cada layout, e a skill `slidesfy-theme-poster` traz a estrutura completa para um agente escrever os slides.

## Layouts

### `capa`

![Layout capa do tema Poster](preview/01-capa.png)

Título gigante sobre petróleo, com círculo turquesa. Use para: primeiro slide.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `apoio` | texto de uma linha | não |

### `frase`

![Layout frase do tema Poster](preview/02-frase.png)

Uma frase ocupando o slide. Use para: afirmação forte.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `frase` | texto de uma linha | sim |
| `fundo` | texto de uma linha | não |

### `numero`

![Layout numero do tema Poster](preview/03-numero.png)

Número gigante com legenda embaixo. Use para: um dado.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `numero` | texto de uma linha | sim |
| `legenda` | texto de uma linha | sim |
| `fundo` | texto de uma linha | não |

### `lista`

![Layout lista do tema Poster](preview/04-lista.png)

Título e itens grandes, numerados. Use para: três ou quatro pontos.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `itens` | lista de textos | sim |
| `fundo` | texto de uma linha | não |

### `pergunta`

![Layout pergunta do tema Poster](preview/05-pergunta.png)

Pergunta gigante com ponto de interrogação ao fundo. Use para: chamar a turma a responder.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `pergunta` | texto de uma linha | sim |
| `apoio` | texto de uma linha | não |
| `fundo` | texto de uma linha | não |

### `imagem`

![Layout imagem do tema Poster](preview/06-imagem.png)

Imagem ou vídeo ocupando o slide, com uma frase grande por cima. Use para: foto, captura ou vídeo curto que abre um bloco.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `imagem` | nome do arquivo de imagem ou vídeo (pasta da apresentação, assets/images ou assets/videos) | sim |
| `frase` | texto de uma linha | não |

### `fim`

![Layout fim do tema Poster](preview/07-fim.png)

Mensagem final e endereço. Use para: último slide.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `link` | texto de uma linha | não |

## Cuidados

- Cada slide leva uma frase só.
- Não use para conteúdo que precisa de leitura detalhada.
- O campo fundo aceita petroleo, turquesa ou claro.
