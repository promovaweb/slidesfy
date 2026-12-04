# Tema Changelog

Tema para vídeos de changelog: uma release por vez, com versão, data, canal, breaking changes e linha do tempo das versões. Proporções 16:9 (1920 × 1080) e 6:5 (1296 × 1080). Padrão 16:9.

![Capa do tema Changelog](preview/01-espera.png)

Fundo grafite quase preto com um brilho turquesa que se move devagar. A capa traz o logo do sistema num bloco claro, a versão em letras enormes, a data e os selos de canal e de breaking changes, com a linha do tempo das versões embaixo. Os slides internos mantêm uma faixa no topo com o logo, o sistema, a versão e o canal da release.

## Quando usar

- Vídeo de changelog de uma versão de um sistema ou biblioteca.
- Resumo semanal com várias releases: um slide release abre cada sistema.
- Apresentação interna do que mudou numa versão antes de atualizar.

## Como usar

No `slidesfy.json` do projeto, `"tema": "changelog"`. Em um slide só, `"tema": "changelog"` no objeto do slide. O projeto de exemplo deste tema está em [slidesfy.json](slidesfy.json), com um slide de cada layout, e a skill `slidesfy-theme-changelog` traz o modelo completo para um agente escrever os slides.

Use o seletor do painel ou a chave `proporcao` para trocar de formato. As prévias do formato padrão ficam em `preview/`. Depois de rodar `bun run themes:previews`, as do outro formato ficam em um subdiretório `16x9/` ou `6x5/`.

## Como customizar este tema

No `slidesfy.json`, use `estilo.cores` e `estilo.fontes` para a apresentação inteira. Use `estilo.temas` para trocar valores em um tema específico.

Na capa `release`, `fundo` muda a base, `linha` muda a grade e `titulo` muda o sistema e a versão. `sucesso` colore o canal estável. `aviso` colore o beta e os cards de `atencao`. `destaque` acompanha pre-release, `destaque-secundario` acompanha alpha, `info` acompanha LTS e `neutro` acompanha nightly. `perigo` colore os avisos em `breaking`. `codigo-fundo` e `codigo-texto` valem em `atualizar`.

