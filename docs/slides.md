# Formato do projeto

Um projeto do `{{bin}}` é uma pasta com um arquivo, o `slidesfy.json`, e os arquivos de mídia ao lado. O JSON guarda o projeto inteiro: configurações, marca, slides, falas, lousas e anotações. O agente escreve o arquivo com a skill do tema; o `{{bin}} schema` entrega o JSON Schema para ele validar o que escreve. Os campos de cada layout estão no tópico [themes](themes.md), em `{{bin}} themes <tema>` e na skill `slidesfy-theme-<tema>`.

## Pasta do projeto

```text
meu-curso/
├── slidesfy.json       configurações, marca, slides, falas, lousas e anotações
├── assets/
│   ├── brand/          logos do projeto
│   ├── images/         imagens dos slides
│   ├── videos/         vídeos
│   ├── audio/          áudios
│   └── pages/          páginas HTML mostradas num slide
├── roteiro/            roteiro e notas da aula
├── gravacao/           gravações
└── export/             PNG e PDF do slidesfy export
```

O `{{bin}} init` cria essa estrutura, com um `.gitkeep` em cada pasta e um `README.md` dentro de `assets/`. Com `--template`, a estrutura vem do template e as pastas que faltarem são criadas; com `--template` e `--theme`, o projeto sai num outro tema da família do template, com o campo `tema` trocado. Numa raiz, as subpastas com `slidesfy.json` são os projetos e `_templates/` guarda os templates (veja o tópico cli). Um projeto é uma apresentação; os endereços do servidor são `/` (janela do público), `/painel` e `/imprimir`. O servidor lê o arquivo a cada pedido e as janelas abertas atualizam quando ele muda.

## Arquivo `slidesfy.json`

Todas as chaves são opcionais, menos `slides`.

| Chave | Tipo | Padrão | Função |
| --- | --- | --- | --- |
| `$schema` | texto | | Endereço do JSON Schema, para editores e agentes validarem o arquivo. |
| `versao` | número | `1` | Versão do formato. |
| `titulo` | texto | nome da pasta | Título da apresentação. |
| `descricao` | texto | vazio | Frase sobre a apresentação. |
| `etiqueta` | texto | vazio | Etiqueta curta acima do título, como `Encontro 01`. |
| `tema` | id de tema | `default` | Tema dos slides que não informam outro. O seletor de tema do painel grava esta chave. |
| `proporcao` | `"16:9"` ou `"6:5"` | padrão do tema | Formato dos slides sem proporção fixa. O seletor do painel grava esta chave. |
| `acento` | cor em hexadecimal | `#15626A` | Cor de destaque nos temas que usam a cor. |
| `duracao_minutos` | número | `0` | Duração prevista. Liga a régua de ritmo e o marcador previsto do painel. |
| `camera` | `"direita"`, `"esquerda"` ou `false` | `"direita"` | Canto inferior reservado para a câmera nos slides em 16:9. Em 6:5, o slide usa a tela inteira. |
| `marca` | objeto | vazio | Nome, logos e cores do projeto. Veja "Marca do projeto". |
| `estilo` | objeto | vazio | Cores e fontes da apresentação e de cada tema. |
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
| `proporcao` | não | Fixa este slide em `"16:9"` ou `"6:5"`. |
| `fala` | não | Nota do apresentador. Aparece no painel e na impressão com `?notas`, nunca na janela do público. |
| `parte` | não | Abre uma parte com este nome. Os slides seguintes pertencem a ela até a próxima. |
| `rotulo` | não | Troca a etiqueta do layout neste slide. |
| `corpo` | não | Texto em Markdown, para os layouts que leem um corpo livre. |
| `som` | não | Com `true`, o vídeo do slide sai com som na janela do público. |
| `audio` | não | Áudio reproduzido na janela do público quando o slide entra. |
| `anotacoes` | não | Escrita pelo `{{bin}}` quando o apresentador desenha. O agente preserva como está. |

Nos itens de lista e no `corpo`, o `{{bin}}` entende negrito, itálico, código e link em Markdown. Os demais campos aparecem como foram escritos.

