# Formato do projeto

Um projeto do `{{bin}}` é uma pasta com um arquivo, o `slidesfy.json`, e os arquivos de mídia ao lado. O JSON guarda o projeto inteiro: configurações, marca, slides, falas, lousas e anotações. O agente escreve o arquivo com a skill do tema; o `{{bin}} schema` entrega o JSON Schema para ele validar o que escreve. Os campos de cada layout estão no tópico [themes](themes.md), em `{{bin}} themes <tema>` e na skill `slidesfy-theme-<tema>`.

## Pasta do projeto

```text
meu-curso/
├── slidesfy.json       o projeto inteiro
└── assets/
    ├── brand/          logos citados em marca
    ├── images/         imagens dos slides
    └── videos/         vídeos dos slides
```

O `{{bin}} init` cria essa estrutura, com um `README.md` dentro de `assets/`. Um projeto é uma apresentação; os endereços do servidor são `/` (janela do público), `/painel` e `/imprimir`. O servidor lê o arquivo a cada pedido e as janelas abertas atualizam quando ele muda.

## Arquivo `slidesfy.json`

Todas as chaves são opcionais, menos `slides`.

| Chave | Tipo | Padrão | Função |
| --- | --- | --- | --- |
| `$schema` | texto | | Endereço do JSON Schema, para editores e agentes validarem o arquivo. |
| `versao` | número | `1` | Versão do formato. |
| `titulo` | texto | nome da pasta | Título da apresentação. |
| `descricao` | texto | vazio | Frase sobre a apresentação. |
| `etiqueta` | texto | vazio | Etiqueta curta acima do título, como `Encontro 01`. |
| `tema` | id de tema | `default` | Tema dos slides que não informam outro. |
| `acento` | cor em hexadecimal | `#15626A` | Cor de destaque nos temas que usam a cor. |
| `duracao_minutos` | número | `0` | Duração prevista. Liga a régua de ritmo e o marcador previsto do painel. |
| `camera` | `"direita"`, `"esquerda"` ou `false` | `"direita"` | Canto inferior reservado para a câmera da edição do vídeo, nos temas 16:9. Nenhum texto entra nele. Os temas 4:3 usam a tela inteira. |
| `marca` | objeto | vazio | Nome, logos e cores do projeto. Veja "Marca do projeto". |
| `rotulos` | objeto de layout para texto | vazio | Etiqueta mostrada acima do título de cada layout. |
| `partes_por_layout` | objeto de layout para texto | vazio | Parte de cada layout quando nenhum slide declara `parte`. |
| `slides` | lista de objetos | | Os slides, na ordem da apresentação. |

```json
{
  "$schema": "https://raw.githubusercontent.com/promovaweb/slidesfy/main/schema/slidesfy.schema.json",
  "versao": 1,
  "titulo": "Comece com o que você tem",
  "etiqueta": "Encontro 01",
  "tema": "default",
  "duracao_minutos": 50,
  "camera": "direita",
  "marca": { "nome": "Promovaweb", "logo": "assets/brand/logo.png", "logo_escuro": "assets/brand/logo-dark.png" },
  "slides": [
    { "layout": "capa", "titulo": "Comece com o que você tem", "apoio": "Encontro 1.", "fala": "Receba a turma." },
    { "layout": "pratica", "parte": "O primeiro passo", "titulo": "Três tarefas", "itens": ["Escreva o problema", "Reserve duas horas", "Mostre a dois clientes"], "fala": "Peça o dia da primeira tarefa." }
  ]
}
```

## Slides

Cada slide é um objeto com `layout`, os campos desse layout no tema do slide e as chaves gerais. A skill `slidesfy-theme-<tema>` traz um modelo completo, com todos os layouts e todas as opções do tema.

| Chave | Obrigatória | Função |
| --- | --- | --- |
| `layout` | sim | Layout do tema que desenha o slide, ou um layout universal. |
| `tema` | não | Tema do slide. Sem ele, vale o do projeto. Um projeto pode misturar temas. |
| `fala` | não | Nota do apresentador. Aparece no painel e na impressão com `?notas`, nunca na janela do público. |
| `parte` | não | Abre uma parte com este nome. Os slides seguintes pertencem a ela até a próxima. |
| `rotulo` | não | Troca a etiqueta do layout neste slide. |
| `corpo` | não | Texto em Markdown, para os layouts que leem um corpo livre. |
| `som` | não | Com `true`, o vídeo do slide sai com som na janela do público. |
| `audio` | não | Áudio reproduzido na janela do público quando o slide entra. |
| `anotacoes` | não | Escrita pelo `{{bin}}` quando o apresentador desenha. O agente preserva como está. |

Nos itens de lista e no `corpo`, o `{{bin}}` entende negrito, itálico, código e link em Markdown. Os demais campos aparecem como foram escritos.

## Mídia

Todo campo de imagem, vídeo ou áudio aceita três formas:

```json
{ "imagem": "diagrama.png" }
{ "imagem": "https://exemplo.com/foto.jpg" }
{ "imagem": { "src": "assets/images/tela.png", "alt": "Painel do sistema", "legenda": "A primeira versão", "credito": "Promovaweb" } }
```

Um nome de arquivo é procurado na raiz do projeto, em `assets/images` e em `assets/videos`, nessa ordem, e nenhum caminho sai da pasta do projeto. Os arquivos `.mp4`, `.webm`, `.mov`, `.m4v` e `.ogv` num campo de imagem entram como vídeo: rodam em repetição na janela do público, sem som, e `"som": true` liga o som. Nas miniaturas e na impressão, o vídeo aparece parado. O `credito` aparece numa linha discreta sobre a mídia.

## Layouts universais

Valem em qualquer tema e desenham o próprio palco escuro.

| Layout | Campos | Uso |
| --- | --- | --- |
| `video` | `video` (obrigatório), `inicio`, `legenda` | Vídeo em tela cheia: arquivo do projeto, link de arquivo de vídeo ou link do YouTube. |
| `tweet` | `tweet` (obrigatório), `legenda` | Post do X no centro da tela, sobre fundo preto com um brilho que se move devagar. |
| `audio` | `audio` e `titulo` (obrigatórios), `apoio` | Áudio reproduzido na janela do público, com título sobre fundo escuro. |
| `lousa` | `fundo`, `titulo` | Quadro para desenhar ao vivo. `fundo` é `preto` (padrão), `branco`, `quadro` ou `escuro`. |

O YouTube e o post do X carregam só na janela do público e no slide atual do painel. As miniaturas mostram a capa do vídeo ou um cartão com o autor do post. Os dois precisam de internet na hora da apresentação.

## Anotações e lousas

O que o apresentador desenha com a paleta do painel fica salvo no próprio slide, na chave `anotacoes`, um momento depois de cada traço. Ao abrir o projeto de novo, as anotações voltam. A lousa é um slide `lousa` cujo desenho são as anotações dele. O painel insere uma lousa depois de qualquer slide, pelo botão **+** da linha do tempo ou pelo botão **Nova lousa**, e remove uma lousa pelo botão de lixeira da miniatura dela.

## Marca do projeto

O `{{bin}}` não traz logo de nenhuma empresa. Cada projeto declara a própria marca, com os arquivos em `assets/brand/`. Sem `marca`, o rodapé dos slides fica vazio. O número do slide aparece só no painel do apresentador.

| Chave | Função |
| --- | --- |
| `nome` | Nome da marca, usado como texto alternativo do logo. |
| `logo` | Caminho do logo a partir da raiz do projeto, ou endereço `https://`. Aparece no rodapé dos slides. |
| `logo_escuro` | Logo para slides de fundo escuro. Sem ele, vale o `logo`. |
| `cores` | Cores por papel, em hexadecimal: `primaria`, `profunda`, `destaque`, `destaque_escuro` e `fundo`. |

| Papel | Onde aparece |
| --- | --- |
| `primaria` | Títulos, blocos escuros e texto principal. |
| `profunda` | O fundo mais escuro dos slides de destaque. |
| `destaque` | Formas, bordas, links e marcas de destaque. |
| `destaque_escuro` | Destaque sobre fundo claro: etiquetas, números e detalhes. |
| `fundo` | Fundo claro dos slides. |

Os temas `dark` e `chalkboard` mantêm os próprios fundos e textos, para continuar legíveis. Deles, só a cor `destaque` muda. O doctor confere se os logos existem e se cada cor está em hexadecimal.

## Partes

O campo `parte` abre uma parte. A trilha no alto dos slides mostra todas as partes, com a atual destacada, e a linha do tempo do painel agrupa os slides por parte. Sem nenhum `parte`, o `partes_por_layout` monta as partes pelo layout de cada slide. No painel, os slides sem parte do começo aparecem no grupo `Abertura`. Os do fim ficam no grupo `Fecho`.

## Avanço por itens

O campo de lista que o layout marca como passo entra item por item: cada avanço mostra o próximo item antes de passar ao slide seguinte.

## Tamanho do texto

Não há limite de slides nem de texto. Quando o conteúdo não cabe, o `{{bin}}` diminui o tamanho do corpo do slide até caber, sem invadir a área da câmera. Texto muito reduzido fica difícil de ler no fundo da sala: divida o slide.

## Diagnóstico e schema

`{{bin}} doctor` confere cada slide contra a estrutura do tema dele: tema e layout conhecidos, campos obrigatórios, JSON válido, mídia presente, logos e cores da marca. A aba Slides da TUI mostra o mesmo diagnóstico. A tool MCP `slides_doctor` o devolve a um agente.

`{{bin}} schema` imprime o JSON Schema do `slidesfy.json`, com todos os layouts de todos os temas e os campos de cada um. O mesmo schema fica em `schema/slidesfy.schema.json` no repositório e sai pela tool MCP `slides_schema`.

