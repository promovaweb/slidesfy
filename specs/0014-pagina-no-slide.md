# 0014 Página e captura de tela dentro do slide

Status: done

## Goal

Mostre uma página da web ou um HTML do projeto dentro de um slide, em
qualquer tema, ocupando o slide inteiro e sem nenhum elemento do tema em
volta. Mostre também a captura de tela inteira de uma página, uma imagem
alta que rola dentro do slide. O uso principal é comentar notícias.

## Behavior

- O layout universal `pagina` recebe o campo `pagina`, com uma URL
  (`https://…`), um arquivo HTML do projeto (`demo/index.html`) ou um objeto
  com `src`, `zoom` e `legenda`.
- A página ocupa o slide inteiro. O tema não desenha título, rodapé, marca
  nem moldura. Em 16:9 o canto da câmera continua reservado: a página fica
  por baixo e a edição do vídeo cobre o canto.
- A página carrega só na janela onde o slide está no ar. No painel e nas
  miniaturas aparece um cartão com o endereço.
- Na janela do público a página é interativa: clique, rolagem e teclado
  funcionam dentro dela. As setas voltam a trocar de slide quando o foco sai
  da página, por `Esc`.
- Arquivo do projeto é procurado na pasta do projeto e em `assets/pages/`,
  e os caminhos relativos dentro do HTML funcionam.
- Site que proíbe ser embutido (`X-Frame-Options` ou `frame-ancestors`) não
  abre em outra página. O `doctor` consulta os cabeçalhos da URL e avisa
  antes da apresentação. No slide, o lugar da página mostra o endereço e um
  link para abrir em nova aba.
- O layout universal `captura` recebe o campo `captura`, com a imagem da
  página inteira (arquivo do projeto, URL ou objeto com `src`, `alt`,
  `legenda` e `credito`). A imagem ocupa a largura do slide e rola na
  vertical, sem elemento do tema em volta. O campo opcional `fonte` guarda
  o endereço da notícia e aparece no painel do apresentador.
- A rolagem da captura funciona com a roda do mouse, o arrasto e as teclas
  `↑`, `↓`, `PageUp`, `PageDown`, `Home` e `End`. As setas `←` e `→`
  continuam trocando de slide. A posição rolada no painel do apresentador
  é espelhada na janela do público.
- O layout `pagina` aceita o campo opcional `captura`. Quando o site
  proíbe ser embutido ou não responde, o slide mostra essa captura com
  rolagem no lugar do aviso.
- No `export`, a captura sai no PNG e no PDF pelo topo da imagem, no
  tamanho do slide.
- `zoom` reduz ou amplia a página dentro do slide (padrão `1`).
- No `export`, o PNG e o PDF trazem a captura da página no estado inicial.

## Design

`slides/universais.ts` ganha a definição do layout e a leitura do campo.
`web/app/Universais.tsx` desenha um `iframe` em tela cheia, com `sandbox`
que permite scripts e formulários e nega navegação do topo. O servidor
serve os arquivos de `assets/pages/` com o tipo certo. A conferência de
cabeçalhos do `doctor` tem limite de tempo e vira aviso, sem derrubar o
diagnóstico quando a máquina está sem rede. `ASSET_DIRS` ganha `pages`.

## Surface

- Sem command novo: layouts `pagina` e `captura`, com os campos
  `pagina`, `captura` e `fonte` no `slidesfy.json` e
  no JSON Schema.
- `doctor`: avisos `page-blocks-embedding` e `page-unreachable`.
- `init`: cria `assets/pages/`.

## Tasks

- [x] Layout `pagina`, campo e schema. `#termfy-cli`
- [x] `iframe` em tela cheia, cartão nas miniaturas e foco com `Esc`. `#termfy-web`
- [x] Layout `captura`: imagem alta com rolagem e espelho no público. `#termfy-web`
- [x] Campo `captura` como reserva do layout `pagina`. `#termfy-web`
- [x] Servir `assets/pages/` e criar a pasta no `init`. `#termfy-cli`
- [x] Avisos do `doctor` para URL que não embute ou não responde. `#termfy-cli`
- [x] Captura da página no `export`. `#termfy-cli`
- [x] Guia, skills dos temas e ebook. `#termfy-docs`

## Tests

- [x] Leitura do campo nas três formas. `#termfy-test`
- [x] Página local com CSS e imagem relativos no navegador. `#termfy-test`
- [x] `doctor` com servidor local que envia `X-Frame-Options: DENY`. `#termfy-test`
- [x] Captura alta: rolagem por teclado e espelho do painel no público. `#termfy-test`
- [x] Página que não embute com `captura` mostra a imagem. `#termfy-test`
- [x] Troca de slide com o foco dentro e fora da página. `#termfy-test`

## Notes

- 2026-12-08. Pedido do Luiz: passar uma página como tipo de mídia do
  slide, carregando só a página em si.
- 2026-12-08. O Luiz informou que o uso principal é notícia e pediu a
  captura de tela inteira: imagem grande e alta, com rolagem no slide.
- 2026-12-08. Reforço do Luiz: `pagina` e `captura` ocupam 100% do slide, de
  borda a borda, nas duas proporções, sem margem, moldura, título, rodapé,
  marca nem recorte para o canto da câmera; a imagem da captura usa 100% da
  largura. O teste `tests/pagina.browser.test.ts` confere a caixa do `iframe`
  e da imagem contra a do slide em 16:9 e 6:5.
- 2026-12-08. Entregue na 0.11.0. Num site externo o navegador não
  repassa o `Esc`: as setas do painel do apresentador trocam o slide.