## Proporção

Todos os temas oferecem 16:9 (1920 × 1080) e 6:5 (1296 × 1080).
Sem `proporcao` no projeto ou no slide, cada slide usa a proporção padrão
do seu tema. Classic e Poster começam em 6:5. Os outros temas começam em 16:9.

A troca pelo seletor do painel é salva no projeto e chega à janela do
público. Quando a paginação muda, a apresentação continua no slide de
origem e preserva o avanço na lista. Um slide com `proporcao` própria
conserva seu formato durante a troca.

O seletor de tema do painel troca o `tema` do projeto por outro tema da
mesma família, como os sete da família `default` (`default`, `dark`,
`chalkboard`, `gradient`, `blocks`, `paper` e `neon`), que têm os mesmos
layouts e campos. A troca é salva no topo do `slidesfy.json`, sem mexer nos
outros campos, e chega à janela do público sem recarregar. Um slide com
`tema` próprio conserva o seu. O servidor recusa um tema de fora da família.

O schema e o `doctor` apontam proporções inválidas no projeto e nos slides.

## Mídia

Todo campo de imagem, vídeo ou áudio aceita três formas:

```json
{ "imagem": "diagrama.png" }
{ "imagem": "https://exemplo.com/foto.jpg" }
{ "imagem": { "src": "assets/images/tela.png", "alt": "Painel do sistema", "legenda": "A primeira versão", "credito": "Promovaweb" } }
```

Um nome de arquivo é procurado na raiz do projeto, em `assets/images`, em `assets/videos` e em `assets/audio`, nessa ordem, e nenhum caminho sai da pasta do projeto. Os arquivos `.mp4`, `.webm`, `.mov`, `.m4v` e `.ogv` num campo de imagem entram como vídeo: rodam em repetição na janela do público, sem som, e `"som": true` liga o som. Nas miniaturas e na impressão, o vídeo aparece parado. O `credito` aparece numa linha discreta sobre a mídia.

## Layouts universais

Valem em qualquer tema e desenham o próprio palco. `pagina` e `captura` ocupam o slide inteiro, sem nenhum elemento do tema.

| Layout | Campos | Uso |
| --- | --- | --- |
| `video` | `video` (obrigatório), `inicio`, `legenda` | Vídeo em tela cheia: arquivo do projeto, link de arquivo de vídeo ou link do YouTube. |
| `tweet` | `tweet` (obrigatório), `legenda` | Post do X no centro da tela, sobre fundo preto com um brilho que se move devagar. |
| `audio` | `audio` e `titulo` (obrigatórios), `apoio` | Áudio reproduzido na janela do público, com título sobre fundo escuro. |
| `lousa` | `fundo`, `titulo` | Quadro para desenhar ao vivo. `fundo` é `preto` (padrão), `branco`, `quadro` ou `escuro`. |
| `pagina` | `pagina` (obrigatório), `captura`, `fonte` | Página da web ou HTML do projeto em 100% do slide, interativa na janela do público. |
| `captura` | `captura` (obrigatório), `fonte` | Captura de tela inteira de uma página, na largura do slide, com rolagem vertical espelhada no público. |

O YouTube e o post do X carregam só na janela do público e no slide atual do painel. As miniaturas mostram a capa do vídeo ou um cartão com o autor do post. Os dois precisam de internet na hora da apresentação.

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

A pasta `assets/pages/` guarda as páginas HTML do projeto, criada pelo `{{bin}} init`. A rolagem da `captura` viaja do painel para as outras janelas pelo WebSocket da apresentação e vale também para uma janela aberta depois.

## Anotações e lousas

O que o apresentador desenha com a paleta do painel fica salvo no slide de origem, na chave `anotacoes`, um momento depois de cada traço. Traços da primeira página usam o formato original. A partir da segunda, cada traço inclui a chave `pagina`. Ao reabrir o projeto, cada traço volta para a sua página. A lousa é um slide `lousa` cujo desenho são as anotações dele. O painel insere uma lousa depois da última página do slide selecionado, pelo botão **+** da linha do tempo ou pelo botão **Nova lousa**, e remove a lousa pelo botão de lixeira da miniatura dela.

