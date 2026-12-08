# 0013 Raiz de projetos e templates

Status: done

## Goal

Rode o `slidesfy` numa pasta raiz e trabalhe a partir dela: os projetos são
as subpastas, os templates próprios ficam em `_templates/` e os templates
nativos acompanham o binário em qualquer lugar. Uma máquina pode ter quantas
raízes a pessoa quiser.

## Behavior

- A raiz é a pasta onde o comando roda, ou a pasta passada em `dir`. O
  Slidesfy procura tudo a partir dela e não sobe para as pastas de cima.
- Cada subpasta direta da raiz com `slidesfy.json` é um projeto. É a
  biblioteca que `serve`, `doctor` e `export` já abrem hoje.
- `_templates/` guarda os templates próprios da raiz, um por subpasta, cada
  um com `slidesfy.json` e os arquivos que o formato usa. Toda pasta cujo
  nome começa com `_` fica fora da biblioteca: não aparece no catálogo, no
  `doctor` nem no `export`.
- Os templates nativos são os dez modelos por tema, embutidos no binário.
  Valem em qualquer raiz, na versão do binário em uso.
- A procura por nome olha primeiro `_templates/` da raiz e depois os
  nativos. Com nome repetido, o da raiz ganha e a listagem avisa.
- `slidesfy templates` lista os templates da raiz e os nativos, com origem,
  tema, proporção e quantidade de slides. `slidesfy templates <nome>` mostra
  um deles.
- `slidesfy init <projeto> --template <nome>` copia o template inteiro para
  `<raiz>/<projeto>/`, troca o título e mantém o resto. `--theme` segue
  criando o projeto de cinco slides de hoje. As duas opções juntas são erro
  de uso.
- Todo projeto novo nasce com as mesmas pastas: `assets/brand`,
  `assets/images`, `assets/videos`, `assets/audio`, `roteiro/`, `gravacao/`
  e `export/`. O template pode trazer arquivos em qualquer uma delas.
- `slidesfy doctor` na raiz confere também cada template de `_templates/`,
  em um grupo separado dos projetos.
- `export` sem `--out` grava em `<projeto>/export/`.

## Design

`listarPastas` passa a ignorar nomes iniciados por `_`. Um módulo novo,
`src/slides/templates.ts`, lista e resolve templates das duas origens com a
mesma forma (`id`, `origem`, `caminho` ou conteúdo embutido). Os nativos
saem de `skills/slidesfy-theme-<tema>/modelo.json`, importados no build, de
modo que a skill e o binário leem o mesmo arquivo. O `init` com template
copia a árvore de arquivos e regrava só `titulo` no `slidesfy.json`.
`ASSET_DIRS` ganha `audio`, e a procura de mídia inclui `assets/audio`.

## Surface

- Command novo `templates [nome]`, com `--json`.
- `init`: argumento `dir` relativo à raiz, opção `--template`.
- `doctor --json`: `templates: [{ id, origem, problemas }]` quando a pasta
  é uma raiz.
- MCP: tools `templates_list` e `template_show`.
- TUI: módulo Templates no menu, com a origem de cada um.
- Painel web: o catálogo da biblioteca mostra os templates da raiz numa
  faixa separada, com a ação de criar projeto a partir de um deles.

## Tasks

- [x] Ignorar pastas `_` na biblioteca e criar `templates.ts`. `#termfy-cli`
- [x] Command `templates` e opção `init --template`. `#termfy-cli`
- [x] Pastas padrão do projeto, `assets/audio` e saída em `export/`. `#termfy-cli`
- [x] `doctor` com o grupo de templates. `#termfy-cli`
- [x] Tools `templates_list` e `template_show`. `#termfy-mcp`
- [x] Módulo Templates na TUI. `#termfy-tui`
- [x] Faixa de templates no catálogo do painel. `#termfy-web`
- [x] Guia, referência do CLI, OpenCLI, skills e ebook. `#termfy-docs`

## Tests

- [x] Biblioteca com `_templates/` lista só os projetos. `#termfy-test`
- [x] Resolução por nome: raiz, nativo e nome repetido. `#termfy-test`
- [x] `init --template` copia a árvore, troca o título e recusa pasta que
      já é projeto. `#termfy-test`
- [x] Cada template nativo passa no `doctor`. `#termfy-test`
- [x] `doctor` na raiz separa projetos e templates. `#termfy-test`
- [x] `export` de uma raiz sem `--out` grava em `<projeto>/export/`. `#termfy-test`
- [x] Rota de criação a partir de template (recusas de nome, pasta existente,
      servidor de projeto único) e fluxo no navegador da faixa ao painel. `#termfy-test`

## Notes

- 2026-12-08. Definido com o Luiz: o Slidesfy roda numa raiz e procura os
  arquivos a partir dela; pode haver várias raízes; os templates próprios
  ficam em `_templates/` da raiz e os nativos num lugar global do Slidesfy.
- 2026-12-08. Em aberto: uma camada de templates da pessoa em
  `~/.slidesfy/templates/`, entre a raiz e os nativos. Fica fora desta spec
  até pedido.
- 2026-12-08. Uso no Hub depois da release: `content/slides/` vira raiz,
  com `_templates/changelog/` vindo de
  `content/changelogs/05-slides/modelo-slidesfy/` e o projeto do n8n v3
  saindo de `youtube/`; `formacoes/founders/slides/` vira outra raiz, com
  `_templates/aula/` e os dez encontros no mesmo padrão de pastas.
- 2026-12-08. Entregue na 0.11.0. `init` e `templates` aceitam `--root`,
  para rodar de fora da raiz. Os campos do `doctor --json` saíram em
  inglês (`id`, `origin`, `issues`). A tela Slides da TUI não consulta a
  rede: os avisos de página remota aparecem só no command e na tool.
