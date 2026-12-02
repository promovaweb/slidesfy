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

O `{{bin}} init` cria a estrutura básica, com um `README.md` dentro de `assets/`. Um projeto é uma apresentação; os endereços do servidor são `/` (janela do público), `/painel` e `/imprimir`. O servidor lê o arquivo a cada pedido e as janelas abertas atualizam quando ele muda.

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

## Tamanho do texto

Não há limite de slides nem de texto. Quando o conteúdo não cabe, o `{{bin}}` diminui o tamanho do corpo do slide até caber, sem invadir a área da câmera. Texto muito reduzido fica difícil de ler no fundo da sala: divida o slide.

## Diagnóstico e schema

`{{bin}} doctor` confere cada slide contra a estrutura do tema dele: tema e layout conhecidos, campos obrigatórios, JSON válido, mídia presente, logos, cores da marca e overrides de `estilo`. A aba Slides da TUI mostra o mesmo diagnóstico. A tool MCP `slides_doctor` o devolve a um agente.

`{{bin}} schema` imprime o JSON Schema do `slidesfy.json`, com todos os layouts de todos os temas e os campos de cada um. O mesmo schema fica em `schema/slidesfy.schema.json` no repositório e sai pela tool MCP `slides_schema`.