## Marca do projeto

Declare a marca do projeto com os arquivos em `assets/brand/`. Sem `marca`, os temas changelog usam o logo da Promovaweb no rodapé. Os demais deixam a área do logo vazia. O número do slide aparece só no painel do apresentador.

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

Os temas escuros conservam suas cores de texto e fundo quando você usa apenas a marca. O doctor confere se os logos locais existem e se as cores da marca estão em hexadecimal.

## Cores e fontes em `estilo`

Use `estilo` no topo de `slidesfy.json`. O objeto é opcional. Cada cor recebe o nome da tabela sem `--`. A mesma chave existe em todos os temas. O efeito depende do papel de cor usado pelo layout.

| Caminho | Tipo | Efeito |
| --- | --- | --- |
| `estilo.cores` | objeto de papel para cor CSS | Troca cores da apresentação inteira. Aceita hexadecimal, nomes CSS e funções reconhecidas como `rgb()` e `hsl()`. |
| `estilo.fontes.titulo` | texto | Família dos títulos. |
| `estilo.fontes.texto` | texto | Família de corpo, apoios e legendas. |
| `estilo.fontes.mono` | texto | Família do código e de outros elementos monoespaçados. |
| `estilo.fontes.arquivos` | lista de objetos | Registra arquivos da pasta do projeto ou URLs para serem carregados pelo navegador. |
| `estilo.temas.<tema>.cores` | objeto de papel para cor CSS | Troca cores apenas no tema informado. |
| `estilo.temas.<tema>.fontes` | objeto de papel para família | Troca `titulo`, `texto` ou `mono` apenas no tema informado. |

Em cada item de `arquivos`, informe `familia` e `src`. Use um caminho relativo à pasta do projeto ou uma URL HTTP(S) autorizada para uso pelo navegador. Informe `peso` como texto. O padrão é `"400"`. Para fontes estáticas, registre um arquivo por peso. Para uma fonte variável, use um intervalo crescente como `"400 800"`. Os pesos vão de 1 a 1000. Uma família registrada fica disponível para qualquer tema da apresentação.

### Prioridade

1. Entram os padrões do tema.
2. Aplicam-se os papéis de `marca.cores` que o tema já aceita.
3. O `acento` legado troca o destaque nos layouts que usam essa configuração.
4. `estilo.cores` e `estilo.fontes` trocam os papéis na apresentação inteira.
5. `estilo.temas.<tema>` tem prioridade entre as configurações do projeto para os papéis que declara.

A janela do público, o painel, as miniaturas, a impressão e as exportações em PNG e PDF usam o mesmo estilo de slide. Logotipos, imagens e conteúdos carregados dentro de páginas externas conservam a aparência da origem. O Slidesfy usa uma fonte de reserva se o navegador não conseguir carregar a família pedida.

### Papéis de cor

