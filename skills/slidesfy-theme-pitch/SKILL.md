---
name: slidesfy-theme-pitch
description: Escreve e converte slides no tema Pitch do Slidesfy, o framework de slides da Promovaweb. Tema de apresentação comercial, do problema à chamada para ação. Use quando o slidesfy.toml da pasta ou o frontmatter de um slide trouxer tema pitch, quando a pessoa pedir slides no tema Pitch, ou quando pedir para converter um Markdown para a estrutura deste tema. Proporção 16:9. Layouts capa, problema, solucao, beneficios, prova, plano, chamada.
---

# Slidesfy: tema Pitch

Esta skill traz a estrutura de Markdown do tema `pitch`. Cada tema do Slidesfy tem os seus layouts e os seus campos. Um slide escrito para outro tema precisa ser convertido para os layouts daqui.

Este arquivo é gerado por `slidesfy/scripts/gerar.ts` a partir de `slidesfy/src/temas/`. Para mudar a estrutura, altere a definição do tema e gere de novo.

## O tema

| Item | Valor |
| --- | --- |
| Identificador | `pitch` |
| Proporção | 16:9, desenhado em 1920 × 1080 |
| Layouts | 7 |

Painel petróleo à esquerda com o título e área clara à direita com o conteúdo. Cartões brancos para benefícios, depoimento em destaque e pílula turquesa na chamada.

## Quando usar

- Apresentação de um plano, de um curso ou de um serviço.
- Proposta para cliente.
- Aula aberta que termina em convite.

## Estrutura do arquivo

Cada apresentação é uma pasta com um ou mais arquivos Markdown, lidos em ordem alfabética. O arquivo é uma sequência de blocos de frontmatter YAML entre linhas `---`. O primeiro bloco é o cabeçalho da apresentação. Cada bloco seguinte é um slide.

```markdown
---
apresentacao: "Título da apresentação"
etiqueta: "Aula 01"
tema: "pitch"
---

---
layout: "capa"
titulo: "O Plano Founders"
apoio: "Doze meses ao lado do seu projeto."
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
| `problema` | Situação atual do público. |
| `solucao` | Como a oferta resolve. |
| `beneficios` | O que o cliente ganha. |
| `prova` | Fala real de cliente ou aluno. |
| `plano` | Conteúdo da oferta. |
| `chamada` | Último slide. |

### `capa`

Título grande sobre petróleo com círculo turquesa. Use para: primeiro slide.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Título do slide. |
| `apoio` | texto de uma linha | não | Promessa em uma frase. |

```markdown
---
layout: "capa"
titulo: "O Plano Founders"
apoio: "Doze meses ao lado do seu projeto."
fala: "O que o apresentador faz neste slide."
---
```

### `problema`

Painel com o título e lista de dores à direita. Use para: situação atual do público. Etiqueta padrão: O problema.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Título do slide. |
| `itens` | lista de textos | sim | Dores, uma por item. Os itens entram um por vez a cada avanço. |

```markdown
---
layout: "problema"
titulo: "O sistema fica pronto e não sai"
itens:
  - "A lista de ajustes não acaba"
  - "Nenhum cliente viu a tela"
  - "O preço ainda não existe"
fala: "O que o apresentador faz neste slide."
---
```

### `solucao`

Painel com o título e a explicação à direita, com imagem opcional. Use para: como a oferta resolve. Etiqueta padrão: A solução.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Título do slide. |
| `apoio` | texto de uma linha | sim | Explicação. |
| `imagem` | nome do arquivo de imagem ou vídeo (pasta da apresentação, assets/images ou assets/videos) | não | Imagem ou vídeo opcional: na pasta da apresentação, em assets/images ou em assets/videos. |

```markdown
---
layout: "solucao"
titulo: "Um encontro por dia útil"
apoio: "Você traz o projeto e sai com a próxima tarefa definida."
fala: "O que o apresentador faz neste slide."
---
```

### `beneficios`

Título e cartões em grade. Use para: o que o cliente ganha.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Título do slide. |
| `cartoes` | lista de objetos com as chaves `titulo` e `texto` | sim | Cada cartão traz titulo e texto. |

```markdown
---
layout: "beneficios"
titulo: "O que você passa a ter"
cartoes:
  - titulo: "Direção"
    texto: "Uma próxima tarefa a cada encontro."
  - titulo: "Companhia"
    texto: "Uma turma construindo junto."
  - titulo: "Revisão"
    texto: "Outros olhos sobre o seu sistema."
