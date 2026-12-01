# Formato dos slides

Este tópico descreve os arquivos que o `{{bin}}` lê: a pasta de slides, o `slidesfy.toml` e os arquivos Markdown de cada apresentação. Os campos de cada layout dependem do tema e estão no tópico [themes](themes.md), em `{{bin}} themes <tema>` e na skill `slidesfy-tema-<tema>`.

## Pasta de slides

```text
meu-curso/
├── slidesfy.toml       metadados da coleção, opcional
├── aula-01/
│   ├── slides.md       a apresentação
│   └── tela.png        mídia usada nos slides
└── aula-02/
    └── slides.md
```

| Regra | Comportamento |
| --- | --- |
| Apresentação | Toda subpasta com um arquivo Markdown que começa por `---` vira uma apresentação. |
| Vários arquivos | Os arquivos Markdown da mesma pasta são lidos em ordem alfabética e somados, como se fossem um só. |
| Identificador | O nome da subpasta, como `aula-01`. Ele aparece no endereço `/a/aula-01`. |
| Ordem | Alfabética, pelo nome da subpasta. Use números com zero à esquerda. |
| Pasta única | Uma pasta com os Markdown soltos vale como uma apresentação. |
| Ignorados | `README.md`, arquivos e subpastas iniciados por ponto e a pasta `node_modules`. |
| Mídia | Imagens ficam na pasta da apresentação e entram pelo nome do arquivo. |

O servidor lê os arquivos a cada pedido. Ao salvar um Markdown, as janelas abertas atualizam o slide.

## Arquivo `slidesfy.toml`

Fica na raiz da pasta de slides. Todas as keys são opcionais.

| Key | Tipo | Padrão | Função |
| --- | --- | --- | --- |
| `titulo` | texto | nome da pasta | Nome da coleção na biblioteca. |
| `descricao` | texto | vazio | Frase abaixo do título na biblioteca. |
| `acento` | cor em hexadecimal | `#15626A` | Cor de destaque: etiqueta da apresentação, número do slide e detalhes dos temas que usam a cor. |
| `tema` | id de tema | `padrao` | Tema dos slides que não informam outro. |
| `duracao_minutos` | número | `0` | Duração prevista de cada apresentação. Liga a régua de ritmo e o marcador previsto do painel. |
| `porta` | número | `4321` | Porta do `{{bin}} serve`. A option `--port` tem prioridade. |
| `camera` | `"direita"`, `"esquerda"` ou `false` | `"direita"` | Canto inferior reservado para a câmera da edição do vídeo. Nenhum texto entra nele. |
| `[rotulos]` | tabela de layout para texto | vazia | Etiqueta mostrada acima do título de cada layout. |
| `[partes_por_layout]` | tabela de layout para texto | vazia | Parte de cada layout nas apresentações que não declaram partes nos slides. |

```toml
titulo = "Promovaweb Founders"
descricao = "Um encontro para cada capítulo do guia."
acento = "#FF4A1C"
tema = "padrao"
duracao_minutos = 50
camera = "direita"

[rotulos]
pratica = "Prática do Founders"

[partes_por_layout]
citacao = "O livro"
historia = "O comentário"
```

## Arquivo Markdown

O arquivo é uma sequência de blocos de frontmatter YAML entre linhas `---`. O primeiro bloco com a key `apresentacao` é o cabeçalho. Cada bloco seguinte é um slide. O texto em Markdown abaixo de um bloco é o corpo do slide, usado pelos layouts de texto livre.

```markdown
---
apresentacao: "Comece o seu sistema com o que você tem hoje"
etiqueta: "Encontro 01"
tema: "padrao"
---

---
layout: capa
titulo: "Comece o seu sistema com o que você tem hoje"
apoio: "Aula 1 do Promovaweb Founders."
fala: "Receba a turma."
---

---
tema: tecnico
layout: codigo
parte: "Na prática"
titulo: "Um serviço com réplicas"
linguagem: yaml
codigo: |
  services:
    web:
      image: nginx:1.27
fala: "Mostre a linha das réplicas."
---

---
layout: texto
titulo: "Como os encontros funcionam"
---

Leia o capítulo antes do encontro.

- Responda às perguntas por escrito
- Leve **uma** dúvida
```

Dentro do texto de um slide, não use uma linha só com `---`, porque ela abre outro bloco. Um bloco com YAML inválido vira um slide de erro, apontado pelo doctor.

### Cabeçalho

| Key | Função |
| --- | --- |
| `apresentacao` | Título da apresentação na biblioteca e no painel. Sem cabeçalho, vale o nome da pasta. |
| `etiqueta` | Texto curto, como `Encontro 01` ou `Aula 03`, mostrado na capa e no alto dos slides. |
| `tema` | Tema dos slides desta apresentação que não informam outro. |
| `camera` | Troca o canto da câmera só nesta apresentação. |

### Campos gerais do slide

Valem em todo slide, de qualquer tema.

| Campo | Obrigatório | Função |
| --- | --- | --- |
| `layout` | sim | Layout do tema que desenha o slide. |
| `tema` | não | Tema do slide. Sem ele, vale o do cabeçalho e depois o do `slidesfy.toml`. Uma apresentação pode misturar temas. |
| `fala` | não | Nota do apresentador. Aparece no painel e na impressão com `?notas`, nunca na janela do público. |
| `parte` | não | Abre uma parte da apresentação com este nome. Os slides seguintes pertencem a ela até a próxima. |
| `rotulo` | não | Troca a etiqueta do layout neste slide. |

Os demais campos dependem do layout. As formas possíveis são texto de uma linha, número, lista de textos, lista de objetos, texto em bloco literal do YAML (com a barra vertical, para código) e nome de arquivo de imagem.

Nos itens de lista e no corpo do slide, o Slidesfy entende negrito, itálico, código e link em Markdown. Os demais campos aparecem como foram escritos.

## Partes

A apresentação é dividida em partes, mostradas na trilha do alto dos slides e na linha do tempo do painel.

| Situação | Como as partes são definidas |
| --- | --- |
| Algum slide traz o campo `parte` | Cada slide com `parte` abre uma parte. Os slides anteriores à primeira ficam sem parte. |
| Nenhum slide traz `parte` | Cada slide entra na parte que `[partes_por_layout]` dá ao layout dele. |

No painel, os slides sem parte do começo aparecem no grupo `Abertura`, e os do fim no grupo `Fecho`.

## Avanço por itens

Nos campos de lista que o tema marca como passo a passo, cada item entra na tela com um avanço. O slide seguinte só chega depois do último item. Ao voltar para um slide, todos os itens dele aparecem.

## Tamanho do texto

Não há limite de slides nem de texto. Quando o conteúdo não cabe na área do slide, o Slidesfy reduz o tamanho até caber, sem ocupar a área da câmera. Texto muito reduzido perde leitura: prefira dividir o slide em dois.

## Diagnóstico

`{{bin}} doctor` confere cada slide contra a estrutura do tema dele. A aba Slides da TUI mostra o mesmo diagnóstico, e a tool MCP `slides_doctor` o devolve a um agente.
