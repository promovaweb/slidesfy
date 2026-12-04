# Tema Classic

Tema claro em 6:5, no formato tradicional de título e conteúdo. Proporções 6:5 (1296 × 1080) e 16:9 (1920 × 1080). Padrão 6:5.

![Capa do tema Classic](preview/01-capa.png)

fundo claro, faixa de título no alto com fio turquesa, texto em Inter e títulos em Manrope. Rodapé com o logo do projeto.

## Quando usar

- Apresentação em tela compacta.
- Sala de aula e treinamento presencial.
- Material que vai ser impresso em folha.

## Como usar

No `slidesfy.json` do projeto, `"tema": "classic"`. Em um slide só, `"tema": "classic"` no objeto do slide. O projeto de exemplo deste tema está em [slidesfy.json](slidesfy.json), com um slide de cada layout, e a skill `slidesfy-theme-classic` traz o modelo completo para um agente escrever os slides.

Use o seletor do painel ou a chave `proporcao` para trocar de formato. As prévias do formato padrão ficam em `preview/`. Depois de rodar `bun run themes:previews`, as do outro formato ficam em um subdiretório `16x9/` ou `6x5/`.

## Como customizar este tema

No `slidesfy.json`, use `estilo.cores` e `estilo.fontes` para a apresentação inteira. Use `estilo.temas` para trocar valores em um tema específico.

Na capa, `fundo-inverso` colore a página e `acento-forte` colore a faixa lateral. Em `imagem`, `superficie` e `borda` definem a área da figura.

| Cor | Padrão do tema | Onde aparece |
| --- | --- | --- |
| `fundo` | `#F2F8F9` | Fundo principal do slide. |
| `fundo-inverso` | `#003E51` | Fundo das variações de alto contraste, como capas escuras. |
| `fundo-profundo` | `#00161E` | Fundo mais escuro, como em citações e aberturas de parte. |
| `fundo-alternativo` | `#FFFFFF` | Fundo secundário, como no slide de perguntas. |
| `superficie` | `#FCFEFE` | Cartões, blocos e superfícies elevadas. |
| `superficie-forte` | `#00161E` | Superfície de alto contraste, como blocos em destaque. |
| `titulo` | `#003E51` | Títulos e manchetes. |
| `texto` | `#003E51` | Texto principal e itens de lista. |
| `texto-suave` | `#3D5A66` | Texto complementar, apoios e legendas. |
| `titulo-inverso` | `#F2F8F9` | Títulos sobre fundo de alto contraste. |
| `texto-inverso` | `#F2F8F9` | Texto sobre fundo de alto contraste. |
| `texto-inverso-suave` | `#B7D3D9` | Apoios e legendas em fundo de alto contraste. |
| `acento` | `#15626A` | Etiquetas, marcadores e outros destaques de leitura. |
| `acento-forte` | `#01E3C4` | Realce principal em links, números, formas e indicadores. |
| `acento-contraste` | `#15626A` | Realce ajustado ao contraste do fundo. |
| `acento-suave` | `#B9EEE8` | Texto e detalhes com realce mais suave. |
| `sobre-acento` | `#00161E` | Texto e ícones sobre uma faixa, selo ou botão colorido. |
| `borda` | `#B9EEE8` | Contorno de cartões e quadros. |
| `linha` | `#B9EEE8` | Divisórias, fios e grades. |
| `sombra` | `rgb(0 0 0 / .45)` | Sombra de cartões e elementos elevados. |
| `brilho` | `rgb(120 140 255 / .08)` | Brilho suave de fundos e grafismos. |
| `brilho-secundario` | `rgba(1,227,196,.45)` | Anéis e segunda camada de brilho. |
| `brilho-terciario` | `rgba(255,255,255,.018)` | Textura sutil sobre o fundo. |
| `sombra-texto` | `rgba(244,241,228,.35)` | Sombra ou halo ao redor de letras. |
| `grafismo-primario` | `#01E3C4` | Forma decorativa principal. |
| `grafismo-secundario` | `#003E51` | Forma decorativa secundária. |
| `grafismo-contorno` | `#7A5433` | Contorno externo de uma moldura decorativa. |
| `grafismo-contorno-interno` | `#4E3420` | Contorno interno da moldura decorativa. |
| `trilha-texto` | `#5A7783` | Etapas inativas da trilha. |
| `trilha-inversa` | `#8FB0BC` | Etapas inativas da trilha sobre fundo escuro. |
| `link-fundo` | `#01E3C4` | Fundo de links apresentados como botão. |
| `link-texto` | `#00161E` | Texto de links apresentados como botão. |
| `sucesso` | `#01E3C4` | Confirmações e canal estável. |
| `aviso` | `#FFB547` | Alertas, pontos de atenção e canal beta. |
| `perigo` | `#FF5A47` | Quebras de compatibilidade e ações destrutivas. |
| `info` | `#7CC4FF` | Informações, melhorias e suporte prolongado. |
| `neutro` | `#9AA7B0` | Estados neutros, canal nightly e remoções. |
| `destaque` | `#B69CFF` | Destaques alternativos, pré-release e segurança. |
| `destaque-secundario` | `#FF8A5B` | Destaques secundários, desempenho e canal alpha. |
| `codigo-fundo` | `#00161E` | Fundo de código, comandos e terminal. |
| `codigo-texto` | `#F2F8F9` | Texto dos blocos de código e comandos. |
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
| `titulo` | `Manrope,system-ui,sans-serif` |
| `texto` | `Inter,system-ui,sans-serif` |
| `mono` | `"JetBrains Mono",ui-monospace,"SFMono-Regular",Menlo,Consolas,monospace` |

Copie `estilo` para o seu projeto. Use os nomes da tabela como chaves e preserve as outras configurações do arquivo.

```json
{
  "estilo": {
    "temas": {
      "classic": {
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

![Layout capa do tema Classic](preview/01-capa.png)

Título centralizado à esquerda sobre faixa petróleo. Use para: primeiro slide.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |
| `autor` | texto | não |

### `texto`

![Layout texto do tema Classic](preview/02-texto.png)

Título no alto e texto em Markdown. Use para: explicação em parágrafos ou tópicos livres.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |

### `lista`

![Layout lista do tema Classic](preview/03-lista.png)

Título no alto e itens com marcador. Use para: tópicos da aula.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `itens` | lista de textos | sim |

### `duas-colunas`

![Layout duas-colunas do tema Classic](preview/04-duas-colunas.png)

Título e duas colunas com subtítulo e itens. Use para: comparação ou dois grupos.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `esquerda` | lista de textos | sim |
| `direita` | lista de textos | sim |

### `imagem`

![Layout imagem do tema Classic](preview/05-imagem.png)

Título no alto e imagem ocupando a área central. Use para: captura de tela ou diagrama.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `imagem` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | sim |
| `legenda` | texto | não |

### `citacao`

![Layout citacao do tema Classic](preview/06-citacao.png)

Citação centralizada com aspas turquesa. Use para: frase de terceiro, com fonte.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `citacao` | texto | sim |
| `fonte` | texto | não |

### `encerramento`

![Layout encerramento do tema Classic](preview/07-encerramento.png)

Faixa petróleo com a mensagem final e o endereço. Use para: último slide.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |
| `link` | texto | não |

## Cuidados

- A tela é mais estreita: prefira listas a frases longas lado a lado.
- Use duas-colunas só com textos curtos em cada lado.
- Em tela 16:9, o slide aparece com faixas nas laterais.
