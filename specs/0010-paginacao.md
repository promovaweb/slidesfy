# 0010 Paginação sem zoom e abertura de seção no changelog

Status: done

## Goal

Nenhum slide recebe zoom. Cada layout tem um limite de tamanho por página.
O conteúdo que passa do limite vira uma página de continuação, gerada na
hora, com um elemento visual que mostra que o assunto continua. O tema
`changelog` ganha um slide de abertura de seção.

## Behavior

### Limite por página

- Todo campo de lista de um layout declara quantos itens cabem numa página
  (`porPagina` na definição do campo). O limite vale para o texto de exemplo
  do tema e para um texto de tamanho comum.
- Cada slide usa o maior número de páginas exigido pelos seus campos
  paginados, com pelo menos uma página. Um campo com `n` itens e limite
  `L` exige `ceil(n / L)` páginas. Quando `repetirPrimeiro` reserva o primeiro
  item como cabeçalho, ele ocupa uma vaga em cada página. O cálculo usa os
  itens e as vagas restantes.
- Cada campo é dividido pelo total de páginas do slide. A ordem dos itens é
  preservada e as primeiras páginas recebem os itens que sobram da divisão.
  A quantidade por página difere em, no máximo, um item. Com limite de quatro
  itens, cinco ficam em páginas de três e dois. Cada página repete os
  demais campos, como título, tipo e rótulo.
- As páginas de continuação pertencem à mesma parte do slide de origem.
  Elas não abrem parte nova. A trilha e a linha do tempo do painel contam
  cada página como um slide.
- A `fala` fica na primeira página. Nas seguintes, o painel mostra
  "Continuação do slide N" no lugar da nota.
- Os passos (itens que entram um por vez) recomeçam em cada página.
- A numeração visível continua entre as páginas. O `itemOffsets` de cada
  campo soma os itens distribuídos nas páginas anteriores e exclui o
  cabeçalho repetido.

### Sem zoom

- O Quadro não aplica mais zoom nem nenhuma outra redução no conteúdo.
- Depois de desenhar, o Quadro mede se algum filho do `.corpo` passa da
  área. Quando passa, marca o slide como estourado (`data-estouro`). O
  painel e a impressão mostram um contorno tracejado de perigo e um selo
  "Não cabe" nesse slide. A janela do público não mostra o aviso.
- `slidesfy doctor --fit` abre cada página num navegador sem tela, no
  tamanho do tema, e falha com o exit code 10 quando alguma página estoura.
  A resposta lista o slide de origem, a página e o layout de cada estouro.
  Sem `--fit`, o doctor segue estático e informa quantas páginas cada slide
  gera.
- `slidesfy export` avisa os slides estourados na saída e no `--json`.

### Visual da continuação

- Toda página que continua na seguinte e toda página de continuação recebe
  um indicador compartilhado por todos os temas: uma pílula com a palavra
  "Continua" e uma seta, ou "Continuação", e os pontos das páginas
  (página atual cheia). Ele usa só os papéis de cor do tema e entra com
  movimento discreto, parado em `prefers-reduced-motion`.
- O indicador fica dentro da área segura, fora do canto da câmera.
- Cada tema pode restilizar o indicador pela classe compartilhada.
- No tema `changelog`: a faixa do topo mostra a página (1/2) ao lado da
  data. Em `mudancas`, a linha vertical termina em traço que se apaga e
  aponta para baixo quando a lista continua, e começa com o mesmo traço no
  topo da página de continuação. Os cartões de `atencao` e as quebras de
  `breaking` seguem a numeração.

### Abertura de seção no changelog

- Layout `secao` no tema `changelog`, para abrir cada parte da apresentação
  em ambas as proporções.
- Campos: `titulo` (obrigatório), `numero` (opcional; sem ele, vale a
  posição da parte), `apoio` (uma frase, opcional).
- Desenho: a faixa do topo da release, o número da parte em letras
  enormes, o título da seção e o apoio, e a trilha com todas as partes da
  apresentação, a atual em destaque. Movimento na entrada, parado em
  `prefers-reduced-motion`.
- Quando o slide `secao` não declara `parte`, o título dele abre a parte.

## Design

- `porPagina` entra no tipo do campo de lista em `src/slides/themes`.
  `montarDoProjeto` (`src/slides/content.ts`) expande os slides em páginas
  e grava em cada página `continuacao: { pagina, total, origem }`, com
  `origem` igual ao índice do slide no `slidesfy.json`.
- Anotações desenhadas numa página de continuação são gravadas no slide de
  origem, em `anotacoes`, com a chave `pagina` em cada traço (a partir de
  2). Traços sem `pagina` pertencem à primeira página. Arquivos antigos
  continuam válidos.
- O indicador de continuação é um componente compartilhado desenhado pelo
  Quadro, com estilo em `base.css` e ganchos por tema.
- A medição de estouro reaproveita a comparação de caixas que o zoom
  usava.

## Surface

- Campo `porPagina` nas definições de layout. O gerador de skills escreve
  o limite na tabela de campos de cada skill de tema.
- `slidesfy doctor --fit` e a tool MCP `slides_doctor` com `fit`.
- Layout `secao` no schema, na skill `slidesfy-theme-changelog` e nos modelos.
- Chave `pagina` nos traços de `anotacoes`.

## Tasks

- [x] Declarar `porPagina` em todos os campos de lista dos dez temas.
- [x] Expandir os slides em páginas ao montar a apresentação.
- [x] Gravar e ler anotações por página no slide de origem.
- [x] Remover o zoom do Quadro e marcar o estouro no painel e na impressão.
- [x] Desenhar o indicador de continuação e as variações do changelog.
- [x] Criar o layout `secao` no changelog para ambas as proporções.
- [x] Ajustar os temas para os exemplos caberem sem zoom.
- [x] `doctor --fit`, aviso no `export`, schema, skills, referência e CLISPEC.

## Tests

- [x] Paginação: limites, campos repetidos, parte, fala, passos e numeração.
- [x] Anotações gravadas em página de continuação voltam para a mesma página.
- [x] `doctor --fit` passa nos exemplos dos temas e falha num slide que estoura.
- [x] Prints dos temas antes e depois, com páginas de continuação.

## Notes

- 2026-12-04. Por orientação do Luiz, slide não recebe zoom: o que não cabe
  vira página de continuação. Os slides do vídeo do n8n v3 saíam com zoom
  entre 0,5 e 0,9, e o exemplo do changelog entre 0,7 e 0,95.
- 2026-12-04. O layout de abertura de seção do changelog foi pedido pelo
  Luiz no mesmo trabalho.
