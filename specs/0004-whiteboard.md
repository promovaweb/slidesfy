# 0004 Lousa entre os slides

Status: done

## Goal

Inserir e remover lousas onde quiser entre os slides, com o desenho guardado no projeto.

## Behavior

Na linha do tempo, o botão `+` entre duas miniaturas insere uma lousa; o botão Nova lousa e a tecla `L` inserem depois do slide atual; a lixeira da miniatura remove a lousa, com confirmação. A lousa é preta por padrão, com um brilho discreto em movimento, e aceita `branco`, `quadro` e `escuro`.

## Design

- `web/server.ts`: rotas `POST /api/apresentacoes/:id/lousas` e `DELETE /api/apresentacoes/:id/lousas/:indice`.
- `web/app/Lousa.tsx` e `lousa.css`: o slide de lousa em qualquer tema.

## Surface

- Sem mudança na CLI: recurso do painel.

## Tasks

- [x] Inserção pela linha do tempo e pelo botão
- [x] Lousa preta com movimento discreto
- [x] Remoção pela miniatura

## Tests

- [x] API de inserção e remoção nos testes

## Notes

- 2026-12-01: entregue na 0.3.0; lousa preta na 0.4.0; remoção e gravação no JSON na 0.5.0.
