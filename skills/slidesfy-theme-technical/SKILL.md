---
name: slidesfy-theme-technical
description: "Escreve slides no tema Technical do Slidesfy, o framework de slides da Promovaweb, no slidesfy.json do projeto. Tema escuro para aula técnica, com blocos de código e de terminal. Use quando o slidesfy.json trouxer tema technical, quando a pessoa pedir slides no tema Technical, ou quando pedir para converter um texto para a estrutura deste tema. Proporções 16:9 e 6:5. Layouts capa, topico, codigo, terminal, passos, antes-depois, diagrama, resumo, fim, além dos universais lousa, video, tweet, audio, pagina e captura. Traz o modelo completo em modelo.json."
---

# Slidesfy: tema Technical

Esta skill traz a estrutura do tema `technical` no `slidesfy.json`, o arquivo único do projeto. Cada tema tem os seus layouts e os seus campos. Um slide escrito para outro tema precisa ser convertido para os layouts daqui.

O arquivo [modelo.json](modelo.json) é um projeto completo neste tema, com todos os layouts, todos os campos e os layouts universais. Comece por ele: copie para `slidesfy.json`, troque o conteúdo e apague os slides que não servem.

Esta skill e o modelo são gerados por `bun run themes:generate` a partir de `src/slides/themes/`. Para mudar a estrutura, altere a definição do tema e gere de novo.

## O tema

| Item | Valor |
| --- | --- |
| Identificador | `technical` |
| Proporções | 16:9 (1920 × 1080) e 6:5 (1296 × 1080). Padrão 16:9. |
| Layouts | 9, mais os universais `lousa`, `video`, `tweet`, `audio`, `pagina` e `captura` |

Fundo profundo com grade de pontos, títulos em Manrope, etiquetas e código em fonte monoespaçada e destaques em turquesa. Blocos de código largos, com a linguagem no canto.

## Quando usar

- Aula de programação, DevOps e infraestrutura.
- Demonstração de comandos e de configuração.
- Revisão de código com antes e depois.

## Estrutura do arquivo

O projeto é a pasta com o `slidesfy.json` e a pasta `assets/` (`brand/`, `images/`, `videos/`). O JSON traz as configurações no topo e os slides em `slides`, na ordem da apresentação:

```json
{
  "$schema": "https://raw.githubusercontent.com/promovaweb/slidesfy/main/schema/slidesfy.schema.json",
  "versao": 1,
  "titulo": "Título da apresentação",
  "etiqueta": "Encontro 01",
  "tema": "technical",
  "duracao_minutos": 40,
  "camera": "direita",
  "slides": [
    {
      "layout": "capa",
      "titulo": "Deploy com Docker Swarm",
      "apoio": "Do compose ao serviço no ar.",
      "modulo": "devops / aula 04",
      "fala": "O que o apresentador faz neste slide."
    }
  ]
}
```

O tema de um slide vem do campo `tema` do próprio slide e, sem ele, do `tema` do projeto. Um projeto pode misturar temas: escreva cada slide na estrutura do tema dele e carregue a skill daquele tema. Valide o arquivo com `slidesfy schema` (JSON Schema) e `slidesfy doctor`.

A chave `proporcao` no projeto escolhe o formato padrão dos slides. A mesma chave em um slide fixa o formato dele. Você também pode trocar a proporção do projeto no painel.

## Como customizar este tema

No `slidesfy.json`, use `estilo.cores` e `estilo.fontes` para a apresentação inteira. Use `estilo.temas` para trocar valores em um tema específico.

Em `codigo` e `antes-depois`, use `codigo-fundo`, `codigo-borda` e `codigo-texto`. Em `terminal`, `codigo-saida` colore a saída. `codigo-comentario` colore comentários e rótulos de comparação.

