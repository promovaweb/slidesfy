---
name: slidesfy-theme-classic
description: Escreve e converte slides no tema Classic do Slidesfy, o framework de slides da Promovaweb. Tema claro em 4:3, no formato tradicional de título e conteúdo. Use quando o slidesfy.toml da pasta ou o frontmatter de um slide trouxer tema classic, quando a pessoa pedir slides no tema Classic, ou quando pedir para converter um Markdown para a estrutura deste tema. Proporção 4:3. Layouts capa, texto, lista, duas-colunas, imagem, citacao, encerramento.
---

# Slidesfy: tema Classic

Esta skill traz a estrutura de Markdown do tema `classic`. Cada tema do Slidesfy tem os seus layouts e os seus campos. Um slide escrito para outro tema precisa ser convertido para os layouts daqui.

Este arquivo é gerado por `slidesfy/scripts/gerar.ts` a partir de `slidesfy/src/temas/`. Para mudar a estrutura, altere a definição do tema e gere de novo.

## O tema

| Item | Valor |
| --- | --- |
| Identificador | `classic` |
| Proporção | 4:3, desenhado em 1440 × 1080 |
| Layouts | 7 |

Proporção 4:3, fundo claro, faixa de título no alto com fio turquesa, texto em Inter e títulos em Manrope. Rodapé com o logo e o número do slide.

## Quando usar

- Projetor ou tela em 4:3.
- Sala de aula e treinamento presencial.
- Material que vai ser impresso em folha.

## Estrutura do arquivo

Cada apresentação é uma pasta com um ou mais arquivos Markdown, lidos em ordem alfabética. O arquivo é uma sequência de blocos de frontmatter YAML entre linhas `---`. O primeiro bloco é o cabeçalho da apresentação. Cada bloco seguinte é um slide.

```markdown
---
apresentacao: "Título da apresentação"
etiqueta: "Aula 01"
tema: "classic"
---

---
layout: "capa"
titulo: "Introdução ao n8n"
apoio: "Automação para iniciantes."
autor: "Promovaweb"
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
| `texto` | Explicação em parágrafos ou tópicos livres. |
| `lista` | Tópicos da aula. |
| `duas-colunas` | Comparação ou dois grupos. |
| `imagem` | Captura de tela ou diagrama. |
| `citacao` | Frase de terceiro, com fonte. |
| `encerramento` | Último slide. |

### `capa`

Título centralizado à esquerda sobre faixa petróleo. Use para: primeiro slide.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Título do slide. |
| `apoio` | texto de uma linha | não | Subtítulo. |
| `autor` | texto de uma linha | não | Autor ou data. |

```markdown
---
layout: "capa"
titulo: "Introdução ao n8n"
apoio: "Automação para iniciantes."
autor: "Promovaweb"
fala: "O que o apresentador faz neste slide."
---
```

### `texto`

Título no alto e texto em Markdown. Use para: explicação em parágrafos ou tópicos livres. O texto em Markdown abaixo do frontmatter vira o conteúdo do slide.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Título do slide. |

```markdown
---
layout: "texto"
titulo: "O que é um fluxo"
fala: "O que o apresentador faz neste slide."
---

Um fluxo liga um **gatilho** a uma sequência de ações.

- O gatilho inicia
- Os nós executam
- O resultado é gravado
```

### `lista`

Título no alto e itens com marcador. Use para: tópicos da aula.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Título do slide. |
| `itens` | lista de textos | sim | Tópicos. Entram um por vez. Os itens entram um por vez a cada avanço. |

```markdown
---
layout: "lista"
titulo: "O que você vai aprender"
itens:
  - "Criar um fluxo"
  - "Ligar um gatilho"
  - "Tratar um erro"
fala: "O que o apresentador faz neste slide."
---
```

### `duas-colunas`

Título e duas colunas com subtítulo e itens. Use para: comparação ou dois grupos.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Título do slide. |
| `esquerda` | lista de textos | sim | Primeiro item é o subtítulo. Os demais são tópicos. |
| `direita` | lista de textos | sim | Primeiro item é o subtítulo. Os demais são tópicos. |

```markdown
---
layout: "duas-colunas"
titulo: "Nuvem ou servidor próprio"
esquerda:
  - "Nuvem"
  - "Começa em minutos"
  - "Custo por execução"
direita:
  - "Servidor próprio"
  - "Controle dos dados"
  - "Custo fixo"
fala: "O que o apresentador faz neste slide."
---
```

### `imagem`

Título no alto e imagem ocupando a área central. Use para: captura de tela ou diagrama.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Título do slide. |
| `imagem` | nome do arquivo de imagem ou vídeo (pasta da apresentação, assets/images ou assets/videos) | sim | Imagem ou vídeo: na pasta da apresentação, em assets/images ou em assets/videos. |
| `legenda` | texto de uma linha | não | Legenda. |

```markdown
---
layout: "imagem"
titulo: "A tela do editor"
imagem: "exemplo.svg"
legenda: "Nós ligados da esquerda para a direita."
fala: "O que o apresentador faz neste slide."
---
```

### `citacao`

Citação centralizada com aspas turquesa. Use para: frase de terceiro, com fonte.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `citacao` | texto de uma linha | sim | Texto exato. |
| `fonte` | texto de uma linha | não | Autor ou obra. |

```markdown
---
layout: "citacao"
citacao: "Automatize a tarefa que você já fez à mão três vezes."
fonte: "Regra da aula"
fala: "O que o apresentador faz neste slide."
---
```

### `encerramento`

Faixa petróleo com a mensagem final e o endereço. Use para: último slide.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Título do slide. |
| `apoio` | texto de uma linha | não | Frase final. |
| `link` | texto de uma linha | não | Endereço. |

```markdown
---
layout: "encerramento"
titulo: "Obrigado"
apoio: "Na próxima aula, o primeiro fluxo."
link: "promovaweb.com"
fala: "O que o apresentador faz neste slide."
---
```

## Roteiro neste tema

- Abra com capa.
- Use texto e lista como base, com imagem e citacao para variar.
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

- A tela é mais estreita: prefira listas a frases longas lado a lado.
- Use duas-colunas só com textos curtos em cada lado.
- Em tela 16:9, o slide aparece com faixas nas laterais.
- Texto longo é reduzido automaticamente para caber no slide. Prefira dividir o slide a depender da redução.

## Conferência

1. Rode `slidesfy doctor <pasta>`. Ele confere cada slide contra os layouts e campos deste tema e sai com o exit code 10 quando algum slide falha. A tool MCP `slides_doctor` dá o mesmo diagnóstico.
2. Suba `slidesfy serve <pasta>` e abra `/<apresentacao>/imprimir` para ver todos os slides sem animação.
3. Abra o painel da apresentação e passe pelos slides lendo a `fala`. O contorno tracejado mostra a área da câmera.
4. A vitrine deste tema fica em `themes/classic/`, com a apresentação de exemplo e os prints reais de cada layout em `preview/`.
