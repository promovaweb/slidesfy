# 0001 Servidor de apresentação, temas e painel

Status: done

## Goal

Apresentar aulas no navegador a partir de um projeto de slides, com temas prontos, painel do apresentador e área livre para a câmera. Edição visual fica fora.

## Behavior

`slidesfy serve [dir]` sobe o servidor na porta 4321 e mostra os endereços do painel (`/painel`) e da janela do público (`/`). As janelas ficam sincronizadas por WebSocket. O painel mostra o slide no ar, o tempo com a régua de ritmo, a fala, os dois próximos slides e a linha do tempo por parte. `slidesfy doctor` confere cada slide e sai com 10 quando algum falha. `slidesfy themes` lista os nove temas.

## Design

- `web/server.ts`: `startServer` com rotas da interface, da API e o WebSocket.
- `web/app/`: biblioteca, janela do público, painel e impressão em React.
- `slides/themes/<tema>/`: definição, componentes e estilos de cada tema.
- `slides/doctor.ts`: `diagnoseSlides`, usado pelo command, pela tool e pela TUI.

## Surface

- Adiciona os commands `serve`, `doctor` e `themes`, as screens `slides` e `themes` e as tools `slides_doctor`, `themes_list` e `theme_show`.

## Tasks

- [x] Servidor e interface `#termfy-cli`
- [x] Temas e vitrine com prints
- [x] Doctor, TUI e tools `#termfy-tui` `#termfy-mcp`

## Tests

- [x] Leitura do projeto, doctor e tools nos testes do repositório

## Notes

- 2026-12-01: entregue na 0.1.0.
