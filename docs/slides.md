# Formato dos slides

Este tópico descreve os arquivos que o `{{bin}}` lê: a pasta de slides, o `slidesfy.toml` e os arquivos Markdown de cada apresentação. Os campos de cada layout dependem do tema e estão no tópico [themes](themes.md), em `{{bin}} themes <tema>` e na skill `slidesfy-theme-<tema>`.

## Pasta de slides

```text
meu-curso/
├── slidesfy.toml       metadados e marca do projeto
├── assets/
│   ├── brand/          logos citados em [marca]
│   ├── images/         imagens usadas em mais de uma apresentação
│   └── videos/         vídeos usados nos slides
├── lousas/            lousas desenhadas no painel, em SVG
└── slides.md           a apresentação
```

O `{{bin}} init` cria essa estrutura, com a pasta `assets/` vazia e um `README.md` dentro dela. Um projeto tem, em geral, uma apresentação: os arquivos Markdown da raiz. Para reunir várias apresentações no mesmo projeto, crie uma subpasta para cada uma, com o próprio Markdown.

| Regra | Comportamento |
| --- | --- |
| Apresentação | Os arquivos Markdown da raiz do projeto formam uma apresentação. Cada subpasta com um Markdown que começa por `---` vira outra. |
| Vários arquivos | Os arquivos Markdown da mesma pasta são lidos em ordem alfabética e somados, como se fossem um só. |
| Identificador | O nome da pasta da apresentação. Com uma apresentação só, os endereços são curtos: `/`, `/painel` e `/imprimir`. Com várias, cada uma fica em `/<pasta>`, e `/` mostra a biblioteca. |
| Ordem | Alfabética, pelo nome da subpasta. Use números com zero à esquerda. |
| Ignorados | `README.md`, arquivos e subpastas iniciados por ponto e a pasta `node_modules`. |
| Mídia | Imagens e vídeos entram pelo nome do arquivo. O Slidesfy procura o arquivo na pasta da apresentação, na raiz do projeto, em `assets/images` e em `assets/videos`, nessa ordem. Nenhum caminho sai da pasta do projeto. |
| Assets | A pasta `assets/` não vira apresentação, porque não tem slides. |

O servidor lê os arquivos a cada pedido. Ao salvar um Markdown, as janelas abertas atualizam o slide.

## Arquivo `slidesfy.toml`

Fica na raiz da pasta de slides. Todas as keys são opcionais.

| Key | Tipo | Padrão | Função |
| --- | --- | --- | --- |
| `titulo` | texto | nome da pasta | Nome da coleção na biblioteca. |
| `descricao` | texto | vazio | Frase abaixo do título na biblioteca. |
| `acento` | cor em hexadecimal | `#15626A` | Cor de destaque: etiqueta da apresentação, número do slide e detalhes dos temas que usam a cor. |
| `tema` | id de tema | `default` | Tema dos slides que não informam outro. |
| `duracao_minutos` | número | `0` | Duração prevista de cada apresentação. Liga a régua de ritmo e o marcador previsto do painel. |
| `camera` | `"direita"`, `"esquerda"` ou `false` | `"direita"` | Canto inferior reservado para a câmera da edição do vídeo. Nenhum texto entra nele. |
| `[rotulos]` | tabela de layout para texto | vazia | Etiqueta mostrada acima do título de cada layout. |
| `[partes_por_layout]` | tabela de layout para texto | vazia | Parte de cada layout nas apresentações que não declaram partes nos slides. |
| `[marca]` | tabela | vazia | Marca do projeto: `nome`, `logo` e `logo_escuro`. Veja a seção "Marca do projeto". |
| `[marca.cores]` | tabela de papel para cor | vazia | Cores da marca aplicadas sobre os temas. |

```toml
titulo = "Promovaweb Founders"
descricao = "Um encontro para cada capítulo do guia."
acento = "#FF4A1C"
tema = "default"
duracao_minutos = 50
camera = "direita"

[rotulos]
pratica = "Prática do Founders"

[partes_por_layout]
citacao = "O livro"
historia = "O comentário"
```

## Marca do projeto

O Slidesfy não traz logo de nenhuma empresa. Cada projeto declara a própria marca no `slidesfy.toml`, com os arquivos em `assets/brand/`. Sem `[marca]`, os slides mostram só o número do slide no canto do rodapé.

```toml
[marca]
nome = "Promovaweb"
logo = "assets/brand/logo.png"              # para fundos claros
logo_escuro = "assets/brand/logo-dark.png"  # para fundos escuros; sem ele, vale o logo

[marca.cores]
primaria = "#003E51"
destaque = "#01E3C4"
```

| Key | Função |
| --- | --- |
| `nome` | Nome da marca, usado como texto alternativo do logo. |
| `logo` | Caminho do logo a partir da raiz do projeto, ou endereço `https://`. Aparece no rodapé dos slides e na biblioteca. |
| `logo_escuro` | Logo para slides de fundo escuro. |

