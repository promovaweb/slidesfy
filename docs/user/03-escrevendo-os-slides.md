# Escrevendo os slides

O Slidesfy lê três coisas: a pasta da coleção, o `slidesfy.toml` e os arquivos Markdown de cada apresentação.

## A pasta da coleção

Toda subpasta com um arquivo Markdown que começa por `---` é uma apresentação. As apresentações aparecem em ordem alfabética, então use números com zero à esquerda: `aula-01`, `aula-02`. Uma apresentação pode ter vários arquivos Markdown; eles são lidos em ordem alfabética, como um só. Imagens ficam na pasta da apresentação e entram pelo nome do arquivo.

O Slidesfy ignora `README.md`, arquivos iniciados por ponto e a pasta `node_modules`. Ao salvar um arquivo, as janelas abertas atualizam o slide.

## O `slidesfy.toml`

Todas as keys são opcionais:

| Key | Função |
| --- | --- |
| `titulo` e `descricao` | Nome e frase da coleção na biblioteca. |
| `tema` | Tema dos slides que não informam outro. O padrão é `padrao`. |
| `acento` | Cor de destaque da coleção, em hexadecimal. |
| `duracao_minutos` | Duração prevista. Liga a régua de ritmo do painel. |
| `camera` | Canto livre para a câmera: `"direita"`, `"esquerda"` ou `false`. |
| `porta` | Porta do servidor. |
| `[rotulos]` | Etiqueta de cada layout, acima do título. |
| `[partes_por_layout]` | Parte de cada layout, para apresentações sem o campo `parte`. |

## O cabeçalho da apresentação

O primeiro bloco com `apresentacao` é o cabeçalho:

```markdown
---
apresentacao: "Título da aula"
etiqueta: "Aula 03"
tema: "padrao"
---
```

A `etiqueta` aparece na capa e no alto dos slides. O `tema` do cabeçalho vale para os slides desta apresentação que não informam outro.

## O bloco de cada slide

Cada bloco seguinte é um slide. Os campos gerais valem em todos os temas:

| Campo | Função |
| --- | --- |
| `layout` | Layout do tema que desenha o slide. Obrigatório. |
| `tema` | Tema do slide, quando ele foge do tema da apresentação. |
| `fala` | Nota do apresentador, vista só no painel. |
| `parte` | Abre uma parte da apresentação com este nome. |
| `rotulo` | Troca a etiqueta do layout neste slide. |

Os outros campos dependem do layout e do tema. Cada tema tem a sua lista, em `slidesfy themes <tema>` e no capítulo seguinte. Um slide pode trocar de tema no meio da apresentação; ele passa a seguir a estrutura do tema novo:

```markdown
---
tema: tecnico
layout: codigo
titulo: "Um serviço com réplicas"
linguagem: yaml
codigo: |
  services:
    web:
      image: nginx:1.27
fala: "Mostre a linha das réplicas."
---
```

## Texto livre

Os layouts de texto livre usam o Markdown escrito abaixo do bloco, com parágrafos, listas, citações e código:

```markdown
---
layout: texto
titulo: "Como os encontros funcionam"
---

Leia o capítulo antes do encontro.

- Responda às perguntas por escrito
- Leve **uma** dúvida
```

Não use uma linha só com `---` dentro do texto, porque ela abre outro bloco.

## Tamanho do texto

Não há limite de slides nem de texto. Quando o conteúdo não cabe, o Slidesfy diminui o tamanho até caber, sem invadir a área da câmera. Texto muito reduzido perde leitura para quem assiste de longe. Quando um slide fica pequeno demais, divida em dois.

## Cuidados com o YAML

- Use aspas em textos com dois-pontos, aspas ou `#`.
- Itens de lista ficam em linhas próprias, com hífen, abaixo do campo e com dois espaços de recuo.
- Código vai em bloco literal: o campo com a barra vertical e as linhas recuadas.
