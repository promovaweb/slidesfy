# 0016 Protocolo de slides

Status: draft

## Goal

Padronize os slides num protocolo: uma lista fechada de tipos de slide, com
os campos de cada um, igual em todos os temas. O tema é o design que desenha
cada tipo do protocolo. O template é um `slidesfy.json` preenchido para um
uso, que abre em qualquer tema. Com isso, trocar o tema nunca pede mudança
no conteúdo.

## Behavior

- O protocolo tem 37 tipos de slide próprios e os 6 universais, para
  apresentar qualquer tipo de informação: texto, número, gráfico, tabela,
  processo, pessoas, oferta, código e versão. Todo tema desenha os 43.
- O campo `layout` de cada slide recebe um tipo do protocolo. Os campos de
  cada tipo são os mesmos em qualquer tema.
- Trocar `tema` no projeto, no slide ou no seletor do painel muda só o
  desenho. O seletor do painel mostra todos os temas.
- Todo template, da raiz ou nativo, abre em qualquer tema.
  `slidesfy init <projeto> --template <nome> --theme <tema>` aceita qualquer
  par.
- Um tema pode ter um jeito próprio de desenhar um tipo (o `codigo` no tema
  `technical`, a `release` no tema `changelog`), mas nunca um tipo ou um
  campo só dele.
- Projeto escrito antes do protocolo continua abrindo. Os nomes antigos de
  tipo e de campo são lidos por um mapa de compatibilidade, e o `doctor`
  avisa em cada slide qual é o nome novo.
- `slidesfy migrate <dir>` reescreve o `slidesfy.json` com os nomes do
  protocolo. Com `--dry-run`, só mostra o que mudaria.
- `slidesfy protocol` imprime o protocolo: tipos, campos, obrigatórios e um
  exemplo de cada. Com `--json`, sai para agentes. A tool MCP
  `slides_protocol` devolve o mesmo.
- As skills dos temas deixam de repetir a lista de tipos. A skill `slidesfy`
  ensina o protocolo, e a skill de cada tema ensina só a aparência, quando
  usar e os cuidados.

### Tipos do protocolo

Campos com `*` são obrigatórios.

| Grupo | Tipo | Campos | Nomes antigos que viram este tipo |
| --- | --- | --- | --- |
| Estrutura | `capa` | `titulo*`, `apoio`, `etiqueta` | `edicao`, `modulo` e `autor` da capa viram `etiqueta` |
| Estrutura | `parte` | `titulo*`, `apoio`, `numero` | `abertura`, `topico`, `secao` |
| Estrutura | `encerramento` | `titulo*`, `apoio`, `link`, `qr` | `convite`, `proximo`, `fim`, `chamada` |
| Estrutura | `espera` | `logo`, `texto` | |
| Afirmação | `ideia` | `titulo*`, `apoio` | `manchete`, `frase`, `palavra`, `pergunta` |
| Afirmação | `citacao` | `citacao*`, `fonte`, `cargo` | `destaque`, `prova` |
| Afirmação | `numero` | `numero*`, `legenda*` | |
| Conteúdo | `texto` | `titulo*`, corpo em Markdown | |
| Conteúdo | `lista` | `titulo*`, `itens*`, `estilo` | `perguntas`, `plano`, `problema`, `resumo`, `aplicativo`, `software-house` |
| Conteúdo | `passos` | `titulo*`, `itens*`, `inicio` | `pratica`, `caminho` |
| Conteúdo | `comparacao` | `titulo*`, `esquerda*`, `direita*` | `duas-colunas` |
| Conteúdo | `cartoes` | `titulo*`, `cartoes*` | `beneficios` |
| Conteúdo | `historia` | `titulo*`, `cena*`, `licao*` | |
| Conteúdo | `imagem` | `titulo`, `imagem*`, `legenda`, `modo` | `diagrama`, `solucao`, `imagem-cheia` |
| Conteúdo | `definicao` | `termo*`, `definicao*`, `exemplo` | |
| Conteúdo | `galeria` | `titulo`, `imagens*`, `legenda` | |
| Dados | `dados` | `titulo`, `dados*` (2 a 4 números com legenda) | `resumo` do changelog |
| Dados | `grafico` | `titulo*`, `tipo*`, `categorias*`, `series*`, `unidade`, `fonte` | |
| Dados | `tabela` | `titulo*`, `colunas*`, `linhas*`, `destaque`, `fonte` | |
| Dados | `progresso` | `titulo*`, `itens*` (nome, valor, meta) | |
| Processo | `fluxo` | `titulo*`, `etapas*` (titulo, texto) | |
| Processo | `ciclo` | `titulo*`, `etapas*` | |
| Processo | `funil` | `titulo*`, `etapas*` (nome, valor) | |
| Processo | `matriz` | `titulo*`, `eixo_x*`, `eixo_y*`, `quadrantes*` | |
| Processo | `linha-do-tempo` | `titulo`, `itens*` (data, titulo, texto, estado) | `versoes` vira `itens` |
| Pessoas | `perfil` | `nome*`, `cargo`, `foto`, `bio`, `links` | |
| Pessoas | `equipe` | `titulo*`, `pessoas*` (nome, cargo, foto) | |
| Pessoas | `logos` | `titulo`, `logos*` | |
| Oferta | `precos` | `titulo*`, `planos*` (nome, preco, itens, destaque) | |
| Oferta | `agenda` | `titulo*`, `itens*` (hora, titulo, texto) | |
| Oferta | `faq` | `titulo*`, `itens*` (pergunta, resposta) | |
| Oferta | `enquete` | `pergunta*`, `opcoes*`, `resultado` | |
| Técnico | `codigo` | `titulo*`, `linguagem`, `codigo*`, `notas` | |
| Técnico | `terminal` | `titulo*`, `linhas*`, `observacao` | `atualizar` |
| Técnico | `antes-depois` | `titulo*`, `antes*`, `depois*` | |
| Versão | `release` | `sistema*`, `versao*`, `data*`, `canal*`, `breaking`, `logo`, `resumo`, `linha` | |
| Versão | `mudancas` | `tipo*`, `titulo`, `itens*` | `breaking` e `atencao` viram `tipo` |
| Universal | `lousa`, `video`, `tweet`, `audio`, `pagina`, `captura` | sem mudança | |

