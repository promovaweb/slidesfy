---
name: slidesfy-theme-minimal
description: Escreve e converte slides no tema Minimal do Slidesfy, o framework de slides da Promovaweb. Tema de uma ideia por slide, com muito espaço vazio. Use quando o slidesfy.toml da pasta ou o frontmatter de um slide trouxer tema minimal, quando a pessoa pedir slides no tema Minimal, ou quando pedir para converter um Markdown para a estrutura deste tema. Proporção 16:9. Layouts capa, frase, palavra, lista, imagem-cheia, fim.
---

# Slidesfy: tema Minimal

Esta skill traz a estrutura de Markdown do tema `minimal`. Cada tema do Slidesfy tem os seus layouts e os seus campos. Um slide escrito para outro tema precisa ser convertido para os layouts daqui.

Este arquivo é gerado por `slidesfy/scripts/gerar.ts` a partir de `slidesfy/src/temas/`. Para mudar a estrutura, altere a definição do tema e gere de novo.

## O tema

| Item | Valor |
| --- | --- |
| Identificador | `minimal` |
| Proporção | 16:9, desenhado em 1920 × 1080 |
| Layouts | 6 |

Fundo claro, um único elemento por slide alinhado ao centro vertical, tipografia grande em Manrope e um ponto turquesa como única marca. Sem trilha e sem etiquetas.

## Quando usar

- Palestra em que a fala carrega o conteúdo.
- Abertura e fechamento de evento.
- Apresentação curta, de cinco a dez minutos.

## Estrutura do arquivo

Cada apresentação é uma pasta com um ou mais arquivos Markdown, lidos em ordem alfabética. O arquivo é uma sequência de blocos de frontmatter YAML entre linhas `---`. O primeiro bloco é o cabeçalho da apresentação. Cada bloco seguinte é um slide.

```markdown
---
apresentacao: "Título da apresentação"
etiqueta: "Aula 01"
tema: "minimal"
---

---
layout: "capa"
titulo: "Menos"
apoio: "O que o Getting Real ensina sobre começar."
fala: "O que o apresentador faz neste slide."
---
```

O tema de um slide vem do campo `tema` do próprio slide. Sem ele, vale o `tema` do cabeçalho da apresentação e, por último, o `tema` do `slidesfy.toml` da pasta. Uma apresentação pode misturar temas: escreva cada slide na estrutura do tema dele e carregue a skill daquele tema.

Dentro do texto de um slide, não use uma linha só com `---`, porque ela abre outro bloco.

## Campos gerais

Valem em todo slide, de qualquer tema.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `tema` | texto de uma linha | não | Tema do slide. Sem ele, vale o tema da apresentação ou o da coleção. |
| `layout` | texto de uma linha | sim | Layout do tema que desenha o slide. |
| `fala` | texto de uma linha | não | Nota do apresentador. Aparece só no painel e na impressão com notas. |
| `parte` | texto de uma linha | não | Abre uma parte da apresentação com este nome. Os slides seguintes pertencem a ela. |
| `rotulo` | texto de uma linha | não | Troca a etiqueta do layout neste slide. |
| `som` | texto de uma linha | não | Com true, o vídeo do slide toca com som na janela do público. Sem ele, o vídeo toca mudo. |

## Layouts

| Layout | Use para |
| --- | --- |
| `capa` | Primeiro slide. |
| `frase` | Cada ideia da fala. |
| `palavra` | Ponto de virada. |
| `lista` | Poucos pontos. |
| `imagem-cheia` | Foto ou captura que fala sozinha. |
| `fim` | Último slide. |

### `capa`

Título e uma linha, com o ponto turquesa. Use para: primeiro slide.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Título. |
| `apoio` | texto de uma linha | não | Linha de apoio. |

```markdown
---
layout: "capa"
titulo: "Menos"
apoio: "O que o Getting Real ensina sobre começar."
fala: "O que o apresentador faz neste slide."
---
```

### `frase`

