# Tema Chalkboard

Os mesmos layouts do tema default, desenhados como um quadro de giz. Proporções 16:9 (1920 × 1080) e 6:5 (1296 × 1080). Padrão 16:9.

![Capa do tema Chalkboard](preview/01-capa.png)

Quadro verde com moldura de madeira, títulos em Caveat Brush e texto em Patrick Hand. Cartões, linhas e formas em traço de giz, com giz amarelo, rosa e azul nos destaques.

## Quando usar

- Aula com clima de sala de aula ou oficina.
- Conteúdo didático para iniciantes.
- Revisão, exercício em grupo e aula especial.

## Como usar

No `slidesfy.json` do projeto, `"tema": "chalkboard"`. Em um slide só, `"tema": "chalkboard"` no objeto do slide. O projeto de exemplo deste tema está em [slidesfy.json](slidesfy.json), com um slide de cada layout, e a skill `slidesfy-theme-chalkboard` traz o modelo completo para um agente escrever os slides.

Use o seletor do painel ou a chave `proporcao` para trocar de formato. As prévias do formato padrão ficam em `preview/`. Depois de rodar `bun run themes:previews`, as do outro formato ficam em um subdiretório `16x9/` ou `6x5/`.

## Como customizar este tema

No `slidesfy.json`, use `estilo.cores` e `estilo.fontes` para a apresentação inteira. Use `estilo.temas` para trocar valores em um tema específico.

Em `capa` e `convite`, troque `fundo-inverso`, `titulo-inverso` e `grafismo-primario`. Em `citacao` e `parte`, use `fundo-profundo`. O `fundo` aparece nas páginas claras, como `ideia`, ou nas páginas corridas de um tema escuro. `aviso`, `info` e `destaque-secundario` são os realces de giz. `grafismo-contorno` e `grafismo-contorno-interno` mudam a moldura.

