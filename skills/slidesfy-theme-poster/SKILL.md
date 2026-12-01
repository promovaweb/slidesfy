---
name: slidesfy-theme-poster
description: Escreve e converte slides no tema Poster do Slidesfy, o framework de slides da Promovaweb. Tema em 4:3 com tipografia enorme e blocos de cor, como um cartaz. Use quando o slidesfy.toml da pasta ou o frontmatter de um slide trouxer tema poster, quando a pessoa pedir slides no tema Poster, ou quando pedir para converter um Markdown para a estrutura deste tema. Proporção 4:3. Layouts capa, frase, numero, lista, pergunta, imagem, fim.
---

# Slidesfy: tema Poster

Esta skill traz a estrutura de Markdown do tema `poster`. Cada tema do Slidesfy tem os seus layouts e os seus campos. Um slide escrito para outro tema precisa ser convertido para os layouts daqui.

Este arquivo é gerado por `slidesfy/scripts/gerar.ts` a partir de `slidesfy/src/temas/`. Para mudar a estrutura, altere a definição do tema e gere de novo.

## O tema

| Item | Valor |
| --- | --- |
| Identificador | `poster` |
| Proporção | 4:3, desenhado em 1440 × 1080 |
| Layouts | 7 |

Proporção 4:3, fundos inteiros em petróleo, turquesa ou claro, alternados pelo layout. Uma frase ou um número ocupa quase o slide inteiro, em Manrope 800.

## Quando usar

- Abertura de evento e palestra curta.
- Vinheta entre blocos de uma aula.
- Slides para rede social em 4:3.

## Estrutura do arquivo

Cada apresentação é uma pasta com um ou mais arquivos Markdown, lidos em ordem alfabética. O arquivo é uma sequência de blocos de frontmatter YAML entre linhas `---`. O primeiro bloco é o cabeçalho da apresentação. Cada bloco seguinte é um slide.

```markdown
---
apresentacao: "Título da apresentação"
etiqueta: "Aula 01"
tema: "poster"
---

---
layout: "capa"
titulo: "Comece pequeno"
apoio: "Aula aberta da Promovaweb."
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
| `frase` | Afirmação forte. |
| `numero` | Um dado. |
| `lista` | Três ou quatro pontos. |
| `pergunta` | Chamar a turma a responder. |
| `imagem` | Foto, captura ou vídeo curto que abre um bloco. |
| `fim` | Último slide. |

### `capa`

Título gigante sobre petróleo, com círculo turquesa. Use para: primeiro slide.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Título. |
| `apoio` | texto de uma linha | não | Linha de apoio. |

```markdown
---
layout: "capa"
titulo: "Comece pequeno"
apoio: "Aula aberta da Promovaweb."
fala: "O que o apresentador faz neste slide."
---
```

### `frase`

Uma frase ocupando o slide. Use para: afirmação forte.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `frase` | texto de uma linha | sim | A frase. |
| `fundo` | texto de uma linha | não | petroleo, turquesa ou claro. |

```markdown
---
layout: "frase"
frase: "O não você já tem, então conquiste o sim."
fundo: "turquesa"
fala: "O que o apresentador faz neste slide."
---
```

### `numero`

Número gigante com legenda embaixo. Use para: um dado.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `numero` | texto de uma linha | sim | O número. |
| `legenda` | texto de uma linha | sim | O que ele mede. |
| `fundo` | texto de uma linha | não | petroleo, turquesa ou claro. |

```markdown
---
layout: "numero"
numero: "90"
legenda: "dias para a primeira versão no ar"
fundo: "claro"
fala: "O que o apresentador faz neste slide."
---
```

### `lista`

Título e itens grandes, numerados. Use para: três ou quatro pontos.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Título. |
| `itens` | lista de textos | sim | Itens. Entram um por vez. Os itens entram um por vez a cada avanço. |
| `fundo` | texto de uma linha | não | petroleo, turquesa ou claro. |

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

### `pergunta`

Pergunta gigante com ponto de interrogação ao fundo. Use para: chamar a turma a responder.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `pergunta` | texto de uma linha | sim | A pergunta. |
| `apoio` | texto de uma linha | não | Como responder. |
| `fundo` | texto de uma linha | não | petroleo, turquesa ou claro. |

```markdown
---
layout: "pergunta"
pergunta: "Qual sistema você quer montar?"
apoio: "Responda no chat, em duas frases."
fala: "O que o apresentador faz neste slide."
---
```

### `imagem`

Imagem ou vídeo ocupando o slide, com uma frase grande por cima. Use para: foto, captura ou vídeo curto que abre um bloco.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `imagem` | nome do arquivo de imagem ou vídeo (pasta da apresentação, assets/images ou assets/videos) | sim | Imagem ou vídeo: na pasta da apresentação, em assets/images ou em assets/videos. |
| `frase` | texto de uma linha | não | Frase sobre a imagem. |

```markdown
---
layout: "imagem"
imagem: "exemplo.svg"
frase: "A primeira versão foi ao ar assim."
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
titulo: "Até a próxima aula"
link: "promovaweb.com"
fala: "O que o apresentador faz neste slide."
---
```

## Roteiro neste tema

- Abra com capa.
- Encadeie frase, numero e pergunta, trocando o fundo a cada slide.
- Use lista no máximo uma vez e feche com fim.

## Converter um Markdown para este tema

1. Leia o arquivo de origem inteiro e separe as ideias, uma por slide.
2. Para cada ideia, escolha o layout pela tabela "Layouts". Quando a ideia não couber em um layout, divida em dois slides.
3. Escreva o bloco do slide com `layout` e os campos da tabela do layout. Use só os nomes de campo desta skill, em minúsculas e sem acento.
4. Copie o texto da origem sem inventar caso, número, depoimento ou citação. O que a origem não traz fica de fora.
5. Escreva o campo `fala` de cada slide com o que o apresentador conta além da tela.
6. Marque o começo de cada parte com o campo geral `parte`.
7. Slide vindo de outro tema: troque o `layout` pelo equivalente daqui e renomeie os campos. Campo sem equivalente vai para a `fala`.

## Cuidados

- Cada slide leva uma frase só.
- Não use para conteúdo que precisa de leitura detalhada.
- O campo fundo aceita petroleo, turquesa ou claro.
- Texto longo é reduzido automaticamente para caber no slide. Prefira dividir o slide a depender da redução.

## Conferência

1. Rode `slidesfy doctor <pasta>`. Ele confere cada slide contra os layouts e campos deste tema e sai com o exit code 10 quando algum slide falha. A tool MCP `slides_doctor` dá o mesmo diagnóstico.
2. Suba `slidesfy serve <pasta>` e abra `/<apresentacao>/imprimir` para ver todos os slides sem animação.
3. Abra o painel da apresentação e passe pelos slides lendo a `fala`. O contorno tracejado mostra a área da câmera.
4. A vitrine deste tema fica em `themes/poster/`, com a apresentação de exemplo e os prints reais de cada layout em `preview/`.
