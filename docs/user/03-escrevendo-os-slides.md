# O projeto em JSON

O projeto inteiro mora em um arquivo, o `slidesfy.json`, na pasta do projeto. O agente escreve o arquivo a partir do seu pedido; você revisa os slides na tela. Este capítulo mostra como o arquivo é organizado, para você saber o que pedir e onde cada coisa fica.

## A pasta do projeto

```text
meu-curso/
├── slidesfy.json
├── assets/
│   ├── brand/      logos
│   ├── images/     imagens
│   ├── videos/     vídeos
│   ├── audio/      áudios
│   └── pages/      páginas HTML mostradas num slide
├── roteiro/        roteiro e notas
├── gravacao/       gravações
└── export/         PNG e PDF exportados
```

As imagens, os vídeos, os áudios e as páginas HTML ficam em `assets/`. O JSON cita cada arquivo pelo nome. Ao salvar o arquivo, as janelas abertas atualizam o slide.

## As configurações

O topo do `slidesfy.json` guarda as configurações do projeto. Todas são opcionais:

| Chave | Função |
| --- | --- |
| `titulo` e `descricao` | Título e frase da apresentação. |
| `etiqueta` | Etiqueta curta acima do título, como `Encontro 03`. |
| `tema` | Tema dos slides que não informam outro. O padrão é `default`. |
| `acento` | Cor de destaque, em hexadecimal. |
| `duracao_minutos` | Duração prevista. Liga a régua de ritmo do painel. |
| `camera` | Canto livre para a câmera: `"direita"`, `"esquerda"` ou `false`. |
| `rotulos` | Etiqueta de cada layout, acima do título. |
| `partes_por_layout` | Parte de cada layout, quando nenhum slide declara `parte`. |
| `marca` | Nome, logos e cores do projeto. |
| `estilo` | Paleta e fontes da apresentação ou de um tema específico. |

## A marca

O logo e as cores do projeto ficam em `marca`, com os arquivos em `assets/brand/`:

```json
"marca": {
  "nome": "Minha escola",
  "logo": "assets/brand/logo.png",
  "logo_escuro": "assets/brand/logo-dark.png",
  "cores": { "primaria": "#3B1F6B", "destaque": "#FF7A59" }
}
```

## O estilo

Use `estilo.cores` para trocar papéis como `fundo` e `titulo` na apresentação inteira. Em `estilo.fontes`, indique as famílias de `titulo`, `texto` e `mono`. Para mudar somente os slides de um tema, use `estilo.temas.<tema>`. A lista de cores e os exemplos de fontes locais e por URL ficam no [guia de customização](09-customizando.md).

## Os slides

Os slides ficam na lista `slides`, na ordem da apresentação. Cada slide tem um `layout`, os campos desse layout e as chaves gerais:

```json
{
  "layout": "pratica",
  "parte": "O primeiro passo",
  "titulo": "Três tarefas para a semana",
  "itens": ["Escreva o problema", "Reserve duas horas por dia", "Mostre a ideia a dois clientes"],
  "fala": "Peça que cada um escreva o dia da primeira tarefa."
}
```

| Chave | Função |
| --- | --- |
| `layout` | Layout do tema que desenha o slide. Obrigatória. |
| `tema` | Tema do slide, quando ele foge do tema do projeto. |
| `fala` | Nota do apresentador, vista só no painel. |
| `parte` | Abre uma parte da apresentação com este nome. |
| `rotulo` | Troca a etiqueta do layout neste slide. |
| `corpo` | Texto em Markdown, nos layouts de texto livre. |
| `audio` | Áudio reproduzido quando o slide entra. |
| `anotacoes` | O que você desenhou no painel, salvo pelo Slidesfy. |

Os outros campos dependem do layout e do tema. Cada tema tem a sua lista, em `slidesfy themes <tema>`, e a skill de cada tema traz um modelo com todas as opções.

## Imagens, vídeos e áudios

Todo campo de mídia aceita o nome de um arquivo, uma URL ou um objeto com informações:

```json
"imagem": { "src": "tela.png", "alt": "Painel do sistema", "legenda": "A primeira versão", "credito": "Promovaweb" }
```