| Cor | Papel no slide |
| --- | --- |
| `fundo` | Fundo principal do slide. |
| `fundo-inverso` | Fundo das variações de alto contraste, como capas escuras. |
| `fundo-profundo` | Fundo mais escuro, como em citações e aberturas de parte. |
| `fundo-alternativo` | Fundo secundário, como no slide de perguntas. |
| `superficie` | Cartões, blocos e superfícies elevadas. |
| `superficie-forte` | Superfície de alto contraste, como blocos em destaque. |
| `titulo` | Títulos e manchetes. |
| `texto` | Texto principal e itens de lista. |
| `texto-suave` | Texto complementar, apoios e legendas. |
| `titulo-inverso` | Títulos sobre fundo de alto contraste. |
| `texto-inverso` | Texto sobre fundo de alto contraste. |
| `texto-inverso-suave` | Apoios e legendas em fundo de alto contraste. |
| `acento` | Etiquetas, marcadores e outros destaques de leitura. |
| `acento-forte` | Realce principal em links, números, formas e indicadores. |
| `acento-contraste` | Realce ajustado ao contraste do fundo. |
| `acento-suave` | Texto e detalhes com realce mais suave. |
| `sobre-acento` | Texto e ícones sobre uma faixa, selo ou botão colorido. |
| `borda` | Contorno de cartões e quadros. |
| `linha` | Divisórias, fios e grades. |
| `sombra` | Sombra de cartões e elementos elevados. |
| `brilho` | Brilho suave de fundos e grafismos. |
| `brilho-secundario` | Anéis e segunda camada de brilho. |
| `brilho-terciario` | Textura sutil sobre o fundo. |
| `sombra-texto` | Sombra ou halo ao redor de letras. |
| `grafismo-primario` | Forma decorativa principal. |
| `grafismo-secundario` | Forma decorativa secundária. |
| `grafismo-contorno` | Contorno externo de uma moldura decorativa. |
| `grafismo-contorno-interno` | Contorno interno da moldura decorativa. |
| `trilha-texto` | Etapas inativas da trilha. |
| `trilha-inversa` | Etapas inativas da trilha sobre fundo escuro. |
| `link-fundo` | Fundo de links apresentados como botão. |
| `link-texto` | Texto de links apresentados como botão. |
| `sucesso` | Confirmações e canal estável. |
| `aviso` | Alertas, pontos de atenção e canal beta. |
| `perigo` | Quebras de compatibilidade e ações destrutivas. |
| `info` | Informações, melhorias e suporte prolongado. |
| `neutro` | Estados neutros, canal nightly e remoções. |
| `destaque` | Destaques alternativos, pré-release e segurança. |
| `destaque-secundario` | Destaques secundários, desempenho e canal alpha. |
| `codigo-fundo` | Fundo de código, comandos e terminal. |
| `codigo-texto` | Texto dos blocos de código e comandos. |
| `codigo-borda` | Bordas de código e mídia técnica. |
| `codigo-comentario` | Comentários, rótulos e detalhes técnicos de menor ênfase. |
| `codigo-saida` | Saída do terminal. |
| `imagem-sombra` | Sombra sob texto sobreposto a imagens. |
| `imagem-sombra-final` | Extremidade translúcida da sombra da imagem. |
| `midia-fundo` | Fundo do vídeo e do palco de mídia. |
| `midia-fundo-alternativo` | Fundo alternativo da mídia e da lousa preta. |
| `midia-titulo` | Título no áudio, no post e na lousa escura. |
| `midia-texto` | Texto principal nos layouts universais. |
| `midia-texto-suave` | Contadores, créditos e informações secundárias da mídia. |
| `midia-sem-conteudo` | Mensagem de mídia ausente e detalhes da lousa clara. |
| `midia-legenda-fundo` | Fundo da legenda do vídeo. |
| `midia-borda` | Borda do cartão que representa um post. |
| `midia-superficie` | Fundo do cartão que representa um post. |
| `midia-apoio` | Linha de apoio do slide de áudio. |
| `midia-realce` | Barras do áudio e luz principal do palco de mídia. |
| `midia-luz` | Luz secundária sobre o fundo de mídia. |
| `quadro-claro` | Fundo da lousa branca. |
| `quadro-colorido` | Fundo da lousa verde. |
| `quadro-escuro` | Fundo da lousa na opção escura. |
| `quadro-titulo-claro` | Título na lousa branca. |
| `transparente` | Extremidades de degradês e elementos sem preenchimento. |
| `contorno` | Bordas e ícones que acompanham a cor atual do texto. |
| `mascara-opaca` | Trecho opaco da máscara usada em grafismos. |

### Exemplo com dois temas