| Cor | Padrão do tema | Onde aparece |
| --- | --- | --- |
| `fundo` | `#22342D` | Fundo principal do slide. |
| `fundo-inverso` | `#1A2923` | Fundo das variações de alto contraste, como capas escuras. |
| `fundo-profundo` | `#1A2923` | Fundo mais escuro, como em citações e aberturas de parte. |
| `fundo-alternativo` | `#22342D` | Fundo secundário, como no slide de perguntas. |
| `superficie` | `rgba(255,255,255,.03)` | Cartões, blocos e superfícies elevadas. |
| `superficie-forte` | `rgba(255,216,102,.07)` | Superfície de alto contraste, como blocos em destaque. |
| `titulo` | `#F4F1E4` | Títulos e manchetes. |
| `texto` | `#F4F1E4` | Texto principal e itens de lista. |
| `texto-suave` | `#DDE3D6` | Texto complementar, apoios e legendas. |
| `titulo-inverso` | `#F4F1E4` | Títulos sobre fundo de alto contraste. |
| `texto-inverso` | `#F4F1E4` | Texto sobre fundo de alto contraste. |
| `texto-inverso-suave` | `#B7D3D9` | Apoios e legendas em fundo de alto contraste. |
| `acento` | `#FFD866` | Etiquetas, marcadores e outros destaques de leitura. |
| `acento-forte` | `#9BD8F0` | Realce principal em links, números, formas e indicadores. |
| `acento-contraste` | `#9BD8F0` | Realce ajustado ao contraste do fundo. |
| `acento-suave` | `#FFD866` | Texto e detalhes com realce mais suave. |
| `sobre-acento` | `#00161E` | Texto e ícones sobre uma faixa, selo ou botão colorido. |
| `borda` | `rgba(244,241,228,.55)` | Contorno de cartões e quadros. |
| `linha` | `#B9EEE8` | Divisórias, fios e grades. |
| `sombra` | `rgba(0,0,0,.35)` | Sombra de cartões e elementos elevados. |
| `brilho` | `rgba(255,255,255,.07)` | Brilho suave de fundos e grafismos. |
| `brilho-secundario` | `rgba(255,255,255,.05)` | Anéis e segunda camada de brilho. |
| `brilho-terciario` | `rgba(255,255,255,.018)` | Textura sutil sobre o fundo. |
| `sombra-texto` | `rgba(244,241,228,.35)` | Sombra ou halo ao redor de letras. |
| `grafismo-primario` | `transparent` | Forma decorativa principal. |
| `grafismo-secundario` | `transparent` | Forma decorativa secundária. |
| `grafismo-contorno` | `#7A5433` | Contorno externo de uma moldura decorativa. |
| `grafismo-contorno-interno` | `#4E3420` | Contorno interno da moldura decorativa. |
| `trilha-texto` | `#A9B8AE` | Etapas inativas da trilha. |
| `trilha-inversa` | `#A9B8AE` | Etapas inativas da trilha sobre fundo escuro. |
| `link-fundo` | `transparent` | Fundo de links apresentados como botão. |
| `link-texto` | `#FFD866` | Texto de links apresentados como botão. |
| `sucesso` | `#9BD8F0` | Confirmações e canal estável. |
| `aviso` | `#FFD866` | Alertas, pontos de atenção e canal beta. |
| `perigo` | `#FF5A47` | Quebras de compatibilidade e ações destrutivas. |
| `info` | `#9BD8F0` | Informações, melhorias e suporte prolongado. |
| `neutro` | `#9AA7B0` | Estados neutros, canal nightly e remoções. |
| `destaque` | `#FFA9B8` | Destaques alternativos, pré-release e segurança. |
| `destaque-secundario` | `#FFA9B8` | Destaques secundários, desempenho e canal alpha. |
| `codigo-fundo` | `#1A2923` | Fundo de código, comandos e terminal. |
| `codigo-texto` | `#F4F1E4` | Texto dos blocos de código e comandos. |
| `codigo-borda` | `#14505F` | Bordas de código e mídia técnica. |
| `codigo-comentario` | `#7FA3AE` | Comentários, rótulos e detalhes técnicos de menor ênfase. |
| `codigo-saida` | `#9FC2CB` | Saída do terminal. |
| `imagem-sombra` | `rgba(0,22,30,.85)` | Sombra sob texto sobreposto a imagens. |
| `imagem-sombra-final` | `rgba(0,22,30,0)` | Extremidade translúcida da sombra da imagem. |
| `midia-fundo` | `#000` | Fundo do vídeo e do palco de mídia. |
| `midia-fundo-alternativo` | `#0a0d10` | Fundo alternativo da mídia e da lousa preta. |
| `midia-titulo` | `#f2f8f9` | Título no áudio, no post e na lousa escura. |
| `midia-texto` | `#f2f8f9` | Texto principal nos layouts universais. |
| `midia-texto-suave` | `#8fb0bc` | Contadores, créditos e informações secundárias da mídia. |
| `midia-sem-conteudo` | `#5a7783` | Mensagem de mídia ausente e detalhes da lousa clara. |
| `midia-legenda-fundo` | `rgb(0 0 0 / 0.55)` | Fundo da legenda do vídeo. |
| `midia-borda` | `#1f2a30` | Borda do cartão que representa um post. |
| `midia-superficie` | `#0f1418` | Fundo do cartão que representa um post. |
| `midia-apoio` | `#b7d3d9` | Linha de apoio do slide de áudio. |
| `midia-realce` | `#01e3c4` | Barras do áudio e luz principal do palco de mídia. |
| `midia-luz` | `rgb(120 140 255 / 0.05)` | Luz secundária sobre o fundo de mídia. |
| `quadro-claro` | `#fff` | Fundo da lousa branca. |
| `quadro-colorido` | `#22342d` | Fundo da lousa verde. |
| `quadro-escuro` | `#00161e` | Fundo da lousa na opção escura. |
| `quadro-titulo-claro` | `#003e51` | Título na lousa branca. |
| `transparente` | `transparent` | Extremidades de degradês e elementos sem preenchimento. |
| `contorno` | `currentColor` | Bordas e ícones que acompanham a cor atual do texto. |
| `mascara-opaca` | `#000` | Trecho opaco da máscara usada em grafismos. |

| Fonte | Família padrão |
| --- | --- |
| `titulo` | `"Caveat Brush"` |
| `texto` | `"Patrick Hand"` |
| `mono` | `ui-monospace,Menlo,Consolas,monospace` |

Copie `estilo` para o seu projeto. Use os nomes da tabela como chaves e preserve as outras configurações do arquivo.

```json
{
  "estilo": {
    "temas": {
      "chalkboard": {
        "cores": {
          "fundo": "#231635",
          "titulo": "#F5EAFB",
          "texto": "#F5EAFB",
          "texto-suave": "#E4CEE9",
          "acento-forte": "#EEA8FF"
        },
        "fontes": {
          "titulo": "serif"
        }
      }
    }
  }
}
```

