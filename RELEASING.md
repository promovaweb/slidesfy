# Publicação de versões

A versão do Slidesfy sai em três partes: a tag no Git, a GitHub Release com
os binários e o pacote npm. A tag dispara o workflow `release.yml`, que compila
os binários. A publicação no npm é local, depois da release, a partir da pasta
`npm/`, com o usuário `contatopromovaweb` do npm, como manda a regra da
Promovaweb para todos os pacotes.

A versão vem do `package.json` e o histórico fica no `CHANGELOG.md`. O arquivo
`npm/package.json` carrega a mesma versão, conferida pelo workflow e pelos
testes. O `package.json` da raiz é privado: só a pasta `npm/` vai para o npm.
O guia do usuário é reconstruído a cada versão. A edição fica em `ebook/`.

## Passo a passo

Os exemplos usam `X.Y.Z` para a versão nova.

1. Confira que a `main` local está limpa e igual à remota:

   ```bash
   git status --short
   git fetch origin && git status -sb
   ```

2. Avance a versão em `package.json` e em `npm/package.json`. Os dois precisam
   ficar iguais. Depois confira:

   ```bash
   jq -r .version package.json npm/package.json
   ```

3. Escreva a seção `## [X.Y.Z] - AAAA-MM-DD` no topo do `CHANGELOG.md`, no
   formato Keep a Changelog. O workflow extrai as notas do título exato
   `## [X.Y.Z]`, então não mude o formato do cabeçalho.

4. Regenere o README do npm a partir do README da raiz:

   ```bash
   bun run npm:readme
   ```

5. Quando um tema, um layout ou a marca mudou, gere de novo as skills dos
   temas, a vitrine e os prints. Os prints usam o Playwright:

   ```bash
   bun run themes:generate
   bun run themes:previews
   bun run src/main.ts doctor themes
   ```

6. Atualize `ebook/VERSION` para `X.Y.Z` e gere o PDF e o EPUB da nova edição.
   Faça isso em toda versão, mesmo quando `docs/user/` não mudou, para que a
   edição acompanhe o binário:

   ```bash
   bun run ebook
   bun run ebook:verify
   ```

   A geração exige `pandoc`, `weasyprint`, `unzip`, `xmllint`, `magick`,
   `fc-match` e `pdftohtml` instalados na máquina.

7. Valide:

   ```bash
   bun run validate
   ```

   O `validate` roda `typecheck`, `bun test`, `skills:check`, `opencli:check`,
   `docs:check` e `build`. O teste `tests/npm-wrapper.test.ts` confere a versão
   do `npm/package.json` e se `npm/README.md` foi gerado a partir do README.

8. Faça o commit, crie a tag e envie os dois juntos. A tag é nova e não é
   movida depois:

   ```bash
   git add -A
   git commit -m "release: slidesfy vX.Y.Z"
   git tag -a vX.Y.Z -m "vX.Y.Z"
   git push --atomic origin HEAD:main vX.Y.Z
   ```

9. Acompanhe o workflow `release.yml`:

   ```bash
   gh run watch
   ```

   Ele confere que a tag, o `package.json` e o `npm/package.json` têm a mesma
   versão, roda `bun run validate` e `bun install` com os pacotes nativos de
   todos os alvos, compila `linux-x64`, `linux-arm64`, `darwin-x64`,
   `darwin-arm64` e `windows-x64`, gera o `SHA256SUMS` e publica a GitHub
   Release com as notas do changelog.

10. Confira a release antes de publicar no npm:

    ```bash
    gh release view vX.Y.Z -R promovaweb/slidesfy
    ```

    A release precisa ter os cinco binários e o `SHA256SUMS`. O invólucro npm
    baixa o binário daqui no primeiro uso. Uma release incompleta quebra a
    instalação pelo npm.

11. Publique o pacote npm a partir de `npm/`:

    ```bash
    npm whoami   # contatopromovaweb
    cd npm
    npm publish --access public
    ```

    O npm pode pedir confirmação no navegador. Quando isso acontecer, rode o
    comando num terminal interativo e conclua a confirmação.

12. O anúncio no canal `anuncios` do Discord sai sozinho: o hook `pre-push`
    do Hub vê a tag no push e espera a GitHub Release. Confira o log em
    `~/.local/state/promovaweb-discord-releases/`.

13. No Hub da Promovaweb, registre o novo commit do submódulo e publique a
    versão do Hub, com changelog, tag e release, conforme o `RELEASES.md` da
    raiz do Hub.

## Conferência

```bash
gh release view vX.Y.Z -R promovaweb/slidesfy
npm view @promovaweb/slidesfy version license
npx @promovaweb/slidesfy@X.Y.Z --version
```

O npm pode levar alguns minutos para mostrar a versão nova. A publicação só
está completa quando o npm mostra a mesma versão da tag e o comando pelo `npx`
imprime `X.Y.Z`.

Um binário baixado direto da release não passa pelo npm. Para trocar a versão,
baixe o arquivo novo e substitua o antigo.

Uma tag publicada não é movida nem reutilizada. Correções saem em versão nova.
Antes do `npm publish`, confira os anexos da release: o invólucro depende deles.

O build local e o detalhe do fluxo estão em [docs/release.md](docs/release.md).
