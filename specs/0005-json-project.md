# 0005 Projeto em slidesfy.json

Status: done

## Goal

Um arquivo único com o projeto inteiro, fácil de um agente escrever: configurações, marca, slides, falas, lousas e anotações. Compatibilidade com Markdown fica fora.

## Behavior

O projeto é a pasta com o `slidesfy.json`. As anotações e lousas desenhadas no painel ficam salvas no próprio slide, em `anotacoes`, e voltam ao abrir o projeto. `slidesfy schema` imprime o JSON Schema; a tool `slides_schema` devolve o mesmo. Uma pasta cujas subpastas são projetos abre como biblioteca. JSON inválido falha no doctor.

## Design

- `slides/projeto.ts`: tipos, leitura e gravação do `slidesfy.json`.
- `slides/content.ts`: montagem da apresentação a partir do JSON.
- `slides/schema.ts`: schema gerado dos temas e dos layouts universais.
- `scripts/generate.ts`: skills de tema com `modelo.json` completo e vitrine em JSON.

## Surface

- Adiciona o command `schema` e a tool `slides_schema`.
- Altera o command `init`: grava o `slidesfy.json`.

## Tasks

- [x] Leitor e gravação do JSON
- [x] Anotações persistidas
- [x] Schema, modelos e skills
- [x] Remoção do formato Markdown
- [x] Founders convertido

## Tests

- [x] Projeto, schema, biblioteca e API nos testes

## Notes

- 2026-12-01: entregue na 0.5.0.