| Cor | Padrão do tema | Onde aparece |
| --- | --- | --- |
| `fundo` | `#00161E` | Fundo principal do slide. |
| `fundo-inverso` | `#003E51` | Fundo das variações de alto contraste, como capas escuras. |
| `fundo-profundo` | `#00161E` | Fundo mais escuro, como em citações e aberturas de parte. |
| `fundo-alternativo` | `#FFFFFF` | Fundo secundário, como no slide de perguntas. |
| `superficie` | `#FCFEFE` | Cartões, blocos e superfícies elevadas. |
| `superficie-forte` | `#00161E` | Superfície de alto contraste, como blocos em destaque. |
| `titulo` | `#F2F8F9` | Títulos e manchetes. |
| `texto` | `#F2F8F9` | Texto principal e itens de lista. |
| `texto-suave` | `#B7D3D9` | Texto complementar, apoios e legendas. |
| `titulo-inverso` | `#F2F8F9` | Títulos sobre fundo de alto contraste. |
| `texto-inverso` | `#F2F8F9` | Texto sobre fundo de alto contraste. |
| `texto-inverso-suave` | `#B7D3D9` | Apoios e legendas em fundo de alto contraste. |
| `acento` | `#15626A` | Etiquetas, marcadores e outros destaques de leitura. |
| `acento-forte` | `#01E3C4` | Realce principal em links, números, formas e indicadores. |
| `acento-contraste` | `#15626A` | Realce ajustado ao contraste do fundo. |
| `acento-suave` | `#B9EEE8` | Texto e detalhes com realce mais suave. |
| `sobre-acento` | `#00161E` | Texto e ícones sobre uma faixa, selo ou botão colorido. |
| `borda` | `#B9EEE8` | Contorno de cartões e quadros. |
| `linha` | `#B9EEE8` | Divisórias, fios e grades. |
| `sombra` | `rgb(0 0 0 / .45)` | Sombra de cartões e elementos elevados. |
| `brilho` | `rgba(1,227,196,.16)` | Brilho suave de fundos e grafismos. |
| `brilho-secundario` | `rgba(1,227,196,.45)` | Anéis e segunda camada de brilho. |
| `brilho-terciario` | `rgba(255,255,255,.018)` | Textura sutil sobre o fundo. |
| `sombra-texto` | `rgba(244,241,228,.35)` | Sombra ou halo ao redor de letras. |
| `grafismo-primario` | `#01E3C4` | Forma decorativa principal. |
| `grafismo-secundario` | `#003E51` | Forma decorativa secundária. |
| `grafismo-contorno` | `#7A5433` | Contorno externo de uma moldura decorativa. |
| `grafismo-contorno-interno` | `#4E3420` | Contorno interno da moldura decorativa. |
| `trilha-texto` | `#5A7783` | Etapas inativas da trilha. |
| `trilha-inversa` | `#8FB0BC` | Etapas inativas da trilha sobre fundo escuro. |
| `link-fundo` | `#01E3C4` | Fundo de links apresentados como botão. |
| `link-texto` | `#00161E` | Texto de links apresentados como botão. |
| `sucesso` | `#01E3C4` | Confirmações e canal estável. |
| `aviso` | `#FFB547` | Alertas, pontos de atenção e canal beta. |
| `perigo` | `#FF5A47` | Quebras de compatibilidade e ações destrutivas. |
| `info` | `#7CC4FF` | Informações, melhorias e suporte prolongado. |
| `neutro` | `#9AA7B0` | Estados neutros, canal nightly e remoções. |
| `destaque` | `#B69CFF` | Destaques alternativos, pré-release e segurança. |
| `destaque-secundario` | `#FF8A5B` | Destaques secundários, desempenho e canal alpha. |
| `codigo-fundo` | `#03222C` | Fundo de código, comandos e terminal. |
| `codigo-texto` | `#F2F8F9` | Texto dos blocos de código e comandos. |
| `codigo-borda` | `#14505F` | Bordas de código e mídia técnica. |
| `codigo-comentario` | `#7FA3AE` | Comentários, rótulos e detalhes técnicos de menor ênfase. |
| `codigo-saida` | `#9FC2CB` | Saída do terminal. |
| `imagem-sombra` | `rgba(0,22,30,.85)` | Sombra sob texto sobreposto a imagens. |
| `imagem-sombra-final` | `rgba(0,22,30,0)` | Extremidade translúcida da sombra da imagem. |
| `midia-fundo` | `#000` | Fundo do vídeo e do palco de mídia. |
| `midia-fundo-alternativo` | `#0a0d10` | Fundo alternativo da mídia e da lousa preta. |
| `midia-titulo` | `#f2f8f9` | Título no áudio, no post e na lousa escura. |
| `midia-texto` | `#f2f8f9` | Texto principal nos layouts universais. |
| `midia-texto-suave` | `#8fb0bc` | Contadores, créditos e informações secundárias da mídia. |
| `midia-sem-conteudo` | `#5a7783` | Mensagem de mídia ausente e detalhes da lousa clara. |
| `midia-legenda-fundo` | `rgb(0 0 0 / 0.55)` | Fundo da legenda do vídeo. |
| `midia-borda` | `#1f2a30` | Borda do cartão que representa um post. |
| `midia-superficie` | `#0f1418` | Fundo do cartão que representa um post. |
| `midia-apoio` | `#b7d3d9` | Linha de apoio do slide de áudio. |
| `midia-realce` | `#01e3c4` | Barras do áudio e luz principal do palco de mídia. |
| `midia-luz` | `rgb(120 140 255 / 0.05)` | Luz secundária sobre o fundo de mídia. |
| `quadro-claro` | `#fff` | Fundo da lousa branca. |
| `quadro-colorido` | `#22342d` | Fundo da lousa verde. |
| `quadro-escuro` | `#00161e` | Fundo da lousa na opção escura. |
| `quadro-titulo-claro` | `#003e51` | Título na lousa branca. |
| `transparente` | `transparent` | Extremidades de degradês e elementos sem preenchimento. |
| `contorno` | `currentColor` | Bordas e ícones que acompanham a cor atual do texto. |
| `mascara-opaca` | `#000` | Trecho opaco da máscara usada em grafismos. |

