# Esquema resumido

O formato completo está em `docs/slides.md`, também impresso por `slidesfy --skill slides`. Os layouts e campos de cada tema estão na skill `slidesfy-theme-<tema>`.

## Pasta e metadados

```text
meu-curso/
├── slidesfy.toml
├── aula-01/slides.md
└── aula-02/slides.md
```

Cada subpasta com um Markdown que começa por `---` é uma apresentação, em ordem alfabética. Use números com zero à esquerda no nome das pastas. Imagens ficam na pasta da apresentação.

```toml
titulo = "Nome do curso"
descricao = "Uma frase sobre a coleção."
acento = "#FF4A1C"        # cor de destaque
tema = "default"           # tema dos slides sem outro tema
duracao_minutos = 50      # liga a régua de ritmo do painel
camera = "direita"        # canto livre para a câmera: direita, esquerda ou false

[rotulos]                 # etiqueta de cada layout, opcional
pratica = "Prática da turma"
```

## Arquivo Markdown

O primeiro bloco com `apresentacao` é o cabeçalho. Cada bloco seguinte é um slide. O texto abaixo de um bloco é o corpo, usado pelos layouts de texto livre.

```markdown
---
apresentacao: "Título da aula"
etiqueta: "Aula 03"
tema: default"
---

---
layout: capa
titulo: "Título da aula"
apoio: "Uma frase de apoio."
fala: "O que o apresentador faz neste slide."
---

---
layout: pratica
parte: "O primeiro passo"
titulo: "Três tarefas para a semana"
itens:
  - "Primeira tarefa"
  - "Segunda tarefa"
fala: "Peça uma resposta por tarefa."
---
```

## Campos gerais

| Campo | Obrigatório | Função |
| --- | --- | --- |
| `layout` | sim | Layout do tema. |
| `tema` | não | Tema do slide. Sem ele, vale o do cabeçalho e depois o do `slidesfy.toml`. |
| `fala` | não, mas exigida por esta skill | Nota do apresentador. |
| `parte` | não | Abre uma parte da apresentação com este nome. |
| `rotulo` | não | Troca a etiqueta do layout neste slide. |

## Cuidados com o YAML

- Use aspas em textos com dois-pontos, aspas, `#` ou que comecem por número.
- Listas usam um hífen e um espaço por item, com dois espaços de recuo abaixo do campo.
- Código vai em bloco literal: `codigo: |` e as linhas com dois espaços de recuo.
- Uma linha só com `---` dentro do texto abre outro bloco. Evite.
