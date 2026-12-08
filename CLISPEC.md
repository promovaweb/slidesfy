# Slidesfy

`slidesfy`: Slide projects in one JSON file written by agents: themes, presentation server, presenter panel with annotations and whiteboards, diagnostics and MCP server.

## Purpose

Um agente transforma um roteiro ou texto em uma apresentação no tema escolhido e grava o projeto em `slidesfy.json`. O Slidesfy serve a apresentação no navegador e grava as anotações e lousas no mesmo arquivo. O painel salva a proporção em 16:9 ou 6:5 e atualiza a janela do público. Em 16:9, o slide reserva um canto para a câmera. O navegador carrega os vídeos do YouTube e os posts do X durante a apresentação.

## Audiences

| Público | Modo | Necessidade |
| --- | --- | --- |
| apresentador | servidor no navegador | apresentar, anotar, desenhar em lousas e acompanhar o tempo |
| apresentador | TUI e CLI texto | criar o projeto, ver o diagnóstico dos slides e consultar os temas |
| agente | skills, MCP e CLI `--json` | escrever o `slidesfy.json` no tema certo, validar com o schema e conferir com o doctor |
| CI | CLI `--json` | conferir os slides antes de publicar |

## Out of scope

- Edição visual de slides. O agente escreve o projeto em `slidesfy.json`.
- Projetos em Markdown com frontmatter, o formato anterior à 0.5.0: não abrem mais.
- Vários projetos servidos ao mesmo tempo: um projeto por vez, na porta 4321.
- Exportação para PowerPoint ou Keynote: o Slidesfy exporta PNG e PDF.

## Surface

### Commands

| Command | Função | Options | `data` no `--json` | Exit codes | Credenciais |
| --- | --- | --- | --- | --- | --- |
| `init [dir]` | Start a Slidesfy project: a slidesfy.json with the first slides in the chosen theme, or a copy of a template, and the standard folders. | `--theme <theme>` ou `--template <name>`, `--title <title>`, `--root <dir>` | `{ dir, theme, title, template, folders, files }` | 2, 3, 6 | nenhuma |
| `serve [dir]` | Serve the presentations of a slides directory: library, audience window, presenter panel and print view. | `--port <port>`, `--dev` (só `localhost`) | `{ dir, port, url, title, presentations, urls: [{ label, presenter, audience }] }` | 2, 6, 130 | nenhuma |
| `doctor [dir]` | Diagnose every slide of a slides directory and the local environment, without changing files. Numa raiz, confere também os templates; avisa `page-blocks-embedding` e `page-unreachable`. | `--env`, `--fit`, `--ratio <16:9\|6:5>` | `{ slides, environment, ok }`, com `slides.templates` numa raiz | 2, 3, 10, 11 | nenhuma |
| `themes [theme]` | List the slide themes, or show the layouts and fields of one theme. | nenhuma | lista de temas ou o tema | 6 | nenhuma |
| `templates [name]` | List the templates of the root (`_templates/`) and the native ones, or show one template. | `--root <dir>` | `{ root, templates }` ou o template | 6 | nenhuma |
| `export [dir]` | Export the slides of a project or library: one PNG per slide and one PDF per presentation. | `--format <png\|pdf\|all>`, `--out <dir>`, `--notes`, `--ratio <16:9\|6:5>` | `{ dir, out, format, presentations }` | 2, 6, 7, 10, 11, 130 | nenhuma |
| `schema` | Print the JSON Schema of slidesfy.json, with every layout and field of every theme. | nenhuma | o JSON Schema | nenhum | nenhuma |
| `tui`, `about`, `config`, `credentials`, `mcp`, `skill`, `completion` | Commands do Termfy Starter Kit. | as do kit | as do kit | as do kit | as do kit |

### Screens

