# Tema Poster

Tema em 4:3 com tipografia enorme e blocos de cor, como um cartaz. Proporção 4:3, desenhado em 1440 × 1080.

![Capa do tema Poster](preview/01-capa.png)

Proporção 4:3, fundos inteiros em petróleo, turquesa ou claro, alternados pelo layout. Uma frase ou um número ocupa quase o slide inteiro, em Manrope 800.

## Quando usar

- Abertura de evento e palestra curta.
- Vinheta entre blocos de uma aula.
- Slides para rede social em 4:3.

## Como usar

No `slidesfy.json` do projeto, `"tema": "poster"`. Em um slide só, `"tema": "poster"` no objeto do slide. O projeto de exemplo deste tema está em [slidesfy.json](slidesfy.json), com um slide de cada layout, e a skill `slidesfy-theme-poster` traz o modelo completo para um agente escrever os slides.

## Layouts

### `capa`

![Layout capa do tema Poster](preview/01-capa.png)

Título gigante sobre petróleo, com círculo turquesa. Use para: primeiro slide.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |

### `frase`

![Layout frase do tema Poster](preview/02-frase.png)

Uma frase ocupando o slide. Use para: afirmação forte.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `frase` | texto | sim |
| `fundo` | texto | não |

### `numero`

![Layout numero do tema Poster](preview/03-numero.png)

Número gigante com legenda embaixo. Use para: um dado.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `numero` | texto | sim |
| `legenda` | texto | sim |
| `fundo` | texto | não |

### `lista`

![Layout lista do tema Poster](preview/04-lista.png)

Título e itens grandes, numerados. Use para: três ou quatro pontos.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |
| `fundo` | texto | não |

### `pergunta`

![Layout pergunta do tema Poster](preview/05-pergunta.png)

Pergunta gigante com ponto de interrogação ao fundo. Use para: chamar a turma a responder.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `pergunta` | texto | sim |
| `apoio` | texto | não |
| `fundo` | texto | não |

### `imagem`

![Layout imagem do tema Poster](preview/06-imagem.png)

Imagem ou vídeo ocupando o slide, com uma frase grande por cima. Use para: foto, captura ou vídeo curto que abre um bloco.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `imagem` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | sim |
| `frase` | texto | não |

### `fim`

![Layout fim do tema Poster](preview/07-fim.png)

Mensagem final e endereço. Use para: último slide.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `link` | texto | não |

## Cuidados

- Cada slide leva uma frase só.
- Não use para conteúdo que precisa de leitura detalhada.
- O campo fundo aceita petroleo, turquesa ou claro.
