# CLI

## Convenções

- `{{bin}} <command> [subcommand] [arguments] [options]`.
- Options aceitam `--key value` e `--key=value`. Não há agrupamento de flags
  curtas (`-abc`).
- `--` encerra a leitura de options; o que vem depois é argument.
- Options globais valem em qualquer posição, antes ou depois do command.
- Sem argumentos, em terminal interativo, o binário abre a TUI. Sem TTY,
  imprime o help e sai com exit code 2.
- Toda saída de dados vai para stdout. Avisos, progresso e erros em modo
  texto vão para stderr.
- Nomes de commands, subcommands, options, arguments, keys e campos de saída
  são em inglês. Mensagens do binário também.

## Options globais

| Option | Efeito |
| --- | --- |
| `-h`, `--help` | Help do command atual. Exit code 0. |
| `-V`, `--version` | Imprime `{{bin}} <version>`. Exit code 0. |
| `--json` | Saída em JSON com envelope estável. Erros também saem em JSON, em stdout. |
| `--skill [topic]` | Documentação embutida. Topics: `cli`, `tui`, `mcp`, `config`, `exit-codes`, `reference`. |
| `--opencli` | Descrição OpenCLI 0.1 da árvore de commands em JSON. |
| `--no-color` | Desliga cores ANSI. `NO_COLOR=1` tem o mesmo efeito. |

## Saída em texto e em JSON

Texto é o padrão quando `output.format` em settings.json é `text`. Com
`--json`, ou com `output.format = json`, a saída segue este envelope:

```json
{ "ok": true, "command": "{{bin}} config get", "data": { "key": "tui.theme", "value": "terminal" } }
```

Em erro:

```json
{
  "ok": false,
  "command": "{{bin}} credentials get",
  "error": { "code": 4, "name": "CREDENTIALS", "message": "Credential \"x\" not found.", "details": { "name": "x" } }
}
```

O exit code do processo é sempre o mesmo de `error.code`. Um agente deve ler
os dois: o envelope para a mensagem, o code para a classe da falha.

## Commands

| Command | Função |
| --- | --- |
| `tui [--tab <tab>]` | Abre a TUI. Exige TTY. |
| `init [dir] [--theme <theme>] [--title <title>]` | Cria um projeto: `slidesfy.toml` e uma primeira apresentação no tema escolhido. |
| `serve [dir] [--port <port>] [--dev]` | Serve as apresentações da pasta: biblioteca, janela do público, painel do apresentador e impressão. |
| `doctor [dir] [--env]` | Diagnostica cada slide da pasta e o ambiente local. |
| `themes [theme]` | Lista os temas ou mostra os layouts e campos de um tema. |
| `about` | Version, executable, runtime, platform e credits. |
| `config list\|get\|set\|unset\|path\|schema` | Preferências em settings.json. |
| `credentials set\|get\|list\|remove\|status\|clear\|rotate-key` | Cofre cifrado em credentials.json. |
| `mcp [--list]` | Servidor MCP via stdio, ou listagem do que ele registra. |
| `skill [topic]` | Mesmo efeito de `--skill`. |
| `completion <shell>` | Gera script para `bash`, `zsh` ou `fish`. |

## Como adicionar um command

1. Copie `template/command/example.ts` para `src/cli/commands/<name>.ts`.
2. Preencha `name`, `description`, `arguments`, `options`, `examples` e
   `exitCodes`. Toda option precisa de `description`; é ela que aparece no
   `--help`, no `--skill` e no OpenCLI.
3. Implemente `run(ctx)` devolvendo `{ data, text }`. `data` é o que sai em
   `--json`; `text` é o que sai para humanos. Lance `AppError` (ou use
   `error.*`) para falhas previstas, com o exit code certo.
4. Registre o command em `src/cli/commands.ts`.
5. Rode `bun test`, `bun run opencli` e confira `docs/opencli.json`.

Segredos nunca entram por argument de linha de comando. Leia pelo stdin ou
por `readSecret()`; grave com `setCredential()`; recupere com
`getCredential()`, que encerra com exit code 4 quando o valor não existe.