| Screen | Função | Teclas |
| --- | --- | --- |
| `slides` | diagnóstico do projeto: resumo, apresentações e achados por slide; liga e desliga o servidor | `r` diagnostica de novo, `s` servidor |
| `themes` | catálogo de temas, com layouts e campos | `↑` `↓`, `Enter` |
| `templates` | templates da raiz e nativos, com origem, tema, proporção, slides e o command `init --template` | `↑` `↓`, `r` recarrega |
| `overview`, `settings`, `credentials`, `docs`, `about` | telas do Termfy Starter Kit | as do kit |

### MCP

| Tipo | Nome | Função | Efeito |
| --- | --- | --- | --- |
| tool | `slides_doctor` | diagnóstico de um projeto, com achados por slide, `fit` e `ratio` opcionais | `read` |
| tool | `slides_schema` | JSON Schema do `slidesfy.json` | `read` |
| tool | `slides_export` | exporta PNG por slide e PDF único, com `ratio` opcional | `write` |
| tool | `themes_list` | temas com proporções, tamanhos e layouts | `read` |
| tool | `theme_show` | layouts e campos de um tema | `read` |
| tool | `templates_list` | templates da raiz (`_templates/`) e nativos, com origem e `shadowed` | `read` |
| tool | `template_show` | um template: origem, tema, proporção, layouts e arquivos | `read` |

### Settings

| Key | Tipo | Padrão | Função |
| --- | --- | --- | --- |
| `tui.initialTab` | `enum` | `slides` | aba aberta ao iniciar a TUI |
| `output.format`, `output.colors`, `tui.theme`, `tui.icons`, `tui.motion`, `tui.mouse`, `telemetry.enabled` | do kit | do kit | preferências do Termfy Starter Kit |

### Project file

| Chave | Função |
| --- | --- |
| `titulo`, `descricao`, `etiqueta` | identidade da apresentação |
| `tema`, `proporcao`, `acento`, `duracao_minutos`, `camera`, `rotulos`, `partes_por_layout` | configurações. `proporcao` aceita `"16:9"` e `"6:5"`. |
| `marca` | nome, logos e cores por papel |
| `estilo` | cores e fontes por nome padrão, gerais ou por tema, e arquivos de fonte |
| `slides[]` | `layout`, campos do layout, `tema`, `proporcao` fixa, `fala`, `parte`, `rotulo`, `corpo`, `som`, `audio`, `anotacoes`. Layouts universais: `lousa`, `video`, `tweet`, `audio`, `pagina` (campos `pagina`, `captura`, `fonte`) e `captura` (campos `captura`, `fonte`). |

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
| 0010 | Paginação sem zoom e abertura de seção no changelog | in progress |
| 0011 | Proporção escolhida no painel em todos os temas | in progress |
| 0012 | Endereços de acesso na rede | done |
| 0013 | Raiz de projetos e templates | done |
| 0014 | Página e captura de tela dentro do slide | done |
| 0015 | Família de temas padrão e tema na criação do projeto | done |
| 0016 | Protocolo de slides | draft |

## Notes

- 2026-12-01: visão macro registrada depois das entregas 0.1.0 a 0.5.0, a pedido de Luiz; as specs 0001 a 0006 descrevem o que já foi entregue.
- 2026-12-01: o projeto em JSON segue o pedido de Luiz, que prefere um arquivo escrito por agentes; a regra do Hub de configuração em TOML não se aplica ao `slidesfy.json`.
- 2026-12-01: tema `changelog` para os vídeos de changelog (spec 0007).
- 2026-12-01: pasta `examples/` e exportação em PNG e PDF (spec 0008), na 0.7.0.
- 2026-12-01: trabalho registrado na lista `slidesfy` do ClickUp (1400510000005894).
- 2026-12-08: raiz de projetos com `_templates/`, templates nativos embutidos, command `templates`, `init --template` e `--root`, pastas padrão do projeto (spec 0013); layouts universais `pagina` e `captura` para comentar notícias (spec 0014).
- 2026-12-08: temas `gradient`, `blocks`, `paper` e `neon`, família padrão com os mesmos layouts, `init --theme` com template e seletor de tema no painel e no catálogo (spec 0015), na 0.12.0. A spec 0016 define o protocolo de slides, com os mesmos tipos em todos os temas, para a 1.0.