O Slidesfy procura o arquivo na raiz do projeto, em `assets/images/`, em `assets/videos/` e em `assets/audio/`. Um vídeo num campo de imagem roda mudo e em repetição; `"som": true` liga o som.

Para mídia ocupando a tela, há seis layouts que valem em qualquer tema:

| Layout | O que mostra |
| --- | --- |
| `video` | Vídeo em tela cheia: arquivo do projeto ou link do YouTube. |
| `tweet` | Um post do X no centro da tela, sobre fundo preto com movimento discreto. |
| `audio` | Um áudio com título, sobre fundo escuro. |
| `lousa` | Um quadro para desenhar durante a aula. |
| `pagina` | Uma página da web ou um HTML do projeto no slide inteiro. |
| `captura` | A captura de tela inteira de uma página, com rolagem. |

### Página da web dentro do slide

O layout universal `pagina` mostra uma página da web ou um arquivo HTML do projeto ocupando o slide inteiro, de borda a borda, em qualquer tema e nas duas proporções. O tema não desenha título, rodapé, marca nem moldura. Em 16:9 a página passa por baixo do canto da câmera, e a edição do vídeo cobre esse canto. O uso principal é comentar notícias.

```json
{ "layout": "pagina", "pagina": "https://exemplo.com/noticia", "captura": "noticia.png", "fonte": "https://exemplo.com/noticia", "fala": "Comente a manchete." }
```

O campo `pagina` aceita três formas: um endereço (`https://…`), um arquivo HTML do projeto (`demo/index.html`, procurado na pasta do projeto e em `assets/pages/`) ou um objeto com `src`, `zoom` e `legenda`. O `zoom` reduz ou amplia a página dentro do slide; o padrão é `1`. Num arquivo do projeto, os caminhos relativos do HTML (CSS, imagens, scripts) funcionam.

A página carrega só na janela do público. No painel e nas miniaturas aparece um cartão com o endereço, e a linha "Fonte" do painel traz o link da notícia. Na janela do público a página é interativa: clique, rolagem e teclado funcionam dentro dela. Para voltar a trocar de slide pelas setas, tecle `Esc`. Num site externo o navegador não repassa o `Esc`; use as setas do painel, que trocam o slide em qualquer situação.

Alguns sites proíbem ser mostrados dentro de outra página, pelos cabeçalhos `X-Frame-Options` ou `frame-ancestors`. O `doctor` consulta esses cabeçalhos antes da apresentação e avisa com `page-blocks-embedding` ou `page-unreachable`. No slide, o lugar da página mostra o endereço e um link para abrir em nova aba. Com o campo opcional `captura`, o slide mostra a captura de tela da página, com rolagem, no lugar do aviso.

No `export`, o PNG e o PDF trazem a primeira tela da página.

### Captura de tela inteira

O layout universal `captura` mostra a imagem da página inteira, alta, com 100% da largura do slide, sem nenhum elemento do tema. Ela rola na vertical com a roda do mouse, o arrasto e as teclas `↑`, `↓`, `PageUp`, `PageDown`, `Home` e `End`; as setas `←` e `→` continuam trocando de slide. A rolagem feita no painel do apresentador aparece na janela do público.

```json
{ "layout": "captura", "captura": { "src": "noticia.png", "alt": "Página da notícia" }, "fonte": "https://exemplo.com/noticia", "fala": "Desça até o gráfico." }
```

O campo `captura` aceita um arquivo do projeto, uma URL ou um objeto com `src`, `alt`, `legenda` e `credito`. O campo opcional `fonte` guarda o endereço da notícia e aparece só no painel. No `export`, a captura sai pelo topo da imagem, no tamanho do slide.

## Tamanho do texto

Não há limite de slides nem de texto. Quando o conteúdo não cabe, o Slidesfy diminui o tamanho até caber, sem invadir a área da câmera. Texto muito reduzido fica difícil de ler no fundo da sala. Quando um slide fica pequeno demais, peça ao agente para dividir em dois.

## Conferir o arquivo

`slidesfy doctor` aponta JSON inválido, layout que o tema não tem, campo obrigatório faltando e arquivo de mídia ausente. `slidesfy schema` imprime o JSON Schema do arquivo, que o agente usa para validar o que escreve.