Uma frase centralizada na altura do slide. Use para: cada ideia da fala.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `frase` | texto de uma linha | sim | A frase. |

```markdown
---
layout: "frase"
frase: "Para lançar, bastou cortar um item da lista."
fala: "O que o apresentador faz neste slide."
---
```

### `palavra`

Uma palavra gigante e uma linha pequena. Use para: ponto de virada.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `palavra` | texto de uma linha | sim | Uma ou duas palavras. |
| `apoio` | texto de uma linha | não | Linha pequena abaixo. |

```markdown
---
layout: "palavra"
palavra: "Corte"
apoio: "A metade que importa fica."
fala: "O que o apresentador faz neste slide."
---
```

### `lista`

Título pequeno e itens grandes, sem marcador. Use para: poucos pontos.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | não | Título pequeno. |
| `itens` | lista de textos | sim | Itens. Entram um por vez. Os itens entram um por vez a cada avanço. |

```markdown
---
layout: "lista"
titulo: "Nesta semana"
itens:
  - "Escreva o problema"
  - "Reserve duas horas"
  - "Mostre a dois clientes"
fala: "O que o apresentador faz neste slide."
---
```

### `imagem-cheia`

Imagem ocupando o slide inteiro, com legenda em faixa. Use para: foto ou captura que fala sozinha.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `imagem` | nome do arquivo de imagem ou vídeo (pasta da apresentação, assets/images ou assets/videos) | sim | Imagem ou vídeo: na pasta da apresentação, em assets/images ou em assets/videos. |
| `legenda` | texto de uma linha | não | Legenda. |

```markdown
---
layout: "imagem-cheia"
imagem: "exemplo.svg"
legenda: "A primeira versão, no dia do lançamento."
fala: "O que o apresentador faz neste slide."
---
```

### `fim`

Mensagem final e endereço. Use para: último slide.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Mensagem final. |
| `link` | texto de uma linha | não | Endereço. |

```markdown
---
layout: "fim"
titulo: "Comece hoje"
link: "promovaweb.com"
fala: "O que o apresentador faz neste slide."
---
```

## Roteiro neste tema

- Abra com capa.
- Use frase como base e palavra para os pontos de virada.
- Feche com fim.

## Converter um Markdown para este tema

1. Leia o arquivo de origem inteiro e separe as ideias, uma por slide.
2. Para cada ideia, escolha o layout pela tabela "Layouts". Quando a ideia não couber em um layout, divida em dois slides.
3. Escreva o bloco do slide com `layout` e os campos da tabela do layout. Use só os nomes de campo desta skill, em minúsculas e sem acento.
4. Copie o texto da origem sem inventar caso, número, depoimento ou citação. O que a origem não traz fica de fora.
5. Escreva o campo `fala` de cada slide com o que o apresentador conta além da tela.
6. Marque o começo de cada parte com o campo geral `parte`.
7. Slide vindo de outro tema: troque o `layout` pelo equivalente daqui e renomeie os campos. Campo sem equivalente vai para a `fala`.

## Cuidados

- A tela mostra pouco: a nota de fala precisa trazer o conteúdo.
- No layout palavra, use uma ou duas palavras.
- Imagem cheia pede arquivo em alta resolução.
- Texto longo é reduzido automaticamente para caber no slide. Prefira dividir o slide a depender da redução.

## Conferência

1. Rode `slidesfy doctor <pasta>`. Ele confere cada slide contra os layouts e campos deste tema e sai com o exit code 10 quando algum slide falha. A tool MCP `slides_doctor` dá o mesmo diagnóstico.
2. Suba `slidesfy serve <pasta>` e abra `/<apresentacao>/imprimir` para ver todos os slides sem animação.
3. Abra o painel da apresentação e passe pelos slides lendo a `fala`. O contorno tracejado mostra a área da câmera.
4. A vitrine deste tema fica em `themes/minimal/`, com a apresentação de exemplo e os prints reais de cada layout em `preview/`.
