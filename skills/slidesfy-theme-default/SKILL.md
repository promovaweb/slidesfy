---
name: slidesfy-theme-default
description: Escreve e converte slides no tema Default do Slidesfy, o framework de slides da Promovaweb. Tema de aula da Promovaweb, claro, com capa e aberturas escuras. Use quando o slidesfy.toml da pasta ou o frontmatter de um slide trouxer tema default, quando a pessoa pedir slides no tema Default, ou quando pedir para converter um Markdown para a estrutura deste tema. Proporção 16:9. Layouts capa, parte, ideia, citacao, numero, historia, comparacao, pratica, lista, aplicativo, software-house, plano, perguntas, caminho, texto, imagem, proximo, convite.
---

# Slidesfy: tema Default

Esta skill traz a estrutura de Markdown do tema `default`. Cada tema do Slidesfy tem os seus layouts e os seus campos. Um slide escrito para outro tema precisa ser convertido para os layouts daqui.

Este arquivo é gerado por `slidesfy/scripts/gerar.ts` a partir de `slidesfy/src/temas/`. Para mudar a estrutura, altere a definição do tema e gere de novo.

## O tema

| Item | Valor |
| --- | --- |
| Identificador | `default` |
| Proporção | 16:9, desenhado em 1920 × 1080 |
| Layouts | 18 |

Fundo quase branco, títulos em petróleo e destaques em turquesa. Capa, fecho, citação, número e abertura de parte ficam em fundo escuro. Manrope nos títulos e Inter no texto. Trilha de partes no alto de cada slide.

## Quando usar

- Aula ao vivo com compartilhamento de tela.
- Sala clara ou projetor fraco.
- Material que também vira PDF.
- Apresentação institucional da marca.

## Estrutura do arquivo

Cada apresentação é uma pasta com um ou mais arquivos Markdown, lidos em ordem alfabética. O arquivo é uma sequência de blocos de frontmatter YAML entre linhas `---`. O primeiro bloco é o cabeçalho da apresentação. Cada bloco seguinte é um slide.

```markdown
---
apresentacao: "Título da apresentação"
etiqueta: "Aula 01"
tema: "default"
---

---
layout: "capa"
titulo: "Comece o seu sistema com o que você tem hoje"
apoio: "Aula 1 do curso."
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
| `capa` | Primeiro slide da apresentação. |
| `parte` | Começo de cada bloco. Use junto com o campo geral parte. |
| `ideia` | Uma afirmação que pede atenção. |
| `citacao` | Passagem de livro ou fala de terceiro, com fonte real. |
| `numero` | Um dado que resume o argumento. |
| `historia` | Um caso real. |
| `comparacao` | Diferença entre duas coisas. |
| `pratica` | Passos, regras ou tarefas em ordem. |
| `lista` | Lista sem ordem. |
| `aplicativo` | Primeira de um par de listas. |
| `software-house` | Segunda de um par de listas. |
| `plano` | O que uma oferta inclui. |
| `perguntas` | Perguntas para a turma. |
| `caminho` | Visão do percurso. |
| `texto` | Conteúdo que não cabe nos outros layouts. |
| `imagem` | Foto, captura de tela ou diagrama. |
| `proximo` | Gancho para o encontro seguinte. |
| `convite` | Chamada para ação com endereço. |

### `capa`

Abertura em fundo petróleo, com a etiqueta da apresentação acima do título. Use para: primeiro slide da apresentação.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Frase principal do slide, escrita como afirmação. |
| `apoio` | texto de uma linha | não | Frase que completa o título. |

```markdown
---
layout: "capa"
titulo: "Comece o seu sistema com o que você tem hoje"
apoio: "Aula 1 do curso."
fala: "O que o apresentador faz neste slide."
---
```

### `parte`

Abertura de parte em fundo profundo, com a contagem Parte N de total. Use para: começo de cada bloco. Use junto com o campo geral parte.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Frase principal do slide, escrita como afirmação. |
| `apoio` | texto de uma linha | não | Frase que completa o título. |

```markdown
---
layout: "parte"
parte: "Comecei com pouco"
titulo: "Comecei com pouco"
apoio: "Duas histórias e uma mudança a seu favor."
fala: "O que o apresentador faz neste slide."
---
```

### `ideia`

Linha turquesa, título grande e uma frase de apoio. Use para: uma afirmação que pede atenção.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Frase principal do slide, escrita como afirmação. |
| `apoio` | texto de uma linha | não | Frase que completa o título. |

```markdown
---
layout: "ideia"
titulo: "O livro é de 2006 e ficou mais útil com a IA"
apoio: "O trabalho difícil passou a ser escolher o problema."
fala: "O que o apresentador faz neste slide."
---
```

### `citacao`

Aspas grandes e a passagem em branco sobre fundo profundo. Use para: passagem de livro ou fala de terceiro, com fonte real.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `citacao` | texto de uma linha | sim | Texto exato da passagem. |
| `fonte` | texto de uma linha | sim | Obra e trecho, separados por vírgula. |

```markdown
---
layout: "citacao"
citacao: "Menos massa, menos software, menos funcionalidades."
fonte: "Getting Real, Introdução"
fala: "O que o apresentador faz neste slide."
---
```

### `numero`

Número em Display turquesa com a legenda ao lado. Use para: um dado que resume o argumento.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `numero` | texto de uma linha | sim | Algarismos ou palavras. |
| `legenda` | texto de uma linha | sim | O que o número mede. |

```markdown
---
layout: "numero"
numero: "noventa dias"
legenda: "O prazo para ter alguma coisa real nas mãos."
fala: "O que o apresentador faz neste slide."
---
```

### `historia`

Título à esquerda e um cartão com a cena e a lição. Use para: um caso real. Etiqueta padrão: História.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Frase principal do slide, escrita como afirmação. |
| `cena` | texto de uma linha | sim | O que aconteceu. |
| `licao` | texto de uma linha | sim | O que o caso mostra. |

```markdown
---
layout: "historia"
titulo: "Montei a empresa sozinho, com uma webcam simples"
cena: "Fiquei um ano inteiro sozinho na empresa."
licao: "Quis saber primeiro se o negócio daria certo."
fala: "O que o apresentador faz neste slide."
---
```

### `comparacao`

Título e dois cartões lado a lado. Use para: diferença entre duas coisas.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Frase principal do slide, escrita como afirmação. |
| `esquerda` | lista de textos | sim | Dois itens: o nome do lado e a frase. |
| `direita` | lista de textos | sim | Dois itens: o nome do lado e a frase. |

```markdown
---
layout: "comparacao"
titulo: "Escrever código deixou de ser a barreira"
esquerda:
  - "Antes"
  - "Cada recurso custava duas semanas."