| Fonte | Família padrão |
| --- | --- |
| `titulo` | `Manrope,system-ui,sans-serif` |
| `texto` | `Inter,system-ui,sans-serif` |
| `mono` | `"JetBrains Mono",ui-monospace,"SFMono-Regular",Menlo,Consolas,monospace` |

Copie `estilo` para o seu projeto. Use os nomes da tabela como chaves e preserve as outras configurações do arquivo.

```json
{
  "estilo": {
    "temas": {
      "technical": {
        "cores": {
          "fundo": "#231635",
          "titulo": "#F5EAFB",
          "texto": "#F5EAFB",
          "texto-suave": "#E4CEE9",
          "acento-forte": "#EEA8FF"
        },
        "fontes": {
          "titulo": "serif"
        }
      }
    }
  }
}
```

Use `estilo.fontes.arquivos` para carregar uma família de um arquivo ou URL. Rode `slidesfy doctor` e abra `/imprimir` para conferir contraste e quebras de linha.

## Campos gerais

Valem em todo slide, de qualquer tema.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `tema` | texto | não | Tema do slide. Sem ele, vale o tema da apresentação ou o da coleção. |
| `proporcao` | texto | não | Fixa a proporção do slide em 16:9 ou 6:5. Sem ela, vale a escolha do projeto ou o padrão do tema. |
| `layout` | texto | sim | Layout do tema que desenha o slide. |
| `fala` | texto | não | Nota do apresentador. Aparece só no painel e na impressão com notas. |
| `parte` | texto | não | Abre uma parte da apresentação com este nome. Os slides seguintes pertencem a ela. |
| `rotulo` | texto | não | Troca a etiqueta do layout neste slide. |
| `som` | texto | não | Com true, o público ouve o som do vídeo. Sem essa opção, o vídeo fica mudo. |
| `audio` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | não | Áudio (.mp3, .wav, .ogg, .m4a) reproduzido na janela do público quando o slide entra. Aceita arquivo do projeto, URL ou objeto com src. |
| `corpo` | texto em Markdown | não | Texto livre, para os layouts que leem o corpo. |
| `anotacoes` | lista de traços | não | Escrito pelo Slidesfy quando o apresentador desenha no painel. Preserve como está. |

## Mídia

Campos de imagem, vídeo e áudio aceitam o nome de um arquivo do projeto (procurado na raiz, em `assets/images` e em `assets/videos`), uma URL, ou um objeto com metadados:

```json
{ "imagem": { "src": "assets/images/tela.png", "alt": "Painel do sistema", "legenda": "A primeira versão", "credito": "Promovaweb" } }
```

Arquivos `.mp4`, `.webm` e `.mov` num campo de imagem são reproduzidos em repetição e sem som. Use `"som": true` para ligar o som. O campo geral `audio` reproduz o arquivo quando o slide entra.

## Layouts

| Layout | Use para |
| --- | --- |
| `capa` | Primeiro slide. |
| `topico` | Começo de cada assunto. |
| `codigo` | Explicar um trecho de código. |
| `terminal` | Mostrar comandos e a saída deles. |
| `passos` | Roteiro para a turma executar. |
| `antes-depois` | Comparar uma versão com a outra. |
| `diagrama` | Arquitetura, fluxo ou captura de tela. |
| `resumo` | Fechar um assunto. |
| `fim` | Último slide. |

### `capa`

Título grande com o módulo em fonte monoespaçada. Use para: primeiro slide.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Título do slide. |
| `apoio` | texto | não | Frase de apoio. |
| `modulo` | texto | não | Nome do módulo ou da trilha. |

```json
{
  "layout": "capa",
  "titulo": "Deploy com Docker Swarm",
  "apoio": "Do compose ao serviço no ar.",
  "modulo": "devops / aula 04",
  "fala": "O que o apresentador faz neste slide."
}
```

### `topico`

Abertura de assunto, com marcador de comentário. Use para: começo de cada assunto.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Título do slide. |
| `apoio` | texto | não | O que o assunto cobre. |

```json
{
  "layout": "topico",
  "parte": "Stack",
  "titulo": "O arquivo da stack",
  "apoio": "Serviços, redes e volumes em um arquivo só.",
  "fala": "O que o apresentador faz neste slide."
}
```

### `codigo`

Bloco de código à esquerda e notas à direita. Use para: explicar um trecho de código.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Título do slide. |
| `linguagem` | texto | não | Nome da linguagem, mostrado no canto do bloco. |
| `codigo` | texto com quebras de linha (\n) | sim | O trecho, em bloco literal do YAML. |
| `notas` | lista de textos | não | Observações sobre o trecho. Entram uma por vez. Os itens entram um por vez a cada avanço. Cabem 6 por página. O excedente vira página de continuação automática. |

```json
{
  "layout": "codigo",
  "titulo": "Um serviço com réplicas",
  "linguagem": "yaml",
  "codigo": "services:\n  web:\n    image: nginx:1.27\n    deploy:\n      replicas: 3",
  "notas": [
    "image fixa a versão",
    "replicas define as cópias"
  ],
  "fala": "O que o apresentador faz neste slide."
}
```

### `terminal`

Sessão de terminal em largura inteira. Use para: mostrar comandos e a saída deles.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Título do slide. |
| `linhas` | lista de textos | sim | Linhas da sessão. Comandos começam com cifrão e espaço. Os itens entram um por vez a cada avanço. |

```json
{
  "layout": "terminal",
  "titulo": "Subindo a stack",
  "linhas": [
    "$ docker stack deploy -c stack.yaml app",
    "Creating service app_web",
    "$ docker service ls"
  ],
  "fala": "O que o apresentador faz neste slide."
}
```

### `passos`

Passos numerados em fonte monoespaçada. Use para: roteiro para a turma executar.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Título do slide. |
| `itens` | lista de textos | sim | Os passos, em ordem. Os itens entram um por vez a cada avanço. Cabem 6 por página. O excedente vira página de continuação automática. |

```json
{
  "layout": "passos",
  "titulo": "Faça agora",
  "itens": [
    "Crie o arquivo stack.yaml",
    "Rode o deploy",
    "Confira os serviços"
  ],
  "fala": "O que o apresentador faz neste slide."
}
```

### `antes-depois`

Dois blocos de código lado a lado. Use para: comparar uma versão com a outra.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Título do slide. |
| `antes` | texto com quebras de linha (\n) | sim | Código antes da mudança. |
| `depois` | texto com quebras de linha (\n) | sim | Código depois da mudança. |

```json
{
  "layout": "antes-depois",
  "titulo": "Fixe a versão da imagem",
  "antes": "image: nginx:latest",
  "depois": "image: nginx:1.27",
  "fala": "O que o apresentador faz neste slide."
}
```