fala: "O que o apresentador faz neste slide."
---
```

### `prova`

Depoimento em destaque com autoria. Use para: fala real de cliente ou aluno.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `depoimento` | texto de uma linha | sim | Texto exato. |
| `autor` | texto de uma linha | sim | Nome do autor. |
| `cargo` | texto de uma linha | não | Papel ou empresa. |

```markdown
---
layout: "prova"
depoimento: "Texto exato do depoimento recebido."
autor: "Nome do autor"
cargo: "Papel ou empresa"
fala: "O que o apresentador faz neste slide."
---
```

### `plano`

Lista de inclusões com marcas de conferência. Use para: conteúdo da oferta. Etiqueta padrão: O que está incluído.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Título do slide. |
| `itens` | lista de textos | sim | Inclusões. Os itens entram um por vez a cada avanço. |
| `observacao` | texto de uma linha | não | Condição ou prazo. |

```markdown
---
layout: "plano"
titulo: "Doze meses de plano"
itens:
  - "Encontro por dia útil"
  - "Consultoria individual"
  - "Formação Vibe Coding"
observacao: "Entrada a qualquer momento."
fala: "O que o apresentador faz neste slide."
---
```

### `chamada`

Chamada para ação com o endereço em pílula turquesa. Use para: último slide.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Título do slide. |
| `apoio` | texto de uma linha | não | O que acontece depois. |
| `link` | texto de uma linha | sim | Endereço da ação. |

```markdown
---
layout: "chamada"
titulo: "Traga o seu sistema"
apoio: "Fale com a equipe e veja como entrar."
link: "promovaweb.com/planos/founders"
fala: "O que o apresentador faz neste slide."
---
```

## Roteiro neste tema

- Siga a ordem capa, problema, solucao, beneficios, prova, plano e chamada.
- Repita beneficios ou prova quando houver mais material.
- Termine sempre em chamada, com uma ação só.

## Converter um Markdown para este tema

1. Leia o arquivo de origem inteiro e separe as ideias, uma por slide.
2. Para cada ideia, escolha o layout pela tabela "Layouts". Quando a ideia não couber em um layout, divida em dois slides.
3. Escreva o bloco do slide com `layout` e os campos da tabela do layout. Use só os nomes de campo desta skill, em minúsculas e sem acento.
4. Copie o texto da origem sem inventar caso, número, depoimento ou citação. O que a origem não traz fica de fora.
5. Escreva o campo `fala` de cada slide com o que o apresentador conta além da tela.
6. Marque o começo de cada parte com o campo geral `parte`.
7. Slide vindo de outro tema: troque o `layout` pelo equivalente daqui e renomeie os campos. Campo sem equivalente vai para a `fala`.

## Cuidados

- Depoimento só com texto e autoria reais.
- Não escreva preço sem a confirmação da pessoa responsável pela oferta.
- Cada benefício descreve o que o cliente passa a conseguir.
- Texto longo é reduzido automaticamente para caber no slide. Prefira dividir o slide a depender da redução.

## Conferência

1. Rode `slidesfy doctor <pasta>`. Ele confere cada slide contra os layouts e campos deste tema e sai com o exit code 10 quando algum slide falha. A tool MCP `slides_doctor` dá o mesmo diagnóstico.
2. Suba `slidesfy serve <pasta>` e abra `/<apresentacao>/imprimir` para ver todos os slides sem animação.
3. Abra o painel da apresentação e passe pelos slides lendo a `fala`. O contorno tracejado mostra a área da câmera.
4. A vitrine deste tema fica em `themes/pitch/`, com a apresentação de exemplo e os prints reais de cada layout em `preview/`.
