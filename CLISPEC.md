# Slidesfy

`slidesfy`: Slide projects in one JSON file written by agents: themes, presentation server, presenter panel with annotations and whiteboards, diagnostics and MCP server.

## Purpose

Quem dá aulas, cursos e palestras perde tempo montando slides num editor e refazendo o visual a cada aula. Com o Slidesfy, um agente escreve o projeto inteiro num arquivo, o `slidesfy.json`, a partir de um roteiro ou de um texto, no tema escolhido. O binário serve a apresentação no navegador, com um painel para o apresentador anotar e desenhar ao vivo, e guarda as anotações e as lousas no mesmo arquivo. Os temas 16:9 deixam um canto livre para a câmera da aula gravada; os temas 4:3 usam a tela inteira. O binário não fala com serviços externos; o YouTube e os posts do X carregam no navegador, na hora da apresentação.

## Audiences

| Público | Modo | Necessidade |
| --- | --- | --- |
| apresentador | servidor no navegador | apresentar, anotar, desenhar em lousas e acompanhar o tempo |
| apresentador | TUI e CLI texto | criar o projeto, ver o diagnóstico dos slides e consultar os temas |
| agente | skills, MCP e CLI `--json` | escrever o `slidesfy.json` no tema certo, validar com o schema e conferir com o doctor |
| CI | CLI `--json` | conferir os slides antes de publicar |

## Out of scope

- Editor visual de slides: quem escreve o projeto é o agente.
- Projetos em Markdown com frontmatter, o formato anterior à 0.5.0: não abrem mais.
- Vários projetos servidos ao mesmo tempo: um projeto por vez, na porta 4321.
- Exportação para PowerPoint ou Keynote: o Slidesfy exporta PNG e PDF.

## Surface

### Commands

| Command | Função | Options | `data` no `--json` | Exit codes | Credenciais |
| --- | --- | --- | --- | --- | --- |
| `init [dir]` | Start a Slidesfy project: a slidesfy.json with the first slides in the chosen theme, and the asset folders. | `--theme <theme>`, `--title <title>` | `{ dir, theme, title, files }` | 2, 3 | nenhuma |
| `serve [dir]` | Serve the presentations of a slides directory: library, audience window, presenter panel and print view. | `--port <port>`, `--dev` | `{ dir, port, url, title, presentations }` | 6 | nenhuma |
| `doctor [dir]` | Diagnose every slide of a slides directory and the local environment, without changing files. | `--env` | `{ slides, environment, ok }` | 7, 10 | nenhuma |
| `themes [theme]` | List the slide themes, or show the layouts and fields of one theme. | nenhuma | lista de temas ou o tema | 6 | nenhuma |
| `export [dir]` | Export the slides of a project or library: one PNG per slide and one PDF per presentation. | `--format <png|pdf|all>`, `--out <dir>`, `--notes` | `{ dir, out, format, presentations }` | 11 | nenhuma |
| `schema` | Print the JSON Schema of slidesfy.json, with every layout and field of every theme. | nenhuma | o JSON Schema | nenhum | nenhuma |
| `tui`, `about`, `config`, `credentials`, `mcp`, `skill`, `completion` | Commands do Termfy Starter Kit. | as do kit | as do kit | as do kit | as do kit |

### Screens

| Screen | Função | Teclas |
| --- | --- | --- |
| `slides` | diagnóstico do projeto: resumo, apresentações e achados por slide; liga e desliga o servidor | `r` diagnostica de novo, `s` servidor |
| `themes` | catálogo de temas, com layouts e campos | `↑` `↓`, `Enter` |
| `overview`, `settings`, `credentials`, `docs`, `about` | telas do Termfy Starter Kit | as do kit |

### MCP

| Tipo | Nome | Função | Efeito |
| --- | --- | --- | --- |
| tool | `slides_doctor` | diagnóstico de um projeto, com achados por slide | `read` |
| tool | `slides_schema` | JSON Schema do `slidesfy.json` | `read` |
| tool | `slides_export` | exporta PNG por slide e PDF único | `write` |
| tool | `themes_list` | temas com proporção e layouts | `read` |
| tool | `theme_show` | layouts e campos de um tema | `read` |

### Settings

| Key | Tipo | Padrão | Função |
| --- | --- | --- | --- |
| `tui.initialTab` | `enum` | `slides` | aba aberta ao iniciar a TUI |
| `output.format`, `output.colors`, `tui.theme`, `tui.icons`, `tui.motion`, `tui.mouse`, `telemetry.enabled` | do kit | do kit | preferências do Termfy Starter Kit |

### Project file

| Chave | Função |
| --- | --- |
| `titulo`, `descricao`, `etiqueta` | identidade da apresentação |
| `tema`, `acento`, `duracao_minutos`, `camera`, `rotulos`, `partes_por_layout` | configurações |
| `marca` | nome, logos e cores por papel |
| `estilo` | cores e fontes por nome padrão, gerais ou por tema, e arquivos de fonte |
| `slides[]` | `layout`, campos do layout, `tema`, `fala`, `parte`, `rotulo`, `corpo`, `som`, `audio`, `anotacoes` |

## Specs

| ID | Título | Status |
| --- | --- | --- |
| 0001 | Servidor de apresentação, temas e painel | done |
| 0002 | Projeto, marca e mídia | done |
| 0003 | Paleta de anotação | done |
| 0004 | Lousa entre os slides | done |
| 0005 | Projeto em slidesfy.json | done |
| 0006 | Layouts universais de vídeo, post e áudio | done |
| 0007 | Tema changelog | done |
| 0008 | Exportação em PNG e PDF | done |
| 0009 | Cores e fontes configuráveis (estilo) | done |

## Notes

- 2026-12-01: visão macro registrada depois das entregas 0.1.0 a 0.5.0, a pedido de Luiz; as specs 0001 a 0006 descrevem o que já foi entregue.
- 2026-12-01: o projeto em JSON segue o pedido de Luiz, que prefere um arquivo escrito por agentes; a regra do Hub de configuração em TOML não se aplica ao `slidesfy.json`.
- 2026-12-01: tema `changelog` para os vídeos de changelog (spec 0007).
- 2026-12-01: tema `changelog-4x3`, pasta `examples/` e exportação em PNG e PDF (spec 0008), na 0.7.0.
- 2026-12-01: trabalho registrado na lista `slidesfy` do ClickUp (1400510000005894).