### `diagrama`

Imagem em área ampla, com legenda. Use para: arquitetura, fluxo ou captura de tela.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Título do slide. |
| `imagem` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | sim | Imagem ou vídeo: na pasta da apresentação, em assets/images ou em assets/videos. |
| `legenda` | texto | não | Legenda. |

```json
{
  "layout": "diagrama",
  "titulo": "A rede do cluster",
  "imagem": "exemplo.svg",
  "legenda": "Três nós gerentes e dois de trabalho.",
  "fala": "O que o apresentador faz neste slide."
}
```

### `resumo`

Lista de conferência com marcas turquesa. Use para: fechar um assunto.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Título do slide. |
| `itens` | lista de textos | sim | O que a turma leva. Os itens entram um por vez a cada avanço. Cabem 5 por página. O excedente vira página de continuação automática. |

```json
{
  "layout": "resumo",
  "titulo": "O que fica desta aula",
  "itens": [
    "Versão fixa na imagem",
    "Réplicas no deploy",
    "Stack em um arquivo"
  ],
  "fala": "O que o apresentador faz neste slide."
}
```

### `fim`

Encerramento com endereço em fonte monoespaçada. Use para: último slide.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Título do slide. |
| `apoio` | texto | não | Próximo passo. |
| `link` | texto | não | Endereço. |

```json
{
  "layout": "fim",
  "titulo": "Na próxima aula, o Traefik",
  "apoio": "Traga a stack de hoje rodando.",
  "link": "promovaweb.com/docs",
  "fala": "O que o apresentador faz neste slide."
}
```

## Layouts universais

Valem em qualquer tema e desenham o próprio palco escuro.

### `lousa`

Quadro para desenhar ao vivo com a paleta do painel. Os traços ficam salvos no próprio slide, em anotacoes. Use para: explicar algo desenhando durante a apresentação.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `fundo` | texto | não | preto (padrão, com brilho discreto em movimento), branco, quadro (verde de giz) ou escuro. |
| `titulo` | texto | não | Título opcional no alto da lousa. |

```json
{
  "layout": "lousa",
  "fundo": "preto",
  "titulo": "Esboço da arquitetura",
  "fala": "O que o apresentador faz neste slide."
}
```

### `video`

Vídeo em tela cheia, sobre fundo preto. Arquivo do projeto, link do YouTube ou link de um arquivo de vídeo. Use para: mostrar uma demonstração, um depoimento ou um trecho de vídeo inteiro na tela.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `video` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | sim | Arquivo (.mp4, .webm, .mov) em assets/videos, link do YouTube (youtube.com/watch, youtu.be, shorts) ou objeto com src, alt, legenda e credito. |
| `inicio` | número | não | Ponto inicial do vídeo, em segundos. |
| `legenda` | texto | não | Linha discreta no rodapé, sobre o vídeo. |

```json
{
  "layout": "video",
  "video": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "legenda": "Demonstração do painel",
  "fala": "O que o apresentador faz neste slide."
}
```

### `tweet`

Post do X (Twitter) no centro da tela, sobre fundo preto com movimento discreto. Use para: trazer uma frase, um anúncio ou uma discussão pública para a apresentação.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `tweet` | texto | sim | Link do post, como `https://x.com/usuario/status/123`. |
| `legenda` | texto | não | Linha discreta abaixo do post. |

```json
{
  "layout": "tweet",
  "tweet": "https://x.com/promovaweb/status/1800000000000000000",
  "legenda": "O anúncio da semana",
  "fala": "O que o apresentador faz neste slide."
}
```

### `audio`

Áudio reproduzido na janela do público, com título e apoio sobre fundo escuro com movimento discreto. Use para: reproduzir um depoimento, um trecho de podcast ou uma gravação.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `audio` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | sim | Arquivo (.mp3, .wav, .ogg, .m4a) do projeto, link do áudio ou objeto com src e credito. |
| `titulo` | texto | sim | O que o público está ouvindo. |
| `apoio` | texto | não | Nome da pessoa ou fonte do áudio. |