direita:
  - "Hoje"
  - "O agente faz em duas horas."
fala: "O que o apresentador faz neste slide."
---
```

### `pratica`

Etiqueta em destaque, título e itens numerados. Use para: passos, regras ou tarefas em ordem. Etiqueta padrão: Prática.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Frase principal do slide, escrita como afirmação. |
| `itens` | lista de textos | sim | Frases paralelas. Entram uma por vez a cada avanço. Os itens entram um por vez a cada avanço. |

```markdown
---
layout: "pratica"
titulo: "Três tarefas para a semana"
itens:
  - "Escreva o problema"
  - "Reserve duas horas por dia"
  - "Mostre a ideia a dois clientes"
fala: "O que o apresentador faz neste slide."
---
```

### `lista`

Título e itens com marcador turquesa. Use para: lista sem ordem.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Frase principal do slide, escrita como afirmação. |
| `itens` | lista de textos | sim | Frases paralelas. Entram uma por vez a cada avanço. Os itens entram um por vez a cada avanço. |

```markdown
---
layout: "lista"
rotulo: "Resumo"
titulo: "O que levar desta aula"
itens:
  - "Comece pequeno"
  - "Corte a lista"
  - "Mostre cedo"
fala: "O que o apresentador faz neste slide."
---
```

### `aplicativo`

Lista com faixa turquesa na borda esquerda. Use para: primeira de um par de listas. Etiqueta padrão: No aplicativo próprio.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Frase principal do slide, escrita como afirmação. |
| `itens` | lista de textos | sim | Frases paralelas. Entram uma por vez a cada avanço. Os itens entram um por vez a cada avanço. |

```markdown
---
layout: "aplicativo"
titulo: "No aplicativo próprio, comece pelo problema"
itens:
  - "Escreva o problema"
  - "Escolha o cliente"
fala: "O que o apresentador faz neste slide."
---
```

### `software-house`

Lista com faixa petróleo na borda esquerda. Use para: segunda de um par de listas. Etiqueta padrão: Na software house.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Frase principal do slide, escrita como afirmação. |
| `itens` | lista de textos | sim | Frases paralelas. Entram uma por vez a cada avanço. Os itens entram um por vez a cada avanço. |

```markdown
---
layout: "software-house"
titulo: "Na software house, o corte entra na proposta"
itens:
  - "Prazo fixo"
  - "Escopo ajustável"
fala: "O que o apresentador faz neste slide."
---
```

### `plano`

Lista com marcador na cor de destaque. Use para: o que uma oferta inclui. Etiqueta padrão: Plano.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Frase principal do slide, escrita como afirmação. |
| `itens` | lista de textos | sim | Frases paralelas. Entram uma por vez a cada avanço. Os itens entram um por vez a cada avanço. |

```markdown
---
layout: "plano"
titulo: "O que acompanha o plano"
itens:
  - "Um encontro por dia útil"
  - "Uma consultoria individual"
fala: "O que o apresentador faz neste slide."
---
```

### `perguntas`

Fundo branco e perguntas com números grandes. Use para: perguntas para a turma. Etiqueta padrão: Perguntas.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Frase principal do slide, escrita como afirmação. |
| `itens` | lista de textos | sim | Frases paralelas. Entram uma por vez a cada avanço. Os itens entram um por vez a cada avanço. |

```markdown
---
layout: "perguntas"
titulo: "Escreva agora, no chat"
itens:
  - "Qual sistema você quer montar?"
  - "Qual problema ele resolve?"
