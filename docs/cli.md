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
| `init [dir] [--theme <theme>] [--template <name>] [--title <title>] [--root <dir>]` | Cria um projeto: `slidesfy.json` com os primeiros slides no tema escolhido, ou a cópia de um template, no tema dele ou em outro da mesma família, e as pastas padrão. |
| `schema` | Imprime o JSON Schema do `slidesfy.json`, com todos os layouts e campos. |
| `serve [dir] [--port <port>] [--dev]` | Serve as apresentações da pasta: biblioteca, janela do público, painel do apresentador e impressão. |
| `export [dir]` | Gera um PNG por slide, um PDF por apresentação ou os dois. |
| `doctor [dir] [--env] [--fit] [--ratio <ratio>]` | Diagnostica cada slide da pasta e o ambiente local. |
| `themes [theme]` | Lista os temas ou mostra os layouts e campos de um tema. |
| `templates [name] [--root <dir>]` | Lista os templates da raiz (`_templates/`) e os nativos, ou mostra um deles. |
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

`{{bin}} init [dir]` cria o projeto na pasta indicada, relativa à raiz, a própria raiz por padrão. A raiz é a pasta atual ou a de `--root <dir>`, e é nela que o command procura `_templates/`. A pasta é criada quando não existe. Sem `--template`, o command grava o `slidesfy.json`, com as configurações e os primeiros slides (o layout de abertura do tema, três layouts de conteúdo e o de fecho). `--theme` escolhe o tema, `default` por padrão. `--title` dá o título, o nome da pasta por padrão.

`--template <name>` copia um template inteiro para a pasta e regrava só o `titulo` do `slidesfy.json`. O nome é procurado primeiro em `_templates/` da raiz e depois entre os templates nativos, um por tema. De um template da raiz vem a árvore inteira de arquivos; arquivos que já existem na pasta de destino ficam como estão. Um template nativo traz só o `slidesfy.json` e cita arquivos de mídia de exemplo, que o `doctor` aponta até você colocar os seus ou tirar os campos. Um template que não existe produz exit code 6.

`--template <name>` com `--theme <theme>` cria o projeto do template no tema pedido e regrava também o campo `tema` do `slidesfy.json`. Vale quando o tema do template e o tema pedido estão na mesma família de temas: um template da família `default` (`default`, `dark`, `chalkboard`, `gradient`, `blocks`, `paper` e `neon`) serve em qualquer um dos sete, porque todos têm os mesmos layouts e os mesmos campos. Slides com `tema` próprio dentro do template ficam como estão. Pedir o próprio tema do template não muda nada. Fora da família, como `--template changelog --theme dark`, o command recusa com exit code 2, diz quais temas o template aceita e não cria a pasta. `slidesfy templates` mostra os temas aceitos por template.

Todo projeto novo nasce com as mesmas pastas, cada uma com um `.gitkeep`: `assets/brand`, `assets/images`, `assets/videos`, `assets/audio`, `assets/pages`, `roteiro/`, `gravacao/` e `export/`, mais o `assets/README.md`. O command nunca sobrescreve: uma pasta que já tem `slidesfy.json` produz exit code 2. Com `--json`, `data` traz `{ dir, theme, title, template, folders, files }`; `template` é `null` sem `--template` e `{ id, origin, path }` com ele.

`{{bin}} schema` imprime o JSON Schema do `slidesfy.json`: as configurações, a marca, todos os layouts de todos os temas com os campos de cada um, os layouts universais e as formas de mídia. Com `--json`, o schema vem em `data`. O agente valida com ele o arquivo que escreve.

## Servidor de apresentação

`{{bin}} serve [dir]` sobe o servidor do projeto. A pasta atual é o padrão e
o projeto fica em `slidesfy.json`. Uma pasta que reúne projetos em subpastas
abre como biblioteca. O servidor usa a porta 4321 por padrão. Use `--port`
para escolher outra porta.

O comando imprime em stderr os links do painel e do público para `localhost`
e para um IPv4 por interface externa, com as pontes e interfaces do Docker
fora da lista. O link marcado `Tailscale` usa o nome MagicDNS quando
disponível e o IPv4 da interface nos demais casos.