- `lista.estilo` aceita `marcadores` (padrão), `perguntas`, `checagem` e
  `destaque`. Ele substitui os tipos que eram a mesma lista com outro rótulo.
- `imagem.modo` aceita `contida` (padrão) e `cheia`.
- `grafico.tipo` aceita `linha`, `area`, `barra` (horizontal), `coluna`
  (vertical), `coluna-empilhada`, `pizza` e `rosca`. `categorias` é a lista
  de rótulos do eixo e `series` é a lista de objetos com `nome` e `valores`.
  O gráfico de pizza e o de rosca usam uma série só. O slide mostra a
  legenda, os valores e a `fonte` do dado.
- Gráfico com mais pontos do que cabem com leitura gera aviso no `doctor`:
  12 categorias em linha e coluna, 8 em barra e 6 fatias em pizza.
- `tabela` pagina as linhas como as listas e repete o cabeçalho em cada
  página.
- O rótulo de um slide continua vindo do campo geral `rotulo` e de
  `rotulos` no projeto.

## Design

- Os gráficos são desenhados em SVG pelos componentes do protocolo, sem
  biblioteca de gráficos. As cores das séries vêm dos tokens
  `--cor-serie-1` a `--cor-serie-6` de cada tema, e cada série também se
  distingue por rótulo, não só por cor.
- Os componentes React dos 37 tipos ficam num lugar só,
  `src/slides/protocol/`, com a marcação e as classes de estrutura. Nenhum
  tema tem componente próprio de layout.
- Um tema é uma pasta com a definição (nome, aparência, quando usar,
  cuidados, proporção padrão), o bloco de tokens e a folha de estilo que
  desenha os 43 tipos. Um tema pode trazer um componente de decoração, que
  recebe o tipo e o contexto e não lê os campos do slide.
- `src/slides/protocol/definicao.ts` é a fonte do protocolo: tipos, campos,
  paginação de cada lista e exemplos. O schema, o `doctor`, as skills, o
  `modelo.json` e o command `protocol` saem dela.
- `src/slides/protocol/legacy.ts` guarda o mapa de nomes antigos, por tema
  de origem, usado na leitura, no `doctor` e no `migrate`.
- Os temas fora da família padrão são redesenhados como folhas de estilo
  sobre a marcação do protocolo, mantendo a identidade de cada um.
- A versão do arquivo sobe para `versao: 2`. O leitor aceita `1` e `2`.
- A entrega é a versão 1.0.0 do Slidesfy.

## Tasks

- [ ] Definição do protocolo e componentes compartilhados. `#termfy-cli`
- [ ] Gráficos em SVG, tabela e os tipos de dados. `#termfy-tui`
- [ ] Tipos de processo, pessoas e oferta. `#termfy-tui`
- [ ] Mapa de compatibilidade na leitura e aviso no `doctor`. `#termfy-cli`
- [ ] Command `migrate` e command `protocol`, com tools MCP. `#termfy-cli`
- [ ] Temas da família padrão sobre o protocolo. `#termfy-tui`
- [ ] `editorial`, `technical` e `pitch` sobre o protocolo. `#termfy-tui`
- [ ] `minimal`, `classic`, `poster` e `changelog` sobre o protocolo. `#termfy-tui`
- [ ] Templates nativos e exemplos reescritos no protocolo. `#termfy-docs`
- [ ] Skills, guia, referência, OpenCLI e ebook. `#termfy-docs`
- [ ] Migração dos projetos do Hub. `#termfy-docs`

## Tests

- [ ] O modelo do protocolo passa no `doctor --fit` em todos os temas, em
      16:9 e em 6:5.
- [ ] Cada projeto de `examples/` anterior ao protocolo abre sem falha pelo
      mapa de compatibilidade.
- [ ] `migrate` seguido de `doctor` não deixa aviso de nome antigo, e rodar
      `migrate` duas vezes não muda o arquivo na segunda.
- [ ] Nenhum tema declara tipo ou campo fora do protocolo.
- [ ] Cada tipo de gráfico é desenhado com uma, duas e seis séries, em
      todos os temas, sem texto cortado.
- [ ] Um template criado em cada tema resulta nos mesmos slides, só com o
      campo `tema` diferente.

## Notes

- 2026-12-08. O Luiz pediu a maior variedade possível de tipos, com
  gráficos de linha, barra e pizza.
- 2026-12-08. Decidido com o Luiz: tema desenha, template preenche, e todos
  os temas seguem o protocolo. A lista de tipos foi aceita por ele no mesmo dia.
- A spec 0015 entrega antes a família padrão e a opção `--theme`. Depois do
  protocolo, a família deixa de existir como conceito: todo tema aceita todo
  template.