fala: "O que o apresentador faz neste slide."
---
```

### `caminho`

Grade de duas colunas com itens numerados, todos juntos. Use para: visão do percurso. Etiqueta padrão: O percurso.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Frase principal do slide, escrita como afirmação. |
| `itens` | lista de textos | sim | Etapas do percurso. |
| `inicio` | número | não | Primeiro número da lista. |

```markdown
---
layout: "caminho"
titulo: "As quatro primeiras aulas"
inicio: 1
itens:
  - "Comece com o que tem"
  - "O problema que você conhece"
  - "Pouco tempo a seu favor"
  - "O cliente certo"
fala: "O que o apresentador faz neste slide."
---
```

### `texto`

Título e texto livre em Markdown. Use para: conteúdo que não cabe nos outros layouts. O texto em Markdown abaixo do frontmatter vira o conteúdo do slide.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Frase principal do slide, escrita como afirmação. |

```markdown
---
layout: "texto"
titulo: "Como os encontros funcionam"
fala: "O que o apresentador faz neste slide."
---

Leia o capítulo antes do encontro.

- Responda às perguntas por escrito
- Leve **uma** dúvida
```

### `imagem`

Título à esquerda e imagem à direita, com legenda. Use para: foto, captura de tela ou diagrama.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Frase principal do slide, escrita como afirmação. |
| `imagem` | nome do arquivo de imagem ou vídeo (pasta da apresentação, assets/images ou assets/videos) | sim | Imagem ou vídeo: na pasta da apresentação, em assets/images ou em assets/videos. |
| `legenda` | texto de uma linha | não | Legenda da imagem. |

```markdown
---
layout: "imagem"
titulo: "A primeira tela do sistema"
imagem: "exemplo.svg"
legenda: "Versão mostrada ao primeiro cliente."
fala: "O que o apresentador faz neste slide."
---
```

### `proximo`

Fecho em fundo petróleo. Use para: gancho para o encontro seguinte. Etiqueta padrão: Próximo encontro.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Frase principal do slide, escrita como afirmação. |
| `apoio` | texto de uma linha | não | Frase que completa o título. |

```markdown
---
layout: "proximo"
titulo: "Próximo: comece pelo problema que você conhece"
apoio: "Leia o capítulo 2."
fala: "O que o apresentador faz neste slide."
---
```

### `convite`

Fecho em fundo petróleo com o endereço em destaque. Use para: chamada para ação com endereço. Etiqueta padrão: Convite.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Frase principal do slide, escrita como afirmação. |
| `apoio` | texto de uma linha | não | Frase que completa o título. |
| `link` | texto de uma linha | não | Endereço mostrado em uma pílula. |

```markdown
---
layout: "convite"
titulo: "O seu sistema começa nesta semana"
apoio: "Veja como entrar na turma."
link: "promovaweb.com/planos/founders"
fala: "O que o apresentador faz neste slide."
---
```

## Roteiro neste tema

- Abra com capa e feche com proximo ou convite.
- Divida em três a cinco partes, cada uma aberta por um slide parte com o campo geral parte.
- Depois de uma historia, tire a conclusão com ideia, numero ou comparacao.
- Inclua pelo menos um slide de perguntas ou pratica para a turma agir.

## Converter um Markdown para este tema

1. Leia o arquivo de origem inteiro e separe as ideias, uma por slide.
2. Para cada ideia, escolha o layout pela tabela "Layouts". Quando a ideia não couber em um layout, divida em dois slides.
3. Escreva o bloco do slide com `layout` e os campos da tabela do layout. Use só os nomes de campo desta skill, em minúsculas e sem acento.
4. Copie o texto da origem sem inventar caso, número, depoimento ou citação. O que a origem não traz fica de fora.
5. Escreva o campo `fala` de cada slide com o que o apresentador conta além da tela.
6. Marque o começo de cada parte com o campo geral `parte`.
7. Slide vindo de outro tema: troque o `layout` pelo equivalente daqui e renomeie os campos. Campo sem equivalente vai para a `fala`.

## Cuidados

- Intercale slides escuros (parte, citacao, numero) para a tela não ficar clara por muitos slides seguidos.
- Evite cor de destaque muito clara no slidesfy.toml, porque ela some no fundo claro.
- Texto longo é reduzido automaticamente para caber no slide. Prefira dividir o slide a depender da redução.

## Conferência

1. Rode `slidesfy doctor <pasta>`. Ele confere cada slide contra os layouts e campos deste tema e sai com o exit code 10 quando algum slide falha. A tool MCP `slides_doctor` dá o mesmo diagnóstico.
2. Suba `slidesfy serve <pasta>` e abra `/<apresentacao>/imprimir` para ver todos os slides sem animação.
3. Abra o painel da apresentação e passe pelos slides lendo a `fala`. O contorno tracejado mostra a área da câmera.
4. A vitrine deste tema fica em `themes/default/`, com a apresentação de exemplo e os prints reais de cada layout em `preview/`.
