# Contribuindo com o Slidesfy

Este guia acompanha o desenvolvimento, a revisão e a manutenção do Slidesfy. Para instalar e usar, leia o [README.md](README.md).

O Slidesfy é um binário Bun em TypeScript, criado com o [Termfy Starter Kit](https://github.com/promovaweb/termfy-starter-kit). O mesmo executável abre a TUI, roda como CLI, sobe o servidor MCP por stdio e serve as apresentações no navegador. A interface do navegador e os layouts dos temas são React, empacotados pelo próprio Bun e embutidos no binário.

## Antes de começar

Mudanças de comportamento começam por uma conversa. Use o [Discord](https://promovaweb.com/discord) para dúvidas de uso e de direção e abra uma [issue](https://github.com/promovaweb/slidesfy/issues) por mudança, com a versão (`slidesfy --version`), o sistema e o passo a passo para reproduzir. Correções pequenas de documentação podem ir direto para o pull request.

## Ambiente

Requisitos: Bun 1.4.4 ou superior e Git.

```bash
git clone https://github.com/promovaweb/slidesfy.git
cd slidesfy
bun install
bun run dev -- --help                    # CLI pelo TypeScript
bun run dev -- serve themes              # vitrine de temas em http://localhost:4321/
bun run dev -- serve themes --dev        # com recarga de código, só em localhost
bun run dev -- doctor themes             # diagnóstico dos exemplos
bun run dev                              # TUI
```

Para os prints da vitrine, instale o Chromium do Playwright uma vez: `bunx playwright install chromium`.

## Estrutura

```text
src/
  main.ts                 entrada do binário: TUI, CLI ou MCP
  app/                    identidade, erros e exit codes (do kit)
  cli/                    registry e commands; serve, doctor e themes são do Slidesfy
  config/                 settings e cofre (do kit)
  mcp/                    servidor MCP; tools/slides.ts é do Slidesfy
  skill/                  documentação embutida (--skill)
  tui/                    TUI; screens/slides.ts e screens/themes.ts são do Slidesfy
  slides/
    content.ts            leitura do projeto: slidesfy.json e bibliotecas de projetos
    projeto.ts            formato do slidesfy.json: tipos, leitura e gravação
    schema.ts             JSON Schema gerado dos temas e dos layouts universais
    universais.ts         layouts de todos os temas: lousa, video, tweet e audio
    doctor.ts             diagnóstico dos slides, usado pelo CLI, pela TUI e pelo MCP
    types.ts              tipos compartilhados entre servidor e navegador
    themes/               um pacote por tema: definicao.ts, Tema.tsx e tema.css
  web/
    server.ts             servidor HTTP e WebSocket das apresentações
    app/                  interface React: biblioteca, público, painel e impressão
brand/                    fontes e logos da Promovaweb, embutidos no binário
themes/                   vitrine: exemplo e prints de cada tema (gerados)
skills/                   skills para agentes; slidesfy-theme-* são geradas
docs/                     documentação embutida no binário
scripts/                  build, geração de skills e exemplos, prints e conferências
tests/                    testes do kit e do Slidesfy
```

O kit pede código em inglês. Os módulos que vieram do Slidesfy original (`src/slides/` e `src/web/`) ainda têm identificadores em português; código novo entra em inglês. A tradução desses módulos fica para uma versão própria.

## Temas

Cada tema é um pacote em `src/slides/themes/<tema>/`. A definição em `definicao.ts` é a fonte da verdade: dela saem a skill `skills/slidesfy-theme-<tema>/SKILL.md`, o modelo `skills/slidesfy-theme-<tema>/modelo.json`, o projeto `themes/<tema>/slidesfy.json`, o schema `schema/slidesfy.schema.json`, o README da vitrine e a validação do doctor. Depois de criar ou alterar um tema ou um layout:

```bash
bun run themes:generate     # skills, exemplos e READMEs da vitrine
bun run themes:previews     # prints reais em themes/<tema>/preview/
bun run dev -- doctor themes
```

O passo a passo de um tema novo está em `docs/themes.md` e nas skills `slidesfy-theme` e `slidesfy-layout`. A skill `slidesfy-apply-theme` cita os ids dos temas e os nomes das pastas de `assets/`: revise-a quando eles mudarem. Não edite à mão os arquivos gerados.

## Testes e validação

```bash
bun test                    # testes
bun run typecheck           # TypeScript
bun run validate            # typecheck, testes, skills, OpenCLI, docs e build
```

`docs:check` exige que todo command, screen, tool, key de configuração e exit code apareça em `docs/`. Quando o registry de commands mudar, rode `bun run opencli` e revise o diff de `docs/opencli.json`.

## Commits e pull requests

Um commit por etapa, com mensagem em português que diga o que muda no uso. O pull request descreve a mudança, o teste feito e, quando muda a tela, prints antes e depois.

## Publicação

Toda versão publicada sai com `version` no `package.json`, entrada no `CHANGELOG.md`, tag `vX.Y.Z` e GitHub Release. O fluxo está em `docs/release.md`: o workflow `release.yml` compila os binários das cinco plataformas a partir da tag. Tags não são movidas.

## Licença

Ao contribuir, você concorda que o código entra sob a [GNU Affero General Public License 3.0](LICENSE).
