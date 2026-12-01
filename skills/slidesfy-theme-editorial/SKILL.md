---
name: slidesfy-theme-editorial
description: Escreve e converte slides no tema Editorial do Slidesfy, o framework de slides da Promovaweb. Tema de revista, com manchetes enormes, fios e colunas de texto. Use quando o slidesfy.toml da pasta ou o frontmatter de um slide trouxer tema editorial, quando a pessoa pedir slides no tema Editorial, ou quando pedir para converter um Markdown para a estrutura deste tema. Proporção 16:9. Layouts capa, abertura, manchete, texto, destaque, dados, lista, imagem, encerramento.
---

# Slidesfy: tema Editorial

Esta skill traz a estrutura de Markdown do tema `editorial`. Cada tema do Slidesfy tem os seus layouts e os seus campos. Um slide escrito para outro tema precisa ser convertido para os layouts daqui.

Este arquivo é gerado por `slidesfy/scripts/gerar.ts` a partir de `slidesfy/src/temas/`. Para mudar a estrutura, altere a definição do tema e gere de novo.

## O tema

| Item | Valor |
| --- | --- |
| Identificador | `editorial` |
| Proporção | 16:9, desenhado em 1920 × 1080 |
| Layouts | 9 |

Papel claro, fio petróleo no alto com a etiqueta e o número da página, manchetes em Manrope de até 170 px e texto em duas colunas. Aberturas em petróleo com um numeral gigante.

## Quando usar

- Palestra de conceito e apresentação de ideias.
- Relatório e retrospectiva com números.
- Conteúdo com texto corrido que precisa de leitura confortável.

## Estrutura do arquivo

Cada apresentação é uma pasta com um ou mais arquivos Markdown, lidos em ordem alfabética. O arquivo é uma sequência de blocos de frontmatter YAML entre linhas `---`. O primeiro bloco é o cabeçalho da apresentação. Cada bloco seguinte é um slide.

```markdown
---
apresentacao: "Título da apresentação"
etiqueta: "Aula 01"
tema: "editorial"
---

---
layout: "capa"
titulo: "O código ficou barato"
apoio: "O que muda para o profissional que monta sistemas."
edicao: "Dezembro de 2026"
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
| `abertura` | Começo de cada parte. |
| `manchete` | Afirmação principal de um trecho. |
| `texto` | Explicação que precisa de parágrafos. |
| `destaque` | Citação ou frase para guardar. |
| `dados` | Dois a quatro números lado a lado. |
| `lista` | Passos ou tópicos. |
| `imagem` | Foto, captura ou diagrama. |
| `encerramento` | Último slide. |

### `capa`

Manchete gigante sobre papel claro, com a edição no fio do alto. Use para: primeiro slide.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Manchete do slide. |
| `apoio` | texto de uma linha | não | Linha fina abaixo da manchete. |
| `edicao` | texto de uma linha | não | Data, número ou nome da edição. |

```markdown
---
layout: "capa"
titulo: "O código ficou barato"
apoio: "O que muda para o profissional que monta sistemas."
edicao: "Dezembro de 2026"
fala: "O que o apresentador faz neste slide."
---
```

### `abertura`

Fundo petróleo com o numeral da parte em tamanho gigante. Use para: começo de cada parte.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Manchete do slide. |
| `apoio` | texto de uma linha | não | Frase que apresenta a parte. |

```markdown
---
layout: "abertura"
parte: "O problema"
titulo: "O problema"
apoio: "Por que tanto sistema pronto continua sem cliente."
fala: "O que o apresentador faz neste slide."
---
```

### `manchete`

Uma manchete de largura inteira e uma linha fina. Use para: afirmação principal de um trecho.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Manchete do slide. |
| `apoio` | texto de uma linha | não | Linha fina. |

```markdown
---
layout: "manchete"
titulo: "Escolher o que construir virou o trabalho"
apoio: "Com o agente escrevendo o código, sobra a parte que ninguém faz por você."
fala: "O que o apresentador faz neste slide."
---
```

### `texto`

Título à esquerda e texto em Markdown em duas colunas. Use para: explicação que precisa de parágrafos. O texto em Markdown abaixo do frontmatter vira o conteúdo do slide.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Manchete do slide. |

```markdown
---
layout: "texto"
titulo: "Como ler este material"
fala: "O que o apresentador faz neste slide."
---

Cada parte abre com uma pergunta do público.

A resposta vem em **uma manchete**, um número ou uma frase em destaque.

