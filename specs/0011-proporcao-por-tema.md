# 0011 Proporção escolhida no painel em todos os temas

Status: done

## Goal

Cada tema oferece 16:9 e 6:5 com o mesmo conjunto de layouts. A pessoa pode
escolher a proporção no topo do painel durante a gravação.

## Behavior

- Cada tema declara as duas proporções em `proporcoes`, com a padrão primeiro,
  e associa os tamanhos em `tamanhos` (1920 × 1080 em 16:9 e 1296 × 1080 em
  6:5). Classic e Poster começam em 6:5. Os demais começam em 16:9.
- O `slidesfy.json` ganha a chave de projeto `proporcao` (`"16:9"` ou `"6:5"`). Sem ela, vale a
  primeira proporção do tema. Um slide pode fixar a sua com `proporcao` (raro).
- O catálogo, o schema e as skills usam o tema `changelog` para os dois formatos.
  O `doctor` e o schema apontam proporções inválidas e temas desconhecidos.
  O CLI e o MCP rejeitam valores de `ratio` fora dos dois formatos.
- O painel mostra, na barra do topo, o seletor com os dois ícones quando o tema da
  apresentação desenha as duas proporções. Trocar a proporção redesenha o painel e a janela
  do público na hora, grava `proporcao` no `slidesfy.json` e mantém o slide e o passo atuais.
- Em 16:9, o slide reserva área para a câmera. Em 6:5, o slide usa a tela inteira.
- A paginação (spec 0010) usa os limites da proporção ativa: um campo pode ter
  `porPagina` diferente por proporção.
- `doctor`, `doctor --fit` e `export` usam a proporção do projeto. Com
  `--ratio <16:9|6:5>`, o formato solicitado vale durante a execução.
  Slides com proporção fixa conservam seu formato.

## Design

- `TemaDef` ganha `proporcoes` e `tamanhos`. `CampoDef.porPagina` aceita número ou
  `{ "16:9": n, "6:5": n }`.
- `Slide` ganha `proporcao`; `Ctx` expõe `ctx.proporcao`. `dimensoes(slide)` usa a proporção
  do slide. A raiz do Quadro recebe `data-proporcao`.
- O seletor é `src/web/app/SeletorProporcao.tsx` (desenho pronto). A troca usa o mesmo canal
  do servidor que grava anotações, e o WebSocket avisa as janelas.
- Os componentes de layout leem `ctx.proporcao`. Os estilos podem usar
  `data-proporcao` na raiz do Quadro.
- As prévias de cada tema são geradas nas duas proporções. As da proporção
  padrão mantêm os caminhos existentes e as do outro formato ficam em um
  subdiretório `preview/16x9/` ou `preview/6x5/`.

## Surface

- Chave `proporcao` no projeto e no slide, no schema e na referência.
- `proporcoes` e `tamanhos` nas definições; skills geradas listam as proporções.
- Option `--ratio` em `doctor` e `export`; campo `ratio` nas tools MCP correspondentes.
- Seletor de proporção no painel.

## Tasks

- [x] Proporções e tamanhos nos dez temas, com `porPagina` por proporção.
- [x] `proporcao` no projeto e no slide.
- [x] Seletor no painel, gravação e sincronização com a janela do público.
- [x] `--ratio` no CLI, `ratio` no MCP e referência atualizada.
- [x] Geradores de skills e prévias preparados para os dois formatos.
- [x] Conferir o acabamento visual dos layouts nas duas proporções.

## Tests

- [x] Leitura da proporção de projeto, slide e padrão dos dez temas.
- [x] Rejeição da proporção e do identificador de tema retirados.
- [x] Troca pelo servidor grava o arquivo e avisa as janelas.
- [x] Paginação com limite por proporção.
- [x] Exportação temporária de PNG e PDF com `--ratio`.
- [x] Execução de `doctor --fit --ratio 16:9` no vídeo do n8n.

## Notes

- 2026-12-04. O seletor de proporção passou a abranger todos os temas.
- 2026-12-04. O lote de código conferiu o vídeo do n8n em 16:9 com 26
  páginas e zero estouros.
- 2026-12-04. 4:3 saiu do Slidesfy; projetos usam 16:9 ou 6:5.
