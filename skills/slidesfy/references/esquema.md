# Esquema resumido

O formato completo está em `docs/slides.md`, também impresso por `slidesfy --skill slides`. Os layouts e campos de cada tema estão na skill `slidesfy-theme-<tema>`.

## Pasta e metadados

```text
meu-curso/
├── slidesfy.toml
├── assets/
│   ├── brand/       logos do projeto
│   ├── images/      imagens compartilhadas
│   └── videos/      vídeos
├── lousas/          lousas desenhadas no painel
└── slides.md        a apresentação
```

`slidesfy init <pasta> --theme <tema>` cria essa estrutura. Um projeto, em geral, é uma apresentação, com os slides em `slides.md` na raiz. Para várias apresentações no mesmo projeto, cada uma ganha uma subpasta com o próprio Markdown. Um slide cita imagem ou vídeo pelo nome do arquivo; o Slidesfy procura na pasta da apresentação, na raiz, em `assets/images` e em `assets/videos`. Todo campo de imagem aceita vídeo (`.mp4`, `.webm`, `.mov`).

```toml
titulo = "Nome do curso"
descricao = "Uma frase sobre a coleção."
acento = "#FF4A1C"        # cor de destaque
tema = "default"           # tema dos slides sem outro tema
duracao_minutos = 50      # liga a régua de ritmo do painel
camera = "direita"        # canto livre para a câmera: direita, esquerda ou false

[rotulos]                 # etiqueta de cada layout, opcional
pratica = "Prática da turma"

[marca]                   # sem marca, os slides não mostram logo
nome = "Minha escola"
logo = "assets/brand/logo.png"
logo_escuro = "assets/brand/logo-dark.png"

[marca.cores]             # papéis: primaria, profunda, destaque, destaque_escuro, fundo
primaria = "#3B1F6B"
destaque = "#FF7A59"
```

O pedido de "usar a marca da empresa" vira `[marca]`: copie os logos para `assets/brand/`, escreva as cores em hexadecimal e rode o doctor, que confere arquivos e cores.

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
| `som` | não | Com `true`, o vídeo do slide toca com som. |

O layout `lousa` vale em qualquer tema: `layout: lousa`, `lousa: "lousas/lousa-01.svg"`, `fundo` (`preto`, o padrão, `branco`, `quadro` ou `escuro`) e `titulo` opcional. Use quando a pessoa pedir um quadro em branco para desenhar na aula. O painel cria a lousa sozinho; o agente só escreve o bloco quando a lousa precisa entrar no roteiro.

## Cuidados com o YAML

- Use aspas em textos com dois-pontos, aspas, `#` ou que comecem por número.
- Listas usam um hífen e um espaço por item, com dois espaços de recuo abaixo do campo.
- Código vai em bloco literal: `codigo: |` e as linhas com dois espaços de recuo.
- Uma linha só com `---` dentro do texto abre outro bloco. Evite.
