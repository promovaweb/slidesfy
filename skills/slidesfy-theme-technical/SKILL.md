---
name: slidesfy-theme-technical
description: Escreve slides no tema Technical do Slidesfy, o framework de slides da Promovaweb, no slidesfy.json do projeto. Tema escuro para aula técnica, com blocos de código e de terminal. Use quando o slidesfy.json trouxer tema technical, quando a pessoa pedir slides no tema Technical, ou quando pedir para converter um texto para a estrutura deste tema. Proporção 16:9. Layouts capa, topico, codigo, terminal, passos, antes-depois, diagrama, resumo, fim, além dos universais lousa, video, tweet e audio. Traz o modelo completo em modelo.json.
---

# Slidesfy: tema Technical

Esta skill traz a estrutura do tema `technical` no `slidesfy.json`, o arquivo único do projeto. Cada tema tem os seus layouts e os seus campos. Um slide escrito para outro tema precisa ser convertido para os layouts daqui.

O arquivo [modelo.json](modelo.json) é um projeto completo neste tema, com todos os layouts, todos os campos e os layouts universais. Comece por ele: copie para `slidesfy.json`, troque o conteúdo e apague os slides que não servem.

Esta skill e o modelo são gerados por `bun run themes:generate` a partir de `src/slides/themes/`. Para mudar a estrutura, altere a definição do tema e gere de novo.

## O tema

| Item | Valor |
| --- | --- |
| Identificador | `technical` |
| Proporção | 16:9, desenhado em 1920 × 1080 |
| Layouts | 9, mais os universais `lousa`, `video`, `tweet` e `audio` |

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
| `notas` | lista de textos | não | Observações sobre o trecho. Entram uma por vez. Os itens entram um por vez a cada avanço. |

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
| `itens` | lista de textos | sim | Os passos, em ordem. Os itens entram um por vez a cada avanço. |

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
| `itens` | lista de textos | sim | O que a turma leva. Os itens entram um por vez a cada avanço. |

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

- Abra com capa e apresente cada assunto com topico.
- Alterne codigo ou terminal com passos, para a turma executar.
- Feche o assunto com resumo e a apresentação com fim.

## Converter um texto para este tema

1. Leia o texto de origem inteiro e separe as ideias, uma por slide.
2. Para cada ideia, escolha o layout pela tabela "Layouts". Quando a ideia não couber em um layout, divida em dois slides.
3. Escreva o objeto do slide com `layout` e os campos da tabela do layout. Use só os nomes de campo desta skill, em minúsculas e sem acento.
4. Copie o texto da origem sem inventar caso, número, depoimento ou citação. O que a origem não traz fica de fora.
5. Escreva o campo `fala` de cada slide com o que o apresentador conta além da tela.
6. Marque o começo de cada parte com o campo geral `parte`.
7. Vídeo, post do X ou áudio citados na origem entram pelos layouts universais `video`, `tweet` e `audio`.

## Cuidados

- Mostre só o trecho de código que a explicação usa.
- Em terminal, comece cada comando com o cifrão seguido de espaço.
- Use bloco literal do YAML, com a barra vertical, para preservar as quebras de linha do código.
- Texto longo é reduzido automaticamente para caber no slide. Prefira dividir o slide a depender da redução.
- O `slidesfy.json` precisa continuar um JSON válido: aspas duplas, vírgulas entre os itens e nenhuma vírgula depois do último.

## Conferência

1. Rode `slidesfy doctor <pasta>`. Ele confere cada slide contra os layouts e campos deste tema e sai com o exit code 10 quando algum slide falha. A tool MCP `slides_doctor` dá o mesmo diagnóstico.
2. Suba `slidesfy serve <pasta>` e abra `/imprimir` para ver todos os slides sem animação.
3. Abra `/painel` e passe pelos slides lendo a `fala`. Nos temas 16:9, o contorno tracejado mostra a área da câmera; os temas 4:3 usam a tela inteira.
4. A vitrine deste tema fica em `themes/technical/`, com o projeto de exemplo e os prints reais de cada layout em `preview/`.
