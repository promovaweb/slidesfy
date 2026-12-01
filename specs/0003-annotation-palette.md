# 0003 Paleta de anotação

Status: done

## Goal

Anotar sobre o slide durante a aula, com a turma vendo cada marca na janela do público.

## Behavior

Abaixo do slide no ar, a paleta traz caneta, marca-texto, seta, círculo, retângulo, check, xis, laser, lupa, texto e borracha, com seis cores e três espessuras. As teclas 1 a 9 e 0 escolhem a ferramenta, `E` é a borracha, `Esc` solta o mouse e `Delete` limpa o slide. Laser e lupa seguem o mouse e não ficam salvos.

## Design

- `web/app/Desenho.tsx`: camada de anotação, marcas e lupa.
- `web/app/Paleta.tsx`: ferramentas, cores e espessuras.
- `web/server.ts`: mensagens de traço, apagar, limpar e ponteiro no WebSocket.

## Surface

- Sem mudança na CLI: recurso do painel.

## Tasks

- [x] Ferramentas e paleta
- [x] Sincronização com a janela do público
- [x] Ferramenta de texto (0.4.0)

## Tests

- [x] Teste no navegador com Playwright

## Notes

- 2026-12-01: entregue na 0.2.0; texto na 0.4.0.