| Cor | Padrão do tema | Onde aparece |
| --- | --- | --- |
| `fundo` | `#0A1116` | Fundo principal do slide. |
| `fundo-inverso` | `#003E51` | Fundo das variações de alto contraste, como capas escuras. |
| `fundo-profundo` | `#00161E` | Fundo mais escuro, como em citações e aberturas de parte. |
| `fundo-alternativo` | `#FFFFFF` | Fundo secundário, como no slide de perguntas. |
| `superficie` | `#111C23` | Cartões, blocos e superfícies elevadas. |
| `superficie-forte` | `#F7FBFC` | Superfície de alto contraste, como blocos em destaque. |
| `titulo` | `#F2F8F9` | Títulos e manchetes. |
| `texto` | `#F2F8F9` | Texto principal e itens de lista. |
| `texto-suave` | `#B7D3D9` | Texto complementar, apoios e legendas. |
| `titulo-inverso` | `#F2F8F9` | Títulos sobre fundo de alto contraste. |
| `texto-inverso` | `#F2F8F9` | Texto sobre fundo de alto contraste. |
| `texto-inverso-suave` | `#B7D3D9` | Apoios e legendas em fundo de alto contraste. |
| `acento` | `#15626A` | Etiquetas, marcadores e outros destaques de leitura. |
| `acento-forte` | `#01E3C4` | Realce principal em links, números, formas e indicadores. |
| `acento-contraste` | `#15626A` | Realce ajustado ao contraste do fundo. |
| `acento-suave` | `#B9EEE8` | Texto e detalhes com realce mais suave. |
| `sobre-acento` | `#FFFFFF` | Texto e ícones sobre uma faixa, selo ou botão colorido. |
| `borda` | `#B9EEE8` | Contorno de cartões e quadros. |
| `linha` | `rgb(242 248 249 / .12)` | Divisórias, fios e grades. |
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
| `codigo-fundo` | `#05090C` | Fundo de código, comandos e terminal. |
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
      "changelog": {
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

### `espera`

![Layout espera do tema Changelog](preview/01-espera.png)

Tela de espera: fundo preto com um gradiente de luz em movimento lento e o logo no centro. Use para: primeiro slide de todo vídeo ou apresentação, no ar enquanto a gravação ou a transmissão começa.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `logo` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | não |
| `texto` | texto | não |

### `release`

![Layout release do tema Changelog](preview/02-release.png)

Capa da release: logo do sistema, nome, versão enorme, data, selos de canal e de breaking changes e a linha do tempo das versões. Use para: primeiro slide de cada release.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `sistema` | texto | sim |
| `versao` | texto | sim |
| `data` | texto | sim |
| `canal` | texto | sim |
| `breaking` | número | não |
| `logo` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | não |
| `resumo` | texto | não |
| `linha` | lista de objetos | não |

### `secao`

![Layout secao do tema Changelog](preview/03-secao.png)

Abertura de uma parte da apresentação: o número da parte em letras enormes, o título da seção, uma frase de apoio e a trilha com todas as partes, a atual em destaque. Use para: no começo de cada parte do vídeo, para o público saber onde está. Sem o campo parte, o título do slide abre a parte.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `numero` | texto | não |
| `apoio` | texto | não |

### `resumo`

![Layout resumo do tema Changelog](preview/04-resumo.png)

Texto do resumo da versão e números de mudanças por tipo em cartões. Use para: logo depois da capa, para dizer o tamanho da versão.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | não |
| `texto` | texto | sim |
| `numeros` | lista de objetos | não |

### `mudancas`

![Layout mudancas do tema Changelog](preview/05-mudancas.png)

Mudanças de um tipo numa linha do tempo vertical, com a cor e o ícone do tipo. Os itens entram um por vez. Use para: um slide por tipo de mudança: novidades, melhorias, correções, segurança, desempenho ou remoções.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `tipo` | texto | sim |
| `titulo` | texto | não |
| `itens` | lista de objetos | sim |

### `breaking`

![Layout breaking do tema Changelog](preview/06-breaking.png)

Faixa de aviso e, para cada breaking change, o que era e como fica, lado a lado. Use para: quando a versão quebra compatibilidade. Logo depois do resumo.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | não |
| `itens` | lista de objetos | sim |

### `atencao`

![Layout atencao do tema Changelog](preview/07-atencao.png)

Cartões com o que conferir depois de atualizar e o teste sugerido de cada um. Use para: antes do comando de atualização, quando há algo para testar.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | não |
| `itens` | lista de objetos | sim |

### `linha-do-tempo`

![Layout linha-do-tempo do tema Changelog](preview/08-linha-do-tempo.png)

Linha do tempo horizontal das versões, com data, canal e destaque de cada uma. A versão atual fica marcada. Use para: para mostrar o caminho até a versão, ou fechar um resumo de várias releases.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | não |
| `versoes` | lista de objetos | sim |

### `atualizar`

![Layout atualizar do tema Changelog](preview/09-atualizar.png)

Janela de terminal com o comando de atualização e uma observação. Use para: para mostrar como instalar ou atualizar a versão.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | não |
| `comando` | texto com quebras de linha (\n) | sim |
| `observacao` | texto | não |

### `encerramento`

![Layout encerramento do tema Changelog](preview/10-encerramento.png)

Fechamento com o link do changelog completo e o QR code desse endereço, gerado na hora. Use para: último slide.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | sim |
| `apoio` | texto | não |
| `link` | texto | sim |
| `qr` | texto | não |

## Cuidados

- Versão, data, canal e breaking changes vêm da release oficial ou do changelog do site, nunca de memória.
- Sem breaking change descrita na origem, use breaking 0 e não crie o slide breaking.
- O logo do sistema fica em assets/brand ou assets/images do projeto; não desenhe um logo de imitação.
- O rodapé mostra o logo da marca do projeto (marca.logo e marca.logo_escuro). Sem marca, mostra o logo da Promovaweb.
- Cada item de mudança diz o que muda no uso do sistema, em uma frase curta.
