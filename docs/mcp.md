# MCP

`{{bin}} mcp` transforma o processo em um servidor Model Context Protocol
sobre stdio. Nada mais é escrito em stdout; diagnósticos vão para stderr.

## Configuração no cliente

```json
{
  "mcpServers": {
    "{{bin}}": { "command": "{{bin}}", "args": ["mcp"] }
  }
}
```

Para o Claude Code: `claude mcp add {{bin}} -- {{bin}} mcp`.
Para desenvolvimento, sem compilar: `"command": "bun", "args": ["run", "src/main.ts", "mcp"]`.

## Tools

| Tool | Entrada | Saída |
| --- | --- | --- |
| `slides_doctor` | `dir`, `fit?`, `ratio?` | diagnóstico do projeto, com páginas por slide de origem e `isError: true` se algum slide falhar |
| `slides_export` | `dir?`, `format?`, `out?`, `notes?`, `ratio?` | grava os arquivos e devolve `{ dir, out, format, presentations }` |
| `slides_schema` | nenhum | JSON Schema do `slidesfy.json`, com todos os layouts e campos de todos os temas |
| `themes_list` | nenhuma | temas com `family` (`default` nos sete temas da família, vazio nos demais), proporção padrão, tamanhos disponíveis e nomes dos layouts |
| `templates_list` | `root?` | templates da raiz (`_templates/`) e nativos, com `id`, `origin`, `theme`, `themes` (temas aceitos no `init --theme`), `ratio`, `slides` e `shadowed` |
| `template_show` | `name`, `root?` | um template: origem, tema, temas aceitos (`themes`), proporção, layouts, arquivos; `isError` quando não existe |
| `theme_show` | `theme` | aparência, uso, cuidados, roteiro e campos de cada layout; `isError` quando o tema não existe |
| `doctor` | nenhuma | `{ checks, ok }` do ambiente; `isError: true` se houver `fail` |
| `about` | nenhuma | identity, runtime, platform, data directory e credits |
| `exit_codes` | nenhuma | tabela de exit codes |
| `skill` | `topic?` (`cli`, `tui`, `mcp`, `config`, `exit-codes`, `reference`) | documentação em Markdown |
| `config_list` | nenhuma | keys de settings.json em vigor e o schema |
| `config_get` | `key` | valor da key; `isError` quando não existe |
| `credentials_status` | nenhuma | file, master key source, count e names |

A tool `slides_doctor` aceita `fit: true` para renderizar as páginas em Chrome
ou Chromium em modo headless. Um estouro de layout gera um achado com `slide`,
`page` e `layout`. `slide` identifica a origem no JSON e `page` identifica a
página dentro desse slide, ambos a partir de 1.

As duas tools aceitam `ratio: "16:9"` ou `ratio: "6:5"` para escolher a
proporção do projeto durante a chamada. A proporção fixa de um slide tem
prioridade. O diagnóstico retorna a proporção do projeto em
`presentations[].ratio`.
Nesse caso, `slides_doctor` retorna um aviso em `collectionIssues`.

A tool `slides_export` grava arquivos e pode substituir saídas de mesmo nome.
Cada apresentação inclui `overflows`, com os mesmos campos de localização.
Aceita os mesmos valores e padrões de `slidesfy export`. Em caso de falha,
retorna `isError: true` com a mensagem. O servidor protege os valores das
credenciais em todas as tools.

## Resources

| URI | Conteúdo |
| --- | --- |
| `{{bin}}://about` | identity em JSON |
| `{{bin}}://exit-codes` | exit codes em JSON |
| `{{bin}}://skill` | documentação completa em Markdown |
| `{{bin}}://skill/{topic}` | uma seção; o template lista os topics |

## Prompts

| Prompt | Arguments | Função |
| --- | --- | --- |
| `operate` | `task` | instrui o agente a ler `skill cli` e executar a task pelo CLI com `--json` |

## Listar sem iniciar

```bash
{{bin}} mcp --list
{{bin}} mcp --list --json
```

## Testar

```bash
npx @modelcontextprotocol/inspector {{bin}} mcp
```

O Inspector abre uma página local para chamar tools, ler resources e
inspecionar as mensagens JSON-RPC.

## Como adicionar uma tool

1. Copie `template/tool/example.ts` para `src/mcp/tools/<name>.ts`.
2. Declare `inputSchema` com Zod e descreva cada campo com `.describe()`. A
   description da tool diz quando usar e o que ela devolve.
3. Devolva `content` em texto e, quando a saída for estruturada,
   `structuredContent` com o mesmo objeto.
4. Acrescente a tool ao `catalog.tools` para que `mcp --list` a enxergue.
5. Registre a função em `registerAll` em `src/mcp/server.ts`.
6. Teste com o Inspector e com `bun test`.

Nomes de tools usam `snake_case`. Tools que gravam ou chamam APIs externas
precisam dizer isso na description e nunca devem ecoar segredos na resposta.

A tool `doctor` usa a mesma coleta do command CLI: confere runtime, terminal,
permissões da pasta, settings, origem da chave e leitura do cofre. Não grava
arquivos e não retorna valores de credenciais. Cada check traz `name`,
`status` (`ok`, `warn` ou `fail`) e `detail`.
