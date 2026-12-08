# Tema Paper

Os mesmos layouts do tema default, como uma página de jornal lida com marca-texto na mão. Proporções 16:9 (1920 × 1080) e 6:5 (1296 × 1080). Padrão 16:9.

![Capa do tema Paper](preview/01-capa.png)

Papel cinza-esverdeado frio com textura de fibra muito leve, tinta azul-preta e destaque em azul ultramar. Marca-texto amarelo atrás dos realces. Fios finos no topo, no rodapé e entre as colunas, como uma página diagramada. Cartões sem fundo, só com fio em cima e embaixo, e nenhum canto arredondado. Capa, parte, citação e número em tinta com texto em papel. Young Serif nos títulos e Literata no texto.

## Quando usar

- Aula com leitura de texto, livro ou artigo.
- Análise, ensaio e argumento longo.
- Material que vira PDF para leitura.
- Conteúdo editorial, jornalismo e pesquisa.

## Como usar

No `slidesfy.json` do projeto, `"tema": "paper"`. Em um slide só, `"tema": "paper"` no objeto do slide. O projeto de exemplo deste tema está em [slidesfy.json](slidesfy.json), com um slide de cada layout, e a skill `slidesfy-theme-paper` traz o modelo completo para um agente escrever os slides.

Use o seletor do painel ou a chave `proporcao` para trocar de formato. As prévias do formato padrão ficam em `preview/`. Depois de rodar `bun run themes:previews`, as do outro formato ficam em um subdiretório `16x9/` ou `6x5/`.

## Como customizar este tema

No `slidesfy.json`, use `estilo.cores` e `estilo.fontes` para a apresentação inteira. Use `estilo.temas` para trocar valores em um tema específico.

Em `capa` e `convite`, troque `fundo-inverso`, `titulo-inverso` e `grafismo-primario`. Em `citacao` e `parte`, use `fundo-profundo`. O `fundo` aparece nas páginas claras, como `ideia`, ou nas páginas corridas de um tema escuro. `aviso` é o marca-texto da linha, da trilha e do link. `linha` muda os fios da página. `acento` colore etiquetas e marcadores.

| Cor | Padrão do tema | Onde aparece |
| --- | --- | --- |
| `fundo` | `#E9ECE4` | Fundo principal do slide. |
| `fundo-inverso` | `#16202A` | Fundo das variações de alto contraste, como capas escuras. |
| `fundo-profundo` | `#101820` | Fundo mais escuro, como em citações e aberturas de parte. |
| `fundo-alternativo` | `#F1F3EE` | Fundo secundário, como no slide de perguntas. |
| `superficie` | `transparent` | Cartões, blocos e superfícies elevadas. |
| `superficie-forte` | `#16202A` | Superfície de alto contraste, como blocos em destaque. |
| `titulo` | `#16202A` | Títulos e manchetes. |
| `texto` | `#16202A` | Texto principal e itens de lista. |
| `texto-suave` | `#3D4954` | Texto complementar, apoios e legendas. |
| `titulo-inverso` | `#E9ECE4` | Títulos sobre fundo de alto contraste. |
| `texto-inverso` | `#E9ECE4` | Texto sobre fundo de alto contraste. |
| `texto-inverso-suave` | `#B4BEC6` | Apoios e legendas em fundo de alto contraste. |
| `acento` | `#2438C4` | Etiquetas, marcadores e outros destaques de leitura. |
| `acento-forte` | `#2438C4` | Realce principal em links, números, formas e indicadores. |
| `acento-contraste` | `#2438C4` | Realce ajustado ao contraste do fundo. |
| `acento-suave` | `#F2E24A` | Texto e detalhes com realce mais suave. |
| `sobre-acento` | `#16202A` | Texto e ícones sobre uma faixa, selo ou botão colorido. |
| `borda` | `rgba(22,32,42,.35)` | Contorno de cartões e quadros. |
| `linha` | `rgba(22,32,42,.35)` | Divisórias, fios e grades. |
| `sombra` | `transparent` | Sombra de cartões e elementos elevados. |
| `brilho` | `transparent` | Brilho suave de fundos e grafismos. |
| `brilho-secundario` | `rgba(233,236,228,.45)` | Anéis e segunda camada de brilho. |
| `brilho-terciario` | `rgba(255,255,255,.018)` | Textura sutil sobre o fundo. |
| `sombra-texto` | `rgba(244,241,228,.35)` | Sombra ou halo ao redor de letras. |
| `grafismo-primario` | `#F2E24A` | Forma decorativa principal. |
| `grafismo-secundario` | `#E9ECE4` | Forma decorativa secundária. |
| `grafismo-contorno` | `#7A5433` | Contorno externo de uma moldura decorativa. |
| `grafismo-contorno-interno` | `#4E3420` | Contorno interno da moldura decorativa. |
| `trilha-texto` | `#56626C` | Etapas inativas da trilha. |
| `trilha-inversa` | `#9DA9B2` | Etapas inativas da trilha sobre fundo escuro. |
| `link-fundo` | `#F2E24A` | Fundo de links apresentados como botão. |
| `link-texto` | `#16202A` | Texto de links apresentados como botão. |
| `sucesso` | `#2438C4` | Confirmações e canal estável. |
| `aviso` | `#F2E24A` | Alertas, pontos de atenção e canal beta. |
| `perigo` | `#FF5A47` | Quebras de compatibilidade e ações destrutivas. |
| `info` | `#2438C4` | Informações, melhorias e suporte prolongado. |
| `neutro` | `#9AA7B0` | Estados neutros, canal nightly e remoções. |
| `destaque` | `#16202A` | Destaques alternativos, pré-release e segurança. |
| `destaque-secundario` | `#2438C4` | Destaques secundários, desempenho e canal alpha. |
| `codigo-fundo` | `#16202A` | Fundo de código, comandos e terminal. |
| `codigo-texto` | `#E9ECE4` | Texto dos blocos de código e comandos. |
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
| `titulo` | `"Young Serif"` |
| `texto` | `Literata` |
| `mono` | `"JetBrains Mono",ui-monospace,Menlo,Consolas,monospace` |

