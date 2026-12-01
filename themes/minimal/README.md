# Tema Minimal

Tema de uma ideia por slide, com muito espaço vazio. Proporção 16:9, desenhado em 1920 × 1080.

![Capa do tema Minimal](preview/01-capa.png)

Fundo claro, um único elemento por slide alinhado ao centro vertical, tipografia grande em Manrope e um ponto turquesa como única marca. Sem trilha e sem etiquetas.

## Quando usar

- Palestra em que a fala carrega o conteúdo.
- Abertura e fechamento de evento.
- Apresentação curta, de cinco a dez minutos.

## Como usar

No `slidesfy.json` do projeto, `"tema": "minimal"`. Em um slide só, `"tema": "minimal"` no objeto do slide. O projeto de exemplo deste tema está em [slidesfy.json](slidesfy.json), com um slide de cada layout, e a skill `slidesfy-theme-minimal` traz o modelo completo para um agente escrever os slides.

## Layouts

### `capa`

![Layout capa do tema Minimal](preview/01-capa.png)

Título e uma linha, com o ponto turquesa. Use para: primeiro slide.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |

### `frase`

![Layout frase do tema Minimal](preview/02-frase.png)

Uma frase centralizada na altura do slide. Use para: cada ideia da fala.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `frase` | texto | sim |

### `palavra`

![Layout palavra do tema Minimal](preview/03-palavra.png)

Uma palavra gigante e uma linha pequena. Use para: ponto de virada.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `palavra` | texto | sim |
| `apoio` | texto | não |

### `lista`

![Layout lista do tema Minimal](preview/04-lista.png)

Título pequeno e itens grandes, sem marcador. Use para: poucos pontos.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | não |
| `itens` | lista de textos | sim |

### `imagem-cheia`

![Layout imagem-cheia do tema Minimal](preview/05-imagem-cheia.png)

Imagem ocupando o slide inteiro, com legenda em faixa. Use para: foto ou captura que fala sozinha.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `imagem` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | sim |
| `legenda` | texto | não |

### `fim`

![Layout fim do tema Minimal](preview/06-fim.png)

Mensagem final e endereço. Use para: último slide.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `link` | texto | não |

## Cuidados

- A tela mostra pouco: a nota de fala precisa trazer o conteúdo.
- No layout palavra, use uma ou duas palavras.
- Imagem cheia pede arquivo em alta resolução.