Num projeto, `/` abre a janela do público, `/painel` abre o painel e
`/imprimir` abre a versão para impressão. Numa biblioteca, os dois links
impressos levam a `/`, onde você escolhe a apresentação. Cada projeto tem
os seus próprios caminhos `/<apresentacao>`, `/<apresentacao>/painel` e
`/<apresentacao>/imprimir`.

A opção `--dev` liga a recarga de código do Bun durante o desenvolvimento
do Slidesfy. Ela aceita apenas `localhost` e emite um aviso ao iniciar. Para
abrir os slides em outro dispositivo, rode `{{bin}} serve` sem `--dev`.

Ctrl+C encerra o servidor com código 130. Com `--json`, stdout devolve
`{ dir, port, url, title, presentations, urls }` em `data` ao encerrar.
Cada item de `urls` contém `label`, `presenter` e `audience`. Uma pasta sem
apresentação produz exit code 6.

## Exportar slides

`{{bin}} export [dir]` lê um projeto ou uma biblioteca. Se você omitir a pasta,
o comando usa o diretório atual.

| Option | Efeito |
| --- | --- |
| `--format <format>` | Aceita `png`, `pdf` ou `all`. O padrão é `all`. |
| `--out <folder>` | Define a pasta de destino. Sem ela, cada projeto grava em `<projeto>/export/`, também quando `dir` é uma raiz. |
| `--notes` | Inclui a fala em uma faixa na própria página do slide no PDF. |
| `--ratio <ratio>` | Usa `16:9` ou `6:5` como proporção do projeto durante a exportação. |
| `--json` | Retorna `{ dir, out, format, presentations }` em `data`. Cada apresentação traz `id`, `title`, `files` com os caminhos absolutos e `overflows` com os achados de encaixe. |

Os PNGs vão para `png/NN-<layout>.png`. O PDF usa o título da apresentação no
nome do arquivo. Sem `--out`, cada projeto grava na própria pasta `export/`: num projeto, `<projeto>/export/`; numa raiz, `<raiz>/<projeto>/export/` para cada projeto, e os templates de `_templates/` ficam de fora. Com `--out` numa raiz, cada projeto ganha uma subpasta com o seu nome dentro do destino. Um slide `pagina` sai com a primeira tela da página, e um slide `captura` sai pelo topo da imagem.
Arquivos de mesmo nome são substituídos. O progresso sai em stderr e a lista de
arquivos em stdout.
Com `--ratio`, a escolha vale só para a execução. Um slide com proporção
fixa conserva seu tamanho.
Se o conteúdo exceder a área do layout, o export avisa em stderr e conclui a
exportação. Cada achado em `overflows` traz `slide`, a posição de origem no
JSON a partir de 1, `page`, a página dentro desse slide, e `layout`.

O comando usa Chrome ou Chromium. Se nenhum navegador puder iniciar, o exit
code é 11. Instale o Chromium com `npx playwright install chromium`.

## Raiz e templates

A raiz é a pasta onde o command roda, ou a pasta passada em `dir`. O `{{bin}}` procura tudo a partir dela e não sobe para as pastas de cima. Cada subpasta direta com `slidesfy.json` é um projeto. Uma máquina pode ter quantas raízes você quiser.

`_templates/` guarda os templates próprios da raiz, um por subpasta, cada um com `slidesfy.json` e os arquivos que ele usa. Toda pasta cujo nome começa com `_` fica fora da biblioteca: não aparece no catálogo, no `doctor` nem no `export`. Os templates nativos são os modelos completos de cada tema (`skills/slidesfy-theme-<tema>/modelo.json`), embutidos no binário e válidos em qualquer raiz.

