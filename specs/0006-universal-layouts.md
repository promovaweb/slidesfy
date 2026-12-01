# 0006 Layouts universais de vídeo, post e áudio

Status: done

## Goal

Embutir vídeo do YouTube ou do projeto em tela cheia, posts do X e áudios em qualquer tema.

## Behavior

`video` ocupa o slide inteiro, com arquivo ou link do YouTube. `tweet` mostra o post no centro, sobre fundo preto com movimento discreto. `audio` mostra título e apoio e toca o som na janela do público. Os embeds carregam só onde o slide está no ar; as miniaturas mostram a capa ou um cartão. Campos de mídia aceitam arquivo, URL ou objeto com `src`, `alt`, `legenda` e `credito`.

## Design

- `slides/universais.ts`: definição dos layouts e leitura dos links do YouTube e do X.
- `slides/midia.ts`: valores de mídia com metadados.
- `web/app/Universais.tsx` e `universais.css`: os três layouts.

## Surface

- Sem command novo: layouts e campos do `slidesfy.json`.

## Tasks

- [x] Vídeo em tela cheia
- [x] Post do X com movimento discreto
- [x] Áudio
- [x] Mídia com metadados

## Tests

- [x] Leitura dos links e da mídia nos testes; teste no navegador

## Notes

- 2026-12-01: entregue na 0.5.0.