- Leia a manchete
- Olhe o número
- Guarde a frase
```

### `destaque`

Frase grande com barra turquesa e autoria. Use para: citação ou frase para guardar.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `frase` | texto de uma linha | sim | A frase em destaque. |
| `autor` | texto de uma linha | não | Autor ou fonte da frase. |

```markdown
---
layout: "destaque"
frase: "Fazer menos não autoriza fazer mal feito."
autor: "Luiz Eduardo, na aula 1"
fala: "O que o apresentador faz neste slide."
---
```

### `dados`

Título e uma fileira de números com legenda, separados por fios. Use para: dois a quatro números lado a lado.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Manchete do slide. |
| `dados` | lista de objetos com as chaves `valor` e `legenda` | sim | Cada item traz valor e legenda. |

```markdown
---
layout: "dados"
titulo: "O plano em números"
dados:
  - valor: "12"
    legenda: "meses de acompanhamento"
  - valor: "16"
    legenda: "aulas no percurso"
  - valor: "90"
    legenda: "dias para a primeira versão"
fala: "O que o apresentador faz neste slide."
---
```

### `lista`

Título à esquerda e itens numerados com fios à direita. Use para: passos ou tópicos.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Manchete do slide. |
| `itens` | lista de textos | sim | Itens da lista. Entram um por vez. Os itens entram um por vez a cada avanço. |

```markdown
---
layout: "lista"
titulo: "Três tarefas para a semana"
itens:
  - "Escreva o problema"
  - "Reserve duas horas por dia"
  - "Mostre a ideia a dois clientes"
fala: "O que o apresentador faz neste slide."
---
```

### `imagem`

Imagem sangrada à direita e título com legenda à esquerda. Use para: foto, captura ou diagrama.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Manchete do slide. |
| `imagem` | nome do arquivo de imagem ou vídeo (pasta da apresentação, assets/images ou assets/videos) | sim | Imagem ou vídeo: na pasta da apresentação, em assets/images ou em assets/videos. |
| `legenda` | texto de uma linha | não | Legenda. |

```markdown
---
layout: "imagem"
titulo: "A primeira tela"
imagem: "exemplo.svg"
legenda: "A versão mostrada ao primeiro cliente."
fala: "O que o apresentador faz neste slide."
---
```

### `encerramento`

Fundo petróleo, manchete final e endereço. Use para: último slide.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Manchete do slide. |
| `apoio` | texto de uma linha | não | Frase final. |
| `link` | texto de uma linha | não | Endereço. |

```markdown
---
layout: "encerramento"
titulo: "Comece nesta semana"
apoio: "As três tarefas cabem em sete dias."
link: "promovaweb.com"
fala: "O que o apresentador faz neste slide."
---
```

## Roteiro neste tema

- Abra com capa e marque cada bloco com abertura e o campo geral parte.
- Alterne manchete, destaque e dados para dar ritmo de revista.
- Feche com encerramento.

## Converter um Markdown para este tema

1. Leia o arquivo de origem inteiro e separe as ideias, uma por slide.
2. Para cada ideia, escolha o layout pela tabela "Layouts". Quando a ideia não couber em um layout, divida em dois slides.
3. Escreva o bloco do slide com `layout` e os campos da tabela do layout. Use só os nomes de campo desta skill, em minúsculas e sem acento.
4. Copie o texto da origem sem inventar caso, número, depoimento ou citação. O que a origem não traz fica de fora.
5. Escreva o campo `fala` de cada slide com o que o apresentador conta além da tela.
6. Marque o começo de cada parte com o campo geral `parte`.
7. Slide vindo de outro tema: troque o `layout` pelo equivalente daqui e renomeie os campos. Campo sem equivalente vai para a `fala`.

## Cuidados

- A manchete carrega o slide: escreva uma afirmação curta.
- Use o layout texto com parcimônia, porque coluna longa é para ler, não para projetar.
- No layout dados, mostre só números que o material traz.
- Texto longo é reduzido automaticamente para caber no slide. Prefira dividir o slide a depender da redução.

## Conferência

1. Rode `slidesfy doctor <pasta>`. Ele confere cada slide contra os layouts e campos deste tema e sai com o exit code 10 quando algum slide falha. A tool MCP `slides_doctor` dá o mesmo diagnóstico.
2. Suba `slidesfy serve <pasta>` e abra `/<apresentacao>/imprimir` para ver todos os slides sem animação.
3. Abra o painel da apresentação e passe pelos slides lendo a `fala`. O contorno tracejado mostra a área da câmera.
4. A vitrine deste tema fica em `themes/editorial/`, com a apresentação de exemplo e os prints reais de cada layout em `preview/`.