```json
{
  "titulo": "Oficina e novidades do aplicativo",
  "tema": "default",
  "camera": false,
  "estilo": {
    "cores": {
      "fundo": "#F5EEE6",
      "titulo": "#302A28"
    },
    "fontes": {
      "titulo": "Georgia",
      "texto": "Inter",
      "arquivos": [
        {
          "familia": "Poppins",
          "src": "assets/fonts/poppins-regular.woff2",
          "peso": "400"
        },
        {
          "familia": "Poppins",
          "src": "assets/fonts/poppins-bold.woff2",
          "peso": "700"
        },
        {
          "familia": "JetBrains Mono",
          "src": "https://fontes.exemplo.com/jetbrains-mono.woff2",
          "peso": "100 800"
        }
      ]
    },
    "temas": {
      "changelog": {
        "cores": {
          "fundo": "#17203A",
          "titulo": "#F5EEE6",
          "aviso": "#F59E0B"
        },
        "fontes": {
          "titulo": "Poppins",
          "mono": "JetBrains Mono"
        }
      }
    }
  },
  "slides": [
    {
      "layout": "ideia",
      "titulo": "Reveja as fotos",
      "fala": "Retome o exercício da aula."
    },
    {
      "tema": "changelog",
      "layout": "release",
      "sistema": "Álbum",
      "versao": "2.1.0",
      "data": "2026-12-02",
      "canal": "beta",
      "fala": "Apresente a versão do aplicativo."
    }
  ]
}
```

O slide `ideia` usa o estilo geral. O slide `release` usa o fundo, o título e as fontes declarados para `changelog`. O selo beta usa `aviso`. Troque a URL de exemplo e copie os arquivos locais para `assets/fonts/` antes de servir a apresentação.

O doctor aponta chaves de cor desconhecidas, cores inválidas, temas desconhecidos, famílias sem nome, caminhos locais ausentes e pesos inválidos. A configuração inválida é ignorada no slide. Para fontes externas, o doctor confere o endereço e o navegador tenta carregar o arquivo ao desenhar o slide.

## Partes

O campo `parte` abre uma parte. A trilha no alto dos slides mostra todas as partes, com a atual destacada, e a linha do tempo do painel agrupa os slides por parte. Sem nenhum `parte`, o `partes_por_layout` monta as partes pelo layout de cada slide. No painel, os slides sem parte do começo aparecem no grupo `Abertura`. Os do fim ficam no grupo `Fecho`.

## Avanço por itens

O campo de lista que o layout marca como passo entra item por item: cada avanço mostra o próximo item antes de passar ao slide seguinte.

Quando uma lista passa do limite `porPagina` do layout, a apresentação reparte
os itens em ordem pelo menor número de páginas que comporta todas as listas.
As páginas de cada lista têm quantidades iguais ou diferem por um item. Com
limite de quatro, cinco itens ficam em duas páginas, com três na primeira e
dois na segunda. Se o slide tem várias listas paginadas, todas usam o mesmo
total de páginas. Quando o layout repete o primeiro item como cabeçalho, ele
ocupa uma vaga em cada página.

As páginas ficam na mesma parte e têm seus próprios passos. A numeração dos
itens segue de uma página para a outra. A fala fica na primeira página. O painel
e a impressão com notas identificam a origem nas páginas seguintes.

No tema `changelog`, o layout `secao` abre uma parte com o próprio título
quando você omite `parte`. Os layouts `mudancas`, `breaking` e `atencao`
usam limites diferentes conforme a proporção do slide.

## Tamanho do texto

O painel e a impressão marcam com **Não cabe** uma página que excede a área do
layout. Se um item longo causar o aviso mesmo após a paginação, encurte o texto
ou distribua o conteúdo entre slides no `slidesfy.json`.

## Diagnóstico e schema

`{{bin}} doctor` confere cada slide contra a estrutura do tema dele: tema e layout conhecidos, campos obrigatórios, JSON válido, mídia presente, logos, cores da marca e overrides de `estilo`. A aba Slides da TUI mostra o mesmo diagnóstico. A tool MCP `slides_doctor` o devolve a um agente.
Use `{{bin}} doctor --fit` para conferir o encaixe de cada página no navegador.

`{{bin}} schema` imprime o JSON Schema do `slidesfy.json`, com todos os layouts de todos os temas e os campos de cada um. O mesmo schema fica em `schema/slidesfy.schema.json` no repositório e sai pela tool MCP `slides_schema`.