## Novo projeto

`{{bin}} init [dir]` cria o projeto na pasta indicada, a atual por padrão, e a pasta quando ela não existe. Grava o `slidesfy.toml`, as pastas de `assets/` e os slides em `slides.md`, na raiz do projeto, com o layout de abertura do tema, três layouts de conteúdo e o de fecho. `--theme` escolhe o tema, `default` por padrão, e `--title` dá o título da coleção e da apresentação. O command nunca sobrescreve: uma pasta que já tem `slidesfy.toml` produz exit code 2. Com `--json`, `data` traz `{ dir, theme, title, files }`.

## Servidor de apresentação

`{{bin}} serve [dir]` sobe o servidor da pasta de slides, a atual por padrão. A pasta guarda o `slidesfy.toml` e as apresentações em Markdown, uma por subpasta. O servidor escuta em todas as interfaces e aceita qualquer nome de host, então o painel abre pelo IP, pelo nome da máquina ou pelo Tailscale. O Slidesfy serve um projeto por vez, sempre na porta 4321; `--port` troca a porta quando ela estiver ocupada. Os endereços são `/` para a biblioteca, `/<apresentacao>` para a janela do público, `/<apresentacao>/painel` para o painel e `/<apresentacao>/imprimir` para a impressão. Os endereços da versão 0.1.0, com o prefixo `/a/`, redirecionam para os novos. Os avisos de início vão para stderr, e o processo segue até Ctrl+C. Com `--json`, `data` traz `{ dir, port, url, title, presentations }` ao encerrar.

A opção `--dev` liga a recarga de código do Bun, que só aceita `localhost`, e serve a quem altera o próprio Slidesfy. Uma pasta sem apresentação produz exit code 6.

## Temas

`{{bin}} themes` lista os temas com proporção e número de layouts. `{{bin}} themes <theme>` mostra a aparência do tema e cada layout com os campos de frontmatter, marcando os obrigatórios. Um tema desconhecido produz exit code 6. Com `--json`, `data` traz a lista de temas ou a definição completa do tema.

## Diagnóstico e completion

`{{bin}} doctor [dir]` lê cada apresentação da pasta, a atual por padrão, e confere cada slide: tema e layout conhecidos, campos obrigatórios, frontmatter válido e imagens presentes falham; campo fora do layout, slide sem `fala`, layout de texto sem texto e apresentação longa sem partes geram aviso. Também confere o `slidesfy.toml`: arquivo ausente gera aviso, tema padrão desconhecido falha. Um slide que falha produz exit code 10. Em JSON, `data` contém `{ slides, environment, ok }`; `slides` traz o resumo, os achados da coleção e cada apresentação com `status` e `issues`.

Com `--env`, o doctor confere só o ambiente: Bun 1.4.4 ou superior, TTY de stdin/stdout,
pasta de dados com 0700, leitura de settings.json, origem da master key,
decifragem do cofre, versão e plataforma. Cada linha usa ✓, ! ou ✗.
Em JSON, `data` contém `{ checks, ok }`; cada check tem `name`, `status`
e `detail`. Ausência de TTY ou de arquivos ainda não criados gera `warn`.
Uma verificação com `fail` produz exit code 3; as demais retornam 0.
O diagnóstico não cria arquivos nem mostra segredos.

`{{bin}} completion <shell>` imprime o script em stdout. O argument `shell`
aceita `bash`, `zsh` ou `fish`; subcommands, options locais e globais e valores
de enum vêm do registry. Com `--json`, `data` contém `{ shell, script }`.
O script Zsh usa `compdef` e `compadd`, sem `bashcompinit`.
Instale na sessão atual ou acrescente a linha ao arquivo de inicialização:

```bash
eval "$({{bin}} completion bash)"
eval "$({{bin}} completion zsh)"
# fish
{{bin}} completion fish | source
```

`{{bin}} --skill reference` retorna somente a referência gerada, com
commands, arguments, options e exit codes. `skill reference` tem o mesmo
resultado, sem os capítulos da documentação.