Use `estilo.fontes.arquivos` para carregar uma família de um arquivo ou URL. Rode `slidesfy doctor` e abra `/imprimir` para conferir contraste e quebras de linha.

## Layouts

### `capa`

![Layout capa do tema Chalkboard](preview/01-capa.png)

Abertura em fundo petróleo, com a etiqueta da apresentação acima do título. Use para: primeiro slide da apresentação.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |

### `parte`

![Layout parte do tema Chalkboard](preview/02-parte.png)

Abertura de parte em fundo profundo, com o número da parte e o total. Use para: começo de cada bloco. Use junto com o campo geral parte.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |

### `ideia`

![Layout ideia do tema Chalkboard](preview/03-ideia.png)

Linha turquesa, título grande e uma frase de apoio. Use para: uma afirmação que pede atenção.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |

### `citacao`

![Layout citacao do tema Chalkboard](preview/04-citacao.png)

Aspas grandes e a passagem em branco sobre fundo profundo. Use para: passagem de livro ou fala de terceiro, com fonte real.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `citacao` | texto | sim |
| `fonte` | texto | sim |

### `numero`

![Layout numero do tema Chalkboard](preview/05-numero.png)

Número em Display turquesa com a legenda ao lado. Use para: um dado que resume o argumento.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `numero` | texto | sim |
| `legenda` | texto | sim |

### `historia`

![Layout historia do tema Chalkboard](preview/06-historia.png)

Título à esquerda e um cartão com a cena e a lição. Use para: um caso real.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `cena` | texto | sim |
| `licao` | texto | sim |

### `comparacao`

![Layout comparacao do tema Chalkboard](preview/07-comparacao.png)

Título e dois cartões lado a lado. Use para: diferença entre duas coisas.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `esquerda` | lista de textos | sim |
| `direita` | lista de textos | sim |

### `pratica`

![Layout pratica do tema Chalkboard](preview/08-pratica.png)

Etiqueta em destaque, título e itens numerados. Use para: passos, regras ou tarefas em ordem.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |

### `lista`

![Layout lista do tema Chalkboard](preview/09-lista.png)

Título e itens com marcador turquesa. Use para: lista sem ordem.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |

### `aplicativo`

![Layout aplicativo do tema Chalkboard](preview/10-aplicativo.png)

Lista com faixa turquesa na borda esquerda. Use para: primeira de um par de listas.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |

### `software-house`

![Layout software-house do tema Chalkboard](preview/11-software-house.png)

Lista com faixa petróleo na borda esquerda. Use para: segunda de um par de listas.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |

### `plano`

![Layout plano do tema Chalkboard](preview/12-plano.png)

Lista com marcador na cor de destaque. Use para: o que uma oferta inclui.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |

### `perguntas`

![Layout perguntas do tema Chalkboard](preview/13-perguntas.png)

Fundo branco e perguntas com números grandes. Use para: perguntas para a turma.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |

### `caminho`

![Layout caminho do tema Chalkboard](preview/14-caminho.png)

Grade de duas colunas com itens numerados, todos juntos. Use para: visão do percurso.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |
| `inicio` | número | não |

### `texto`

![Layout texto do tema Chalkboard](preview/15-texto.png)

Título e texto livre em Markdown. Use para: conteúdo que não cabe nos outros layouts.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |

### `imagem`

![Layout imagem do tema Chalkboard](preview/16-imagem.png)

Título à esquerda e imagem à direita, com legenda. Use para: foto, captura de tela ou diagrama.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `imagem` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | sim |
| `legenda` | texto | não |

### `proximo`

![Layout proximo do tema Chalkboard](preview/17-proximo.png)

Fecho em fundo petróleo. Use para: gancho para o encontro seguinte.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |

### `convite`

![Layout convite do tema Chalkboard](preview/18-convite.png)

Fecho em fundo petróleo com o endereço em destaque. Use para: chamada para ação com endereço.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |
| `link` | texto | não |

## Cuidados

- A letra manuscrita pede frases curtas.
- Não use em apresentação institucional ou comercial.
- Endereços e números longos perdem leitura em letra manuscrita.
- As fontes manuscritas não fazem parte da marca.
