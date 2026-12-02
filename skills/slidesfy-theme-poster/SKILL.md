---
name: slidesfy-theme-poster
description: Escreve slides no tema Poster do Slidesfy, o framework de slides da Promovaweb, no slidesfy.json do projeto. Tema em 4:3 com tipografia enorme e blocos de cor, como um cartaz. Use quando o slidesfy.json trouxer tema poster, quando a pessoa pedir slides no tema Poster, ou quando pedir para converter um texto para a estrutura deste tema. Proporção 4:3. Layouts capa, frase, numero, lista, pergunta, imagem, fim, além dos universais lousa, video, tweet e audio. Traz o modelo completo em modelo.json.
---

# Slidesfy: tema Poster

Esta skill traz a estrutura do tema `poster` no `slidesfy.json`, o arquivo único do projeto. Cada tema tem os seus layouts e os seus campos. Um slide escrito para outro tema precisa ser convertido para os layouts daqui.

O arquivo [modelo.json](modelo.json) é um projeto completo neste tema, com todos os layouts, todos os campos e os layouts universais. Comece por ele: copie para `slidesfy.json`, troque o conteúdo e apague os slides que não servem.

Esta skill e o modelo são gerados por `bun run themes:generate` a partir de `src/slides/themes/`. Para mudar a estrutura, altere a definição do tema e gere de novo.

## O tema

| Item | Valor |
| --- | --- |
| Identificador | `poster` |
| Proporção | 4:3, desenhado em 1440 × 1080 |
| Layouts | 7, mais os universais `lousa`, `video`, `tweet` e `audio` |

Proporção 4:3, fundos inteiros em petróleo, turquesa ou claro, alternados pelo layout. Uma frase ou um número ocupa quase o slide inteiro, em Manrope 800.

## Quando usar

- Abertura de evento e palestra curta.
- Vinheta entre blocos de uma aula.
- Slides para rede social em 4:3.

## Estrutura do arquivo

O projeto é a pasta com o `slidesfy.json` e a pasta `assets/` (`brand/`, `images/`, `videos/`). O JSON traz as configurações no topo e os slides em `slides`, na ordem da apresentação:

```json
{
  "$schema": "https://raw.githubusercontent.com/promovaweb/slidesfy/main/schema/slidesfy.schema.json",
  "versao": 1,
  "titulo": "Título da apresentação",
  "etiqueta": "Encontro 01",
  "tema": "poster",
  "duracao_minutos": 40,
  "camera": "direita",
  "slides": [
    {
      "layout": "capa",
      "titulo": "Comece pequeno",
      "apoio": "Aula aberta da Promovaweb.",
      "fala": "O que o apresentador faz neste slide."
    }
  ]
}
```

O tema de um slide vem do campo `tema` do próprio slide e, sem ele, do `tema` do projeto. Um projeto pode misturar temas: escreva cada slide na estrutura do tema dele e carregue a skill daquele tema. Valide o arquivo com `slidesfy schema` (JSON Schema) e `slidesfy doctor`.

## Campos gerais

Valem em todo slide, de qualquer tema.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `tema` | texto | não | Tema do slide. Sem ele, vale o tema da apresentação ou o da coleção. |
| `layout` | texto | sim | Layout do tema que desenha o slide. |
| `fala` | texto | não | Nota do apresentador. Aparece só no painel e na impressão com notas. |
| `parte` | texto | não | Abre uma parte da apresentação com este nome. Os slides seguintes pertencem a ela. |
| `rotulo` | texto | não | Troca a etiqueta do layout neste slide. |
| `som` | texto | não | Com true, o vídeo do slide toca com som na janela do público. Sem ele, o vídeo toca mudo. |
| `audio` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | não | Áudio do slide (.mp3, .wav, .ogg, .m4a), tocado na janela do público quando o slide entra. Aceita arquivo do projeto, URL ou objeto com src. |
| `corpo` | texto em Markdown | não | Texto livre, para os layouts que leem o corpo. |
| `anotacoes` | lista de traços | não | Escrito pelo Slidesfy quando o apresentador desenha no painel. Preserve como está. |

## Mídia

Campos de imagem, vídeo e áudio aceitam o nome de um arquivo do projeto (procurado na raiz, em `assets/images` e em `assets/videos`), uma URL, ou um objeto com metadados:

```json
{ "imagem": { "src": "assets/images/tela.png", "alt": "Painel do sistema", "legenda": "A primeira versão", "credito": "Promovaweb" } }
```

Arquivos `.mp4`, `.webm` e `.mov` num campo de imagem tocam como vídeo, mudos e em repetição; `"som": true` liga o som. O campo geral `audio` toca um áudio quando o slide entra.

## Layouts

| Layout | Use para |
| --- | --- |
| `capa` | Primeiro slide. |
| `frase` | Afirmação forte. |
| `numero` | Um dado. |
| `lista` | Três ou quatro pontos. |
| `pergunta` | Chamar a turma a responder. |
| `imagem` | Foto, captura ou vídeo curto que abre um bloco. |
| `fim` | Último slide. |

### `capa`

Título gigante sobre petróleo, com círculo turquesa. Use para: primeiro slide.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Título. |
| `apoio` | texto | não | Linha de apoio. |

```json
{
  "layout": "capa",
  "titulo": "Comece pequeno",
  "apoio": "Aula aberta da Promovaweb.",
  "fala": "O que o apresentador faz neste slide."
}
```

### `frase`

