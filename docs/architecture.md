# Arquitetura

```text
src/
  main.ts                 entry point: decide TUI, CLI ou help
  app/
    manifest.ts           identidade do binário (name, version, author, links)
    exit-codes.ts         tabela de exit codes
    errors.ts             AppError e atalhos error.*
  cli/
    index.ts              runCli(argv): parse, options globais, envelope JSON
    registry.ts           tipos Command, OptionDefinition, Context, Result
    parser.ts             argv → command, arguments e options
    help.ts               renderização do --help a partir do registry
    opencli.ts            descrição OpenCLI a partir do registry
    format.ts             cores, tabelas e seções da saída de texto
    input.ts              leitura de segredos e confirmações
    commands.ts           raiz da árvore de commands
    commands/             um arquivo por command
  config/
    paths.ts              ~/.<bin>/ e variáveis de ambiente
    settings.ts           settings.json e SETTINGS_SCHEMA
    crypto.ts             AES-256-GCM e master key
    credentials.ts        cofre cifrado
  mcp/
    server.ts             McpServer, stdio e catalog para `mcp --list`
    tools/                uma função de registro por grupo de tools
    resources/            resources e templates
    prompts.ts            prompts
  tui/
    index.ts              shell: aba ativa, foco, paleta, status bar, watch, pausa
    overlays.ts           diálogos, paleta de comandos, help e toasts
    pointer.ts            clickable: clique, hover e ponteiro de mão
    spacing.ts            tokens de margem, padding e gaps por faixa
    theme.ts              cores herdadas do terminal
    icons.ts              conjuntos de ícones nerd, unicode e ascii
    screen.ts             contrato Screen e ScreenContext
    components.ts         panel, table, listPanel, stateView, spinner, link
    screens/              uma aba por arquivo: overview, settings,
                          credentials, docs e about
  skill/
    index.ts              docs/ embutida + referência gerada do registry
  slides/
    projeto.ts            leitura e gravação do slidesfy.json
    content.ts            projetos de uma pasta ou raiz (pastas `_` ficam fora)
    templates.ts          templates de `_templates/` da raiz e nativos embutidos
    pagina.ts             campo `pagina`, arquivos de `assets/pages/` e conferência de embutir
    universais.ts         layouts universais: lousa, video, tweet, audio, pagina, captura
    doctor.ts             diagnóstico dos projetos e dos templates
    export.ts             PNG e PDF em Chromium headless
    themes/               definição de cada tema
  web/
    server.ts             servidor da apresentação: biblioteca, painel, público, impressão
    app/                  interface em React
docs/                     documentação do binário; entra no --skill
template/                 stubs de command, screen, tool e banco SQLite opcional
.agents/skills/           skills do framework Termfy, instaladas via npx skills
scripts/                  build, init e checks
tests/                    bun test
```

## Fluxo de execução

1. `main.ts` lê `argv`. Sem argumentos e com TTY, chama `runCli(["tui"])`.
   Sem TTY, imprime o help e sai com 2. Com argumentos, passa adiante.
2. `parser.ts` caminha pela árvore do registry, separa options e arguments e
   valida contra as definições. Falhas viram `AppError(2)`.
3. `index.ts` trata `--version`, `--opencli`, `--skill` e `--help`. Depois
   chama `run(ctx)` do command.
4. O command devolve `{ data, text }`. `index.ts` imprime texto ou o
   envelope JSON e devolve o exit code.
5. `main.ts` encerra o processo com esse code.

`mcp` e `tui` são commands como os demais; eles só não devolvem antes de o
transporte ou o renderer fechar.

## Regras de dependência

- `app/` não importa de nenhuma outra camada.
- `config/` importa só de `app/`.
- `cli/`, `mcp/` e `tui/` importam de `app/` e `config/`. `mcp/` e `tui/`
  podem reutilizar funções de `cli/commands/*` que coletam dados (como
  `aboutData`). Fora do command `tui`, `cli/` não importa de `tui/`.
- `skill/` importa de `cli/registry.ts` para gerar a referência.

## Idioma do código

Todo o código é em inglês: nomes de arquivos, identificadores, comentários,
mensagens do binário, commands, options, keys e campos do `--json`. A
documentação em `docs/`, o `README.md`, o `AGENTS.md` e as skills são em
português do Brasil com os termos técnicos em inglês.

## Build

`bun run build` compila `src/main.ts` em `dist/<bin>` para a plataforma atual
com `bun build --compile`. `bun run build:all` gera linux-x64, linux-arm64,
darwin-x64, darwin-arm64 e windows-x64. O OpenTUI embute a biblioteca nativa
no executável; o `docs/` entra como texto; o `package.json` entra como JSON.

## Servidor de apresentação

`web/server.ts` serve a biblioteca, o painel, a janela do público e a
impressão, mais a API em `/api/`. A rota `/paginas/<id>/*` entrega os HTML
do projeto usados pelo layout `pagina`, com os arquivos relativos (CSS,
imagens, scripts) da pasta da apresentação, da raiz e de `assets/pages/`,
sem sair do projeto e sempre com `Content-Security-Policy: sandbox`.
`/api/apresentacoes/<id>/paginas/<indice>` confere se a URL de um slide
`pagina` aceita ser embutida.

As janelas de uma apresentação conversam por WebSocket. Além do slide no
ar, das anotações e da proporção, a mensagem `rolagem` leva a posição da
captura rolada numa janela, e `rolagens` entrega a uma janela recém-aberta
as posições guardadas em memória no servidor.
