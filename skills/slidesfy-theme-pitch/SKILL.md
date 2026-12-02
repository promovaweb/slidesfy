---
name: slidesfy-theme-pitch
description: Escreve slides no tema Pitch do Slidesfy, o framework de slides da Promovaweb, no slidesfy.json do projeto. Tema de apresentação comercial, do problema à chamada para ação. Use quando o slidesfy.json trouxer tema pitch, quando a pessoa pedir slides no tema Pitch, ou quando pedir para converter um texto para a estrutura deste tema. Proporção 16:9. Layouts capa, problema, solucao, beneficios, prova, plano, chamada, além dos universais lousa, video, tweet e audio. Traz o modelo completo em modelo.json.
---

# Slidesfy: tema Pitch

Esta skill traz a estrutura do tema `pitch` no `slidesfy.json`, o arquivo único do projeto. Cada tema tem os seus layouts e os seus campos. Um slide escrito para outro tema precisa ser convertido para os layouts daqui.

O arquivo [modelo.json](modelo.json) é um projeto completo neste tema, com todos os layouts, todos os campos e os layouts universais. Comece por ele: copie para `slidesfy.json`, troque o conteúdo e apague os slides que não servem.

Esta skill e o modelo são gerados por `bun run themes:generate` a partir de `src/slides/themes/`. Para mudar a estrutura, altere a definição do tema e gere de novo.

## O tema

| Item | Valor |
| --- | --- |
| Identificador | `pitch` |
| Proporção | 16:9, desenhado em 1920 × 1080 |
| Layouts | 7, mais os universais `lousa`, `video`, `tweet` e `audio` |

Painel petróleo à esquerda com o título e área clara à direita com o conteúdo. Cartões brancos para benefícios, depoimento em destaque e pílula turquesa na chamada.

## Quando usar

- Apresentação de um plano, de um curso ou de um serviço.
- Proposta para cliente.
- Aula aberta que termina em convite.

## Estrutura do arquivo

O projeto é a pasta com o `slidesfy.json` e a pasta `assets/` (`brand/`, `images/`, `videos/`). O JSON traz as configurações no topo e os slides em `slides`, na ordem da apresentação:

```json
{
  "$schema": "https://raw.githubusercontent.com/promovaweb/slidesfy/main/schema/slidesfy.schema.json",
  "versao": 1,
  "titulo": "Título da apresentação",
  "etiqueta": "Encontro 01",
  "tema": "pitch",
  "duracao_minutos": 40,
  "camera": "direita",
  "slides": [
    {
      "layout": "capa",
      "titulo": "O Plano Founders",
      "apoio": "Doze meses ao lado do seu projeto.",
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
| `problema` | Situação atual do público. |
| `solucao` | Como a oferta resolve. |
| `beneficios` | O que o cliente ganha. |
| `prova` | Fala real de cliente ou aluno. |
| `plano` | Conteúdo da oferta. |
| `chamada` | Último slide. |

### `capa`

Título grande sobre petróleo com círculo turquesa. Use para: primeiro slide.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Título do slide. |
| `apoio` | texto | não | Promessa em uma frase. |

```json
{
  "layout": "capa",
  "titulo": "O Plano Founders",
  "apoio": "Doze meses ao lado do seu projeto.",
  "fala": "O que o apresentador faz neste slide."
}
```

### `problema`

Painel com o título e lista de dores à direita. Use para: situação atual do público. Etiqueta padrão: O problema.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Título do slide. |
| `itens` | lista de textos | sim | Dores, uma por item. Os itens entram um por vez a cada avanço. |

```json
{
  "layout": "problema",
  "titulo": "O sistema fica pronto e não sai",
  "itens": [
    "A lista de ajustes não acaba",
    "Nenhum cliente viu a tela",
    "O preço ainda não existe"
  ],
  "fala": "O que o apresentador faz neste slide."
}
```

### `solucao`

Painel com o título e a explicação à direita, com imagem opcional. Use para: como a oferta resolve. Etiqueta padrão: A solução.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Título do slide. |
| `apoio` | texto | sim | Explicação. |
| `imagem` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | não | Imagem ou vídeo opcional: na pasta da apresentação, em assets/images ou em assets/videos. |

```json
{
  "layout": "solucao",
  "titulo": "Um encontro por dia útil",
  "apoio": "Você traz o projeto e sai com a próxima tarefa definida.",
  "fala": "O que o apresentador faz neste slide."
}
```

### `beneficios`

Título e cartões em grade. Use para: o que o cliente ganha.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Título do slide. |
| `cartoes` | lista de objetos com as chaves `titulo` e `texto` | sim | Cada cartão traz titulo e texto. |

```json
{
  "layout": "beneficios",
  "titulo": "O que você passa a ter",
  "cartoes": [
    {
      "titulo": "Direção",
      "texto": "Uma próxima tarefa a cada encontro."
    },
    {
      "titulo": "Companhia",
      "texto": "Uma turma construindo junto."
    },
    {
      "titulo": "Revisão",
      "texto": "Outros olhos sobre o seu sistema."
    }
  ],
  "fala": "O que o apresentador faz neste slide."
}
```

### `prova`

Depoimento em destaque com autoria. Use para: fala real de cliente ou aluno.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `depoimento` | texto | sim | Texto exato. |
| `autor` | texto | sim | Nome do autor. |
| `cargo` | texto | não | Papel ou empresa. |

```json
{
  "layout": "prova",
  "depoimento": "Texto exato do depoimento recebido.",
  "autor": "Nome do autor",
  "cargo": "Papel ou empresa",
  "fala": "O que o apresentador faz neste slide."
}
```

### `plano`

Lista de inclusões com marcas de conferência. Use para: conteúdo da oferta. Etiqueta padrão: O que está incluído.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Título do slide. |
| `itens` | lista de textos | sim | Inclusões. Os itens entram um por vez a cada avanço. |
| `observacao` | texto | não | Condição ou prazo. |

```json
{
  "layout": "plano",
  "titulo": "Doze meses de plano",
  "itens": [
    "Encontro por dia útil",
    "Consultoria individual",
    "Formação Vibe Coding"
  ],
  "observacao": "Entrada a qualquer momento.",
  "fala": "O que o apresentador faz neste slide."
}
```

### `chamada`

Chamada para ação com o endereço em pílula turquesa. Use para: último slide.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Título do slide. |
| `apoio` | texto | não | O que acontece depois. |
| `link` | texto | sim | Endereço da ação. |

```json
{
  "layout": "chamada",
  "titulo": "Traga o seu sistema",
  "apoio": "Fale com a equipe e veja como entrar.",
  "link": "promovaweb.com/planos/founders",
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

- Siga a ordem capa, problema, solucao, beneficios, prova, plano e chamada.
- Repita beneficios ou prova quando houver mais material.
- Termine sempre em chamada, com uma ação só.

## Converter um texto para este tema

1. Leia o texto de origem inteiro e separe as ideias, uma por slide.
2. Para cada ideia, escolha o layout pela tabela "Layouts". Quando a ideia não couber em um layout, divida em dois slides.
3. Escreva o objeto do slide com `layout` e os campos da tabela do layout. Use só os nomes de campo desta skill, em minúsculas e sem acento.
4. Copie o texto da origem sem inventar caso, número, depoimento ou citação. O que a origem não traz fica de fora.
5. Escreva o campo `fala` de cada slide com o que o apresentador conta além da tela.
6. Marque o começo de cada parte com o campo geral `parte`.
7. Vídeo, post do X ou áudio citados na origem entram pelos layouts universais `video`, `tweet` e `audio`.

## Cuidados

- Depoimento só com texto e autoria reais.
- Não escreva preço sem a confirmação da pessoa responsável pela oferta.
- Cada benefício descreve o que o cliente passa a conseguir.
- Texto longo é reduzido automaticamente para caber no slide. Prefira dividir o slide a depender da redução.
- O `slidesfy.json` precisa continuar um JSON válido: aspas duplas, vírgulas entre os itens e nenhuma vírgula depois do último.

## Conferência

1. Rode `slidesfy doctor <pasta>`. Ele confere cada slide contra os layouts e campos deste tema e sai com o exit code 10 quando algum slide falha. A tool MCP `slides_doctor` dá o mesmo diagnóstico.
2. Suba `slidesfy serve <pasta>` e abra `/imprimir` para ver todos os slides sem animação.
3. Abra `/painel` e passe pelos slides lendo a `fala`. Nos temas 16:9, o contorno tracejado mostra a área da câmera; os temas 4:3 usam a tela inteira.
4. A vitrine deste tema fica em `themes/pitch/`, com o projeto de exemplo e os prints reais de cada layout em `preview/`.