Copie `estilo` para o seu projeto. Use os nomes da tabela como chaves e preserve as outras configurações do arquivo.

```json
{
  "estilo": {
    "temas": {
      "paper": {
        "cores": {
          "fundo": "#F4EBFC",
          "titulo": "#32174D",
          "texto": "#32174D",
          "fundo-inverso": "#32174D",
          "titulo-inverso": "#F4EBFC"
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

![Layout capa do tema Paper](preview/01-capa.png)

Abertura em fundo petróleo, com a etiqueta da apresentação acima do título. Use para: primeiro slide da apresentação.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |

### `parte`

![Layout parte do tema Paper](preview/02-parte.png)

Abertura de parte em fundo profundo, com o número da parte e o total. Use para: começo de cada bloco. Use junto com o campo geral parte.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |

### `ideia`

![Layout ideia do tema Paper](preview/03-ideia.png)

Linha turquesa, título grande e uma frase de apoio. Use para: uma afirmação que pede atenção.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |

### `citacao`

![Layout citacao do tema Paper](preview/04-citacao.png)

Aspas grandes e a passagem em branco sobre fundo profundo. Use para: passagem de livro ou fala de terceiro, com fonte real.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `citacao` | texto | sim |
| `fonte` | texto | sim |

### `numero`

![Layout numero do tema Paper](preview/05-numero.png)

Número em Display turquesa com a legenda ao lado. Use para: um dado que resume o argumento.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `numero` | texto | sim |
| `legenda` | texto | sim |

### `historia`

![Layout historia do tema Paper](preview/06-historia.png)

Título à esquerda e um cartão com a cena e a lição. Use para: um caso real.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `cena` | texto | sim |
| `licao` | texto | sim |

### `comparacao`

![Layout comparacao do tema Paper](preview/07-comparacao.png)

Título e dois cartões lado a lado. Use para: diferença entre duas coisas.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `esquerda` | lista de textos | sim |
| `direita` | lista de textos | sim |

### `pratica`

![Layout pratica do tema Paper](preview/08-pratica.png)

Etiqueta em destaque, título e itens numerados. Use para: passos, regras ou tarefas em ordem.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |

### `lista`

![Layout lista do tema Paper](preview/09-lista.png)

Título e itens com marcador turquesa. Use para: lista sem ordem.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |

### `aplicativo`

![Layout aplicativo do tema Paper](preview/10-aplicativo.png)

Lista com faixa turquesa na borda esquerda. Use para: primeira de um par de listas.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |

### `software-house`

![Layout software-house do tema Paper](preview/11-software-house.png)

Lista com faixa petróleo na borda esquerda. Use para: segunda de um par de listas.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |

### `plano`

![Layout plano do tema Paper](preview/12-plano.png)

Lista com marcador na cor de destaque. Use para: o que uma oferta inclui.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |

### `perguntas`

![Layout perguntas do tema Paper](preview/13-perguntas.png)

Fundo branco e perguntas com números grandes. Use para: perguntas para a turma.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |

### `caminho`

![Layout caminho do tema Paper](preview/14-caminho.png)

Grade de duas colunas com itens numerados, todos juntos. Use para: visão do percurso.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |
| `inicio` | número | não |

### `texto`

![Layout texto do tema Paper](preview/15-texto.png)

Título e texto livre em Markdown. Use para: conteúdo que não cabe nos outros layouts.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |

### `imagem`

![Layout imagem do tema Paper](preview/16-imagem.png)

Título à esquerda e imagem à direita, com legenda. Use para: foto, captura de tela ou diagrama.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `imagem` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | sim |
| `legenda` | texto | não |

### `proximo`

![Layout proximo do tema Paper](preview/17-proximo.png)

Fecho em fundo petróleo. Use para: gancho para o encontro seguinte.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |

### `convite`

![Layout convite do tema Paper](preview/18-convite.png)

Fecho em fundo petróleo com o endereço em destaque. Use para: chamada para ação com endereço.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |
| `link` | texto | não |

## Cuidados

- A serifa pede corpo de texto generoso: evite listas longas em 6:5.
- Use o marca-texto em um realce por slide, senão ele perde a função.
- Não troque o papel por creme com acento terracota: o tema é frio de propósito.