`{{bin}} templates` lista os templates da raiz e depois os nativos, com origem, tema, proporção e quantidade de slides. Quando um template da raiz tem o nome de um nativo, o da raiz ganha e a listagem marca o nativo como encoberto (`shadowed`). `{{bin}} templates <name>` mostra um deles: origem, tema, proporção, o layout de cada slide e os arquivos. `--root <dir>` lê outra raiz. Um nome que não existe produz exit code 6. Com `--json`, a listagem traz `{ root, templates }`, cada template com `id`, `origin` (`root` ou `native`), `path`, `title`, `theme`, `themes`, `ratio`, `slides`, `shadowed` e, num template inválido, `error`. `themes` lista os temas que o template aceita no `init --theme`: a família inteira do tema dele, na ordem do registro, ou só o próprio tema. No texto, a coluna depois do tema resume a lista, como `default family (7)`, ou repete o tema quando ele não tem família. Um template mostrado traz também `description`, `shadows`, `files` e `layouts`.

## Temas

`{{bin}} themes` lista os temas com a família, as proporções e o número de layouts. Os sete temas que usam os layouts do `default` aparecem marcados com `default family`; os demais têm layouts próprios. `{{bin}} themes <theme>` mostra o formato padrão, as dimensões em cada formato e os campos dos layouts. Com `--json`, `family` traz a família do tema (`default` nos sete temas da família, texto vazio nos demais), `ratio`, `width` e `height` descrevem o padrão e `ratios` lista todos os formatos do tema.

## Diagnóstico e completion

`{{bin}} doctor [dir]` lê cada apresentação da pasta, a atual por padrão. Ele confere cada slide: tema e layout conhecidos, campos obrigatórios, `slidesfy.json` válido e mídia presente falham; campo fora do layout, slide sem `fala`, layout de texto sem texto e apresentação longa sem partes geram aviso. Também confere as configurações do projeto: pasta sem `slidesfy.json` ou JSON inválido falham, tema do projeto desconhecido falha, logo ausente e cor fora do hexadecimal falham. Um slide que falha produz exit code 10. Em JSON, `data` contém `{ slides, environment, ok }`; `slides` traz o resumo, os achados da coleção e cada apresentação com `status` e `issues`.

Numa raiz, o `doctor` confere também cada template de `_templates/`, num grupo separado dos projetos: no texto, a seção `Templates (_templates/)` vem depois das apresentações; em JSON, `slides.templates` lista `{ id, origin, path, title, slides, status, issues }` e `slides.summary.templates` conta os templates. Os achados dos templates entram nos totais e no exit code. Uma raiz só com templates gera aviso, não falha. Quando a pasta é um projeto, `templates` não aparece.

Num slide `pagina` com URL, o `doctor` consulta os cabeçalhos da página com limite de tempo e gera dois avisos possíveis: `page-blocks-embedding`, quando `X-Frame-Options` ou `frame-ancestors` proíbem mostrar a página dentro de outra, e `page-unreachable`, quando o site não responde a tempo ou a máquina está sem rede. Os dois são avisos e não mudam o exit code. Um arquivo HTML do projeto que não existe na pasta do projeto nem em `assets/pages/` falha.

| Option | Efeito |
| --- | --- |
| `--fit` | Renderiza cada página na proporção ativa em Chrome ou Chromium, em modo headless, e falha com exit code 10 se o conteúdo exceder a área do layout. |
| `--ratio <ratio>` | Usa `16:9` ou `6:5` como proporção do projeto durante o diagnóstico estático ou com `--fit`. |
| `--env` | Confere apenas o ambiente local. |

A checagem estática informa quantas páginas cada slide de origem gera em
`presentations[].slidePages`. Com `--fit`, os achados em `issues` incluem
`slide` e `page`, ambos a partir de 1, e `layout`. Use
`{{bin}} doctor <pasta> --fit --json` para ler esses campos por script. Se o
navegador compatível estiver indisponível, o comando retorna exit code 11.
Use `{{bin}} doctor <pasta> --fit --ratio 6:5` para conferir o encaixe em
6:5 sem gravar a preferência no projeto.

`doctor` e `export` retornam exit code 2 se `--ratio` receber um valor
fora das opções aceitas. Uma proporção inválida no `slidesfy.json` gera
uma falha no diagnóstico.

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