```json
{
  "layout": "audio",
  "audio": "depoimento.mp3",
  "titulo": "O primeiro cliente",
  "apoio": "Depoimento gravado em março",
  "fala": "O que o apresentador faz neste slide."
}
```

### `pagina`

Página da web ou HTML do projeto ocupando 100% do slide, de borda a borda, sem nenhum elemento do tema. Interativa na janela do público; no painel e nas miniaturas aparece um cartão com o endereço. Use para: comentar uma notícia, mostrar um site ou uma demonstração em HTML ao vivo.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `pagina` | texto | sim | URL (https://…), arquivo HTML do projeto (procurado na pasta do projeto e em assets/pages, como demo/index.html) ou objeto com src, zoom (padrão 1) e legenda. |
| `captura` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | não | Captura de tela inteira mostrada com rolagem quando o site proíbe ser embutido ou não responde. Arquivo, URL ou objeto com src, alt, legenda e credito. |
| `fonte` | texto | não | Endereço da notícia, mostrado no painel do apresentador. |

```json
{
  "layout": "pagina",
  "pagina": "https://example.com/",
  "captura": "noticia.png",
  "fonte": "https://example.com/",
  "fala": "O que o apresentador faz neste slide."
}
```

### `captura`

Captura de tela inteira de uma página: imagem alta na largura total do slide, que rola na vertical com a roda, o arrasto e as teclas ↑ ↓ PageUp PageDown Home End. A rolagem do painel aparece na janela do público. Use para: comentar uma notícia ou página longa a partir de uma imagem, sem depender da rede.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `captura` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | sim | Imagem da página inteira: arquivo do projeto, URL ou objeto com src, alt, legenda e credito. |
| `fonte` | texto | não | Endereço da notícia, mostrado no painel do apresentador. |

```json
{
  "layout": "captura",
  "captura": "noticia.png",
  "fonte": "https://example.com/noticia",
  "fala": "O que o apresentador faz neste slide."
}
```

## Roteiro neste tema

- Abra com capa e apresente cada assunto com topico.
- Alterne codigo ou terminal com passos, para a turma executar.
- Feche o assunto com resumo e a apresentação com fim.

## Converter um texto para este tema

1. Leia o texto de origem inteiro e separe as ideias, uma por slide.
2. Para cada ideia, escolha o layout pela tabela "Layouts". Quando a ideia não couber em um layout, divida em dois slides.
3. Escreva o objeto do slide com `layout` e os campos da tabela do layout. Use só os nomes de campo desta skill, em minúsculas e sem acento.
4. Copie o texto da origem sem inventar caso, número, depoimento ou citação. O que a origem não traz fica de fora.
5. Use o campo `fala` para escrever o que o apresentador acrescenta em voz alta.
6. Marque o começo de cada parte com o campo geral `parte`.
7. Vídeo, post do X ou áudio citados na origem entram pelos layouts universais `video`, `tweet` e `audio`. Uma notícia ou página da web entra pelo `pagina` (com `captura` de reserva) ou pelo `captura`, que ocupam o slide inteiro.

## Cuidados

- Mostre só o trecho de código que a explicação usa.
- Em terminal, comece cada comando com o cifrão seguido de espaço.
- Use bloco literal do YAML, com a barra vertical, para preservar as quebras de linha do código.
- Texto longo é reduzido automaticamente para caber no slide. Prefira dividir o slide a depender da redução.
- O `slidesfy.json` precisa continuar um JSON válido: aspas duplas, vírgulas entre os itens e nenhuma vírgula depois do último.

## Conferência

1. Rode `slidesfy doctor <pasta>`. Ele confere cada slide contra os layouts e campos deste tema e sai com o exit code 10 quando algum slide falha. A tool MCP `slides_doctor` dá o mesmo diagnóstico.
2. Suba `slidesfy serve <pasta>` e abra `/imprimir` para ver todos os slides sem animação.
3. Abra `/painel` e passe pelos slides lendo a `fala`. Em 16:9, o contorno tracejado mostra a área da câmera. Em 6:5, o slide usa a tela inteira.
4. A vitrine deste tema fica em `themes/technical/`, com o projeto de exemplo e os prints reais de cada layout em `preview/`.
