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
| `init [dir] [--theme <theme>] [--title <title>]` | Cria um projeto: `slidesfy.json` com os primeiros slides no tema escolhido e as pastas de `assets/`. |
| `schema` | Imprime o JSON Schema do `slidesfy.json`, com todos os layouts e campos. |
| `serve [dir] [--port <port>] [--dev]` | Serve as apresentações da pasta: biblioteca, janela do público, painel do apresentador e impressão. |
| `export [dir]` | Gera um PNG por slide, um PDF por apresentação ou os dois. |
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

`{{bin}} init [dir]` cria o projeto na pasta indicada, a atual por padrão. A pasta é criada quando não existe. O command grava o `slidesfy.json`, com as configurações e os primeiros slides (o layout de abertura do tema, três layouts de conteúdo e o de fecho). Cria também as pastas `assets/brand`, `assets/images` e `assets/videos`. `--theme` escolhe o tema, `default` por padrão. `--title` dá o título. O command nunca sobrescreve: uma pasta que já tem `slidesfy.json` produz exit code 2. Com `--json`, `data` traz `{ dir, theme, title, files }`.

`{{bin}} schema` imprime o JSON Schema do `slidesfy.json`: as configurações, a marca, todos os layouts de todos os temas com os campos de cada um, os layouts universais e as formas de mídia. Com `--json`, o schema vem em `data`. O agente valida com ele o arquivo que escreve.

## Servidor de apresentação

`{{bin}} serve [dir]` sobe o servidor do projeto, a pasta atual por padrão. A pasta guarda o `slidesfy.json`. Uma pasta cujas subpastas são projetos abre como biblioteca, com uma apresentação por subpasta. O servidor escuta em todas as interfaces e aceita qualquer nome de host: o painel abre pelo IP, pelo nome da máquina ou pelo Tailscale. O Slidesfy serve um projeto por vez, na porta 4321 por padrão; `--port` troca a porta quando ela estiver ocupada. Num projeto, os endereços são `/` para a janela do público, `/painel` para o painel e `/imprimir` para a impressão. Numa biblioteca, `/` mostra a lista e cada apresentação fica em `/<apresentacao>`, `/<apresentacao>/painel` e `/<apresentacao>/imprimir`. Os avisos de início vão para stderr. O processo segue até Ctrl+C. Com `--json`, `data` traz `{ dir, port, url, title, presentations }` ao encerrar.

A opção `--dev` liga a recarga de código do Bun, que só aceita `localhost`. Ela serve ao desenvolvimento do próprio Slidesfy. Uma pasta sem apresentação produz exit code 6.

## Exportar slides

`{{bin}} export [dir]` lê um projeto ou uma biblioteca. Se você omitir a pasta,
o comando usa o diretório atual.

| Option | Efeito |
| --- | --- |
| `--format <format>` | Aceita `png`, `pdf` ou `all`. O padrão é `all`. |
| `--out <folder>` | Define a pasta de destino. O padrão é `export/` dentro da pasta informada em `dir`. |
| `--notes` | Inclui a fala em uma faixa na própria página do slide no PDF. |
| `--json` | Retorna `{ dir, out, format, presentations }` em `data`. Cada apresentação traz `id`, `title` e `files` com os caminhos absolutos. |

Os PNGs vão para `png/NN-<layout>.png`. O PDF usa o título da apresentação no
nome do arquivo. Para uma biblioteca, cada projeto ganha sua própria subpasta.
Arquivos de mesmo nome são substituídos. O progresso sai em stderr e a lista de
arquivos em stdout.

O comando usa Chrome ou Chromium. Se nenhum navegador puder iniciar, o exit
code é 11. Instale o Chromium com `npx playwright install chromium`.

## Temas

`{{bin}} themes` lista os temas com proporção e número de layouts. `{{bin}} themes <theme>` mostra a aparência do tema e cada layout com os campos, marcando os obrigatórios. Um tema desconhecido produz exit code 6. Com `--json`, `data` traz a lista de temas ou a definição completa do tema.

## Diagnóstico e completion

`{{bin}} doctor [dir]` lê cada apresentação da pasta, a atual por padrão. Ele confere cada slide: tema e layout conhecidos, campos obrigatórios, `slidesfy.json` válido e mídia presente falham; campo fora do layout, slide sem `fala`, layout de texto sem texto e apresentação longa sem partes geram aviso. Também confere as configurações do projeto: pasta sem `slidesfy.json` ou JSON inválido falham, tema do projeto desconhecido falha, logo ausente e cor fora do hexadecimal falham. Um slide que falha produz exit code 10. Em JSON, `data` contém `{ slides, environment, ok }`; `slides` traz o resumo, os achados da coleção e cada apresentação com `status` e `issues`.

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
