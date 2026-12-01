# Ebook do guia do usuário

![Logo do Slidesfy](../brand/logo/icon.png)

Esta pasta publica o conteúdo de `docs/user/` em PDF e EPUB, com o título **Slidesfy · Guia do Usuário**. Os arquivos Markdown de `docs/user/` são a única fonte editorial. Não edite os artefatos gerados.

## Edição vigente

A versão está em [`VERSION`](VERSION), segue SemVer e acompanha a versão do binário, da tag Git e da GitHub Release:

- **PATCH:** correção de texto, link, exemplo ou apresentação.
- **MINOR:** capítulo novo ou ampliação material.
- **MAJOR:** reorganização incompatível do percurso.

Baixe a edição `v0.1.0`:

- [PDF do guia do usuário](Slidesfy-Guia-do-Usuario-v0.1.0.pdf).
- [EPUB do guia do usuário](Slidesfy-Guia-do-Usuario-v0.1.0.epub).

Os arquivos `ebook-slidesfy.pdf` e `ebook-slidesfy.epub` são cópias da edição vigente, com nome fixo para links permanentes.

## Gerar e conferir

```bash
bun run ebook           # gera o PDF e o EPUB a partir de docs/user/
bun run ebook:verify    # confere se a edição corresponde às fontes
```

O gerador fica em `.ebook/` e usa Pandoc, WeasyPrint, ImageMagick e as ferramentas de inspeção de PDF e XML. A ordem dos capítulos está em `docs/user/reading-order.txt`, e `build.json` registra as fontes e os hashes de cada edição.
