# 0015 Família de temas padrão e tema na criação do projeto

Status: done

## Goal

Ofereça sete temas padrão com os mesmos layouts, para que um mesmo template
sirva em qualquer um deles. Cada tema padrão tem cores, formas, fundo e
tipografia próprios. Na criação do projeto, a pessoa escolhe o template e o
tema.

## Behavior

- A família padrão reúne os temas que usam os layouts do `default`:
  `default`, `dark`, `chalkboard` e os quatro novos, `gradient`, `blocks`,
  `paper` e `neon`.
- Um projeto escrito para um tema da família abre em qualquer outro tema da
  família só com a troca do campo `tema`. Os campos de cada slide não mudam.
- Os temas `editorial`, `technical`, `pitch`, `minimal`, `classic`, `poster`
  e `changelog` ficam fora da família e seguem com os layouts próprios.
- `slidesfy init <projeto> --template <nome> --theme <tema>` cria o projeto
  do template no tema pedido. Vale quando o tema do template e o tema pedido
  estão na família. Fora dela, o command recusa com o exit code de uso e diz
  quais temas o template aceita.
- `slidesfy init <projeto> --theme <tema>` sem `--template` continua criando
  o projeto do template nativo do tema.
- `slidesfy templates` mostra, em cada template, os temas que ele aceita: a
  família inteira ou só o tema próprio. O `--json` traz o campo `themes`.
- `slidesfy themes` marca os temas da família. O `--json` traz o campo
  `family`, com `default` nos sete temas e vazio nos demais.
- Na tela de criar projeto do catálogo, um seletor de tema aparece quando o
  template aceita mais de um tema. Cada opção mostra o nome e as cores de
  fundo, título e destaque do tema.
- O painel do apresentador ganha o seletor de tema, ao lado do seletor de
  proporção. Ele abre uma grade com uma miniatura por tema, desenhada com o
  slide que está no ar, e o nome do tema embaixo. Escolher um tema grava
  `tema` no `slidesfy.json` e atualiza a janela do público na hora.
- O seletor mostra os temas que o projeto aceita: a família do tema atual.
  Slide com `tema` próprio não muda.
- A tool `templates_list` devolve `themes` e a tool de criação aceita
  `theme`, quando existir.
- Cada tema novo tem a skill `slidesfy-theme-<tema>`, o `modelo.json`, o
  template nativo, a vitrine em `themes/<tema>/` e os prints nas duas
  proporções.

### Os quatro temas novos

Todos respeitam os papéis de cor e de fonte do projeto (`estilo`), as duas
proporções e a reserva do canto da câmera em 16:9. Os rótulos saem em caixa
normal, sem espaçamento entre letras.

- **`gradient`**: fundo com malha de cor em degradê suave, do coral ao
  âmbar e ao verde-água, sobre um branco quente. Cartões translúcidos com
  desfoque do fundo e cantos de 44 px. Slides de capa, parte, citação e
  número com a malha em tom profundo. Títulos em Bricolage Grotesque, texto
  em Inter. Nada de roxo para azul.
- **`blocks`**: formas geométricas chapadas e grandes (quarto de círculo,
  quadrado, triângulo), sem degradê, sem sombra e sem canto arredondado.
  Papel claro, tinta quase preta e três cores cheias: cobalto, tomate e
  amarelo. Títulos em Archivo Black, texto em Inter. Cartões com borda
  grossa de tinta.
- **`paper`**: papel de jornal em cinza-esverdeado claro, tinta azul-preta,
  destaque em azul ultramar e marca-texto amarelo nos realces. Fios finos
  separam as áreas, como colunas de página. Textura de fibra muito leve.
  Títulos em Young Serif, texto em Literata.
- **`neon`**: fundo quase preto com grade fina, linhas e contornos acesos
  em três luzes (rosa, lima e ciano), com brilho ao redor. Cartões só com
  contorno. Títulos em Chakra Petch, texto em Inter, rótulos e números em
  JetBrains Mono.

## Design

- Um tema da família é um `TemaDef` criado por espalhamento do
  `defaultTheme`, com um bloco de tokens `[data-theme-slide="<id>"]` e as
  regras `.tema-<id>` em `src/slides/themes/default/tema.css`, como o `dark`
  e o `chalkboard`.
- `TemaDef` ganha o campo opcional `familia`. O módulo de temas exporta
  `themeFamily(id)`, que devolve os ids da família do tema, ou só o próprio
  id.
- Toda cor e toda fonte de um tema novo passa por token no bloco do tema.
  Nenhuma cor literal nas regras `.tema-<id>`.
- As fontes novas entram em `src/slides/themes/default/fontes/`, com a
  licença OFL de cada uma ao lado, e são declaradas por `@font-face`.
- Movimento: só `transform` e `opacity`, com versão parada em
  `prefers-reduced-motion`. O export e os prints usam a versão parada.
- `createProjectFromTemplate` recebe o tema opcional, confere a família e
  troca o campo `tema` do projeto criado.
- Registro: `definicoes.ts`, `palette.ts`, `temas.ts`, `templates.ts`,
  `scripts/generate.ts` e a lista de temas escuros do gerador.

## Tasks

- [x] Campo `familia`, `themeFamily` e os quatro `TemaDef`. `#termfy-cli`
- [x] Tokens, formas, fundo e tipografia de `gradient`. `#termfy-tui`
- [x] Tokens, formas, fundo e tipografia de `blocks`. `#termfy-tui`
- [x] Tokens, formas, fundo e tipografia de `paper`. `#termfy-tui`
- [x] Tokens, formas, fundo e tipografia de `neon`. `#termfy-tui`
- [x] Fontes novas com licença. `#termfy-tui`
- [x] `init --theme` com template e recusa fora da família. `#termfy-cli`
- [x] `templates` com `themes` e `themes` com `family`. `#termfy-cli`
- [x] Tools MCP com `themes` e `theme`. `#termfy-mcp`
- [x] Seletor de tema na tela de criar projeto. `#termfy-tui`
- [x] Seletor de tema com miniaturas no painel do apresentador. `#termfy-tui`
- [x] Skills, modelos, vitrine e prints dos quatro temas. `#termfy-docs`
- [x] Guia, referência do CLI, OpenCLI, README e ebook. `#termfy-docs`

## Tests

- [x] Os sete temas da família têm os mesmos layouts e os mesmos campos.
- [x] O modelo do `default` passa no `doctor --fit` em cada tema da família,
      em 16:9 e em 6:5.
- [x] `init --template` de um template `default` com `--theme neon` cria o
      projeto com `tema: neon`.
- [x] `init --template changelog --theme neon` recusa e cita o tema aceito.
- [x] A rota de criação do catálogo aceita `theme` e recusa fora da família.
- [x] Contraste de título e de texto contra o fundo de pelo menos 4,5:1 nos
      quatro temas novos, em slide claro e em slide escuro.
- [x] Navegador: o seletor do painel troca o tema, grava no arquivo e a
      janela do público muda sem recarregar.
- [x] Navegador: o seletor de tema aparece só quando há mais de um tema e é
      alcançado por `Tab`, com foco visível.

## Notes

- 2026-12-08. O Luiz pediu o seletor de tema na tela de apresentação, com
  miniatura de cada tema.
- 2026-12-08. Decidido com o Luiz: família do `default`, opção `--theme` no
  `init` e as quatro direções visuais. O desenho segue o Hallmark em rota
  própria, com as direções escolhidas por ele.