Uma frase ocupando o slide. Use para: afirmação forte.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `frase` | texto | sim | A frase. |
| `fundo` | texto | não | petroleo, turquesa ou claro. |

```json
{
  "layout": "frase",
  "frase": "O não você já tem, então conquiste o sim.",
  "fundo": "turquesa",
  "fala": "O que o apresentador faz neste slide."
}
```

### `numero`

Número gigante com legenda embaixo. Use para: um dado.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `numero` | texto | sim | O número. |
| `legenda` | texto | sim | O que ele mede. |
| `fundo` | texto | não | petroleo, turquesa ou claro. |

```json
{
  "layout": "numero",
  "numero": "90",
  "legenda": "dias para a primeira versão no ar",
  "fundo": "claro",
  "fala": "O que o apresentador faz neste slide."
}
```

### `lista`

Título e itens grandes, numerados. Use para: três ou quatro pontos.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Título. |
| `itens` | lista de textos | sim | Itens. Entram um por vez. Os itens entram um por vez a cada avanço. |
| `fundo` | texto | não | petroleo, turquesa ou claro. |

```json
{
  "layout": "lista",
  "titulo": "Nesta semana",
  "itens": [
    "Escreva o problema",
    "Reserve duas horas",
    "Mostre a dois clientes"
  ],
  "fala": "O que o apresentador faz neste slide."
}
```

### `pergunta`

Pergunta gigante com ponto de interrogação ao fundo. Use para: chamar a turma a responder.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `pergunta` | texto | sim | A pergunta. |
| `apoio` | texto | não | Como responder. |
| `fundo` | texto | não | petroleo, turquesa ou claro. |

```json
{
  "layout": "pergunta",
  "pergunta": "Qual sistema você quer montar?",
  "apoio": "Responda no chat, em duas frases.",
  "fala": "O que o apresentador faz neste slide."
}
```

### `imagem`

Imagem ou vídeo ocupando o slide, com uma frase grande por cima. Use para: foto, captura ou vídeo curto que abre um bloco.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `imagem` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | sim | Imagem ou vídeo: na pasta da apresentação, em assets/images ou em assets/videos. |
| `frase` | texto | não | Frase sobre a imagem. |

```json
{
  "layout": "imagem",
  "imagem": "exemplo.svg",
  "frase": "A primeira versão foi ao ar assim.",
  "fala": "O que o apresentador faz neste slide."
}
```

### `fim`

Mensagem final e endereço. Use para: último slide.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Mensagem final. |
| `link` | texto | não | Endereço. |

```json
{
  "layout": "fim",
  "titulo": "Até a próxima aula",
  "link": "promovaweb.com",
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
| `inicio` | número | não | Segundo em que o vídeo começa. |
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
| `tweet` | texto | sim | Link do post, como https://x.com/usuario/status/123. |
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

Áudio tocado na janela do público, com título e apoio sobre fundo escuro com movimento discreto. Use para: tocar um depoimento, um trecho de podcast ou uma gravação.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `audio` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | sim | Arquivo (.mp3, .wav, .ogg, .m4a) do projeto, link do áudio ou objeto com src e credito. |
| `titulo` | texto | sim | O que o público está ouvindo. |
| `apoio` | texto | não | Quem fala ou de onde vem o áudio. |

```json
{
  "layout": "audio",
  "audio": "depoimento.mp3",
  "titulo": "O primeiro cliente",
  "apoio": "Depoimento gravado em março",
  "fala": "O que o apresentador faz neste slide."
}
```

## Roteiro neste tema

- Abra com capa.
- Encadeie frase, numero e pergunta, trocando o fundo a cada slide.
- Use lista no máximo uma vez e feche com fim.

## Converter um texto para este tema

1. Leia o texto de origem inteiro e separe as ideias, uma por slide.
2. Para cada ideia, escolha o layout pela tabela "Layouts". Quando a ideia não couber em um layout, divida em dois slides.
3. Escreva o objeto do slide com `layout` e os campos da tabela do layout. Use só os nomes de campo desta skill, em minúsculas e sem acento.
4. Copie o texto da origem sem inventar caso, número, depoimento ou citação. O que a origem não traz fica de fora.
5. Escreva o campo `fala` de cada slide com o que o apresentador conta além da tela.
6. Marque o começo de cada parte com o campo geral `parte`.
7. Vídeo, post do X ou áudio citados na origem entram pelos layouts universais `video`, `tweet` e `audio`.

## Cuidados

- Cada slide leva uma frase só.
- Não use para conteúdo que precisa de leitura detalhada.
- O campo fundo aceita petroleo, turquesa ou claro.
- Texto longo é reduzido automaticamente para caber no slide. Prefira dividir o slide a depender da redução.
- O `slidesfy.json` precisa continuar um JSON válido: aspas duplas, vírgulas entre os itens e nenhuma vírgula depois do último.

## Conferência

1. Rode `slidesfy doctor <pasta>`. Ele confere cada slide contra os layouts e campos deste tema e sai com o exit code 10 quando algum slide falha. A tool MCP `slides_doctor` dá o mesmo diagnóstico.
2. Suba `slidesfy serve <pasta>` e abra `/imprimir` para ver todos os slides sem animação.
3. Abra `/painel` e passe pelos slides lendo a `fala`. Nos temas 16:9, o contorno tracejado mostra a área da câmera; os temas 4:3 usam a tela inteira.
4. A vitrine deste tema fica em `themes/poster/`, com o projeto de exemplo e os prints reais de cada layout em `preview/`.