Cada cor de `[marca.cores]` tem um papel. O tema troca os próprios tons pelos da marca:

| Papel | Onde aparece |
| --- | --- |
| `primaria` | Títulos, blocos escuros e texto principal. |
| `profunda` | O fundo mais escuro dos slides de destaque. |
| `destaque` | Formas, bordas, links e marcas de destaque. |
| `destaque_escuro` | Destaque sobre fundo claro: etiquetas, números e detalhes. |
| `fundo` | Fundo claro dos slides. |

Os temas `dark` e `chalkboard` mantêm os próprios fundos e textos, para continuar legíveis. Deles, só a cor `destaque` muda. O doctor confere se os logos existem e se cada cor está em hexadecimal.

## Lousa

O layout `lousa` vale em todos os temas. É um quadro em branco para desenhar durante a aula com a paleta do painel. O painel insere a lousa entre os slides e grava o desenho no arquivo do campo `lousa`, um SVG na pasta `lousas/` da apresentação.

| Campo | Obrigatório | Função |
| --- | --- | --- |
| `lousa` | sim | Arquivo SVG do desenho, a partir da pasta da apresentação. |
| `fundo` | não | `preto` (padrão), `branco`, `quadro` ou `escuro`. Nos fundos escuros, um brilho discreto se move devagar na janela do público. Com menos movimento pedido pelo sistema, ele fica parado. |
| `titulo` | não | Título no alto da lousa. |

O SVG traz o fundo, cada marca como forma vetorial e os traços em JSON no elemento `<metadata id="slidesfy-lousa">`, que o Slidesfy lê para recarregar o desenho. O doctor avisa quando o arquivo ainda não existe; ele é criado no primeiro traço.

## Imagens e vídeos

Todo campo de imagem aceita também um vídeo. Os arquivos `.mp4`, `.webm`, `.mov`, `.m4v` e `.ogv` entram como vídeo; os demais, como imagem.

```markdown
---
layout: imagem
titulo: "A primeira versão no ar"
imagem: lancamento.mp4
som: true
fala: "Deixe o vídeo rodar antes de comentar."
---
```

O vídeo roda em repetição na janela do público e no slide atual do painel, sem som. Com `som: true` no slide, o som sai na janela do público. Nas miniaturas e na impressão, o vídeo aparece parado. Prefira `.mp4` com H.264 ou `.webm`, formatos que todos os navegadores reproduzem.

## Arquivo Markdown

O arquivo é uma sequência de blocos de frontmatter YAML entre linhas `---`. O primeiro bloco com a key `apresentacao` é o cabeçalho. Cada bloco seguinte é um slide. O texto em Markdown abaixo de um bloco é o corpo do slide, usado pelos layouts de texto livre.

```markdown
---
apresentacao: "Comece o seu sistema com o que você tem hoje"
etiqueta: "Encontro 01"
tema: default"
---

---
layout: capa
titulo: "Comece o seu sistema com o que você tem hoje"
apoio: "Aula 1 do Promovaweb Founders."
fala: "Receba a turma."
---

---
tema: technical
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
| `som` | não | Com `true`, o vídeo do slide sai com som na janela do público. |

Os demais campos dependem do layout. As formas possíveis são texto de uma linha, número, lista de textos, lista de objetos, texto em bloco literal do YAML (com a barra vertical, para código) e nome de arquivo de imagem ou vídeo.

Nos itens de lista e no corpo do slide, o Slidesfy entende negrito, itálico, código e link em Markdown. Os demais campos aparecem como foram escritos.

## Partes

A apresentação é dividida em partes, mostradas na trilha do alto dos slides e na linha do tempo do painel.

| Situação | Como as partes são definidas |
| --- | --- |
| Algum slide traz o campo `parte` | Cada slide com `parte` abre uma parte. Os slides anteriores à primeira ficam sem parte. |
| Nenhum slide traz `parte` | Cada slide entra na parte que `[partes_por_layout]` dá ao layout dele. |

No painel, os slides sem parte do começo aparecem no grupo `Abertura`. Os do fim ficam no grupo `Fecho`.

## Avanço por itens

Nos campos de lista que o tema marca como passo a passo, cada item entra na tela com um avanço. O slide seguinte só chega depois do último item. Ao voltar para um slide, todos os itens dele aparecem.

## Tamanho do texto

Não há limite de slides nem de texto. Quando o conteúdo não cabe na área do slide, o Slidesfy reduz o tamanho até caber, sem ocupar a área da câmera. Texto muito reduzido perde leitura: prefira dividir o slide em dois.

## Diagnóstico

`{{bin}} doctor` confere cada slide contra a estrutura do tema dele. A aba Slides da TUI mostra o mesmo diagnóstico. A tool MCP `slides_doctor` o devolve a um agente.
