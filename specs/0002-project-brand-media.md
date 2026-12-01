# 0002 Projeto, marca e mídia

Status: done

## Goal

Começar um projeto com um comando e aplicar a marca de cada projeto, com imagens e vídeos. Logos da Promovaweb embutidos ficam fora.

## Behavior

`slidesfy init [dir] --theme <tema> --title <título>` cria o projeto com as pastas `assets/brand`, `assets/images` e `assets/videos` e não sobrescreve um projeto existente (exit 2). A marca do projeto define nome, logos e cores por papel, aplicadas sobre os temas. Todo campo de imagem aceita vídeo, que roda mudo e em repetição; `som` liga o som.

## Design

- `cli/commands/init.ts`: projeto novo a partir do tema.
- `slides/media.ts`: busca da mídia nas pastas do projeto, sem sair dele.
- `web/app/Quadro.tsx`: cores da marca em variáveis CSS sobre os tokens dos temas.

## Surface

- Adiciona o command `init`.

## Tasks

- [x] `init` e pastas de assets
- [x] Marca por projeto e conferência no doctor
- [x] Vídeo nos campos de imagem

## Tests

- [x] `init`, mídia e marca nos testes

## Notes

- 2026-12-01: entregue na 0.2.0, com os temas renomeados para inglês e a porta única.
