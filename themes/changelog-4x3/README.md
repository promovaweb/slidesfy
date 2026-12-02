# Tema Changelog 4:3

O tema changelog em 4:3: os mesmos layouts e campos, com a versão, o canal, as breaking changes e a linha do tempo desenhados em 1440 × 1080. Proporção 4:3, desenhado em 1440 × 1080.

![Capa do tema Changelog 4:3](preview/01-release.png)

A mesma cara do tema changelog, em 4:3: fundo grafite com brilho lento, capa com o logo do sistema e a versão em destaque, faixa da release nos slides internos. Tipos e grades menores para caber na largura de 1440, e a linha do tempo da capa mostra até três versões anteriores.

## Quando usar

- Vídeo de changelog para projetor 4:3 ou para quadro 4:3 na edição.
- Mesmo uso do tema changelog quando a apresentação inteira é 4:3.

## Como usar

No `slidesfy.json` do projeto, `"tema": "changelog-4x3"`. Em um slide só, `"tema": "changelog-4x3"` no objeto do slide. O projeto de exemplo deste tema está em [slidesfy.json](slidesfy.json), com um slide de cada layout, e a skill `slidesfy-theme-changelog-4x3` traz o modelo completo para um agente escrever os slides.

## Layouts

### `release`

![Layout release do tema Changelog 4:3](preview/01-release.png)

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

### `resumo`

![Layout resumo do tema Changelog 4:3](preview/02-resumo.png)

Texto do resumo da versão e números de mudanças por tipo em cartões. Use para: logo depois da capa, para dizer o tamanho da versão.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | não |
| `texto` | texto | sim |
| `numeros` | lista de objetos | não |

### `mudancas`

![Layout mudancas do tema Changelog 4:3](preview/03-mudancas.png)

Mudanças de um tipo numa linha do tempo vertical, com a cor e o ícone do tipo. Os itens entram um por vez. Use para: um slide por tipo de mudança: novidades, melhorias, correções, segurança, desempenho ou remoções.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `tipo` | texto | sim |
| `titulo` | texto | não |
| `itens` | lista de objetos | sim |

### `breaking`

![Layout breaking do tema Changelog 4:3](preview/04-breaking.png)

Faixa de aviso e, para cada breaking change, o que era e como fica, lado a lado. Use para: quando a versão quebra compatibilidade. Logo depois do resumo.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | não |
| `itens` | lista de objetos | sim |

### `atencao`

![Layout atencao do tema Changelog 4:3](preview/05-atencao.png)

Cartões com o que conferir depois de atualizar e o teste sugerido de cada um. Use para: antes do comando de atualização, quando há algo para testar.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | não |
| `itens` | lista de objetos | sim |

### `linha-do-tempo`

![Layout linha-do-tempo do tema Changelog 4:3](preview/06-linha-do-tempo.png)

Linha do tempo horizontal das versões, com data, canal e destaque de cada uma. A versão atual fica marcada. Use para: para mostrar o caminho até a versão, ou fechar um resumo de várias releases.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | não |
| `versoes` | lista de objetos | sim |

### `atualizar`

![Layout atualizar do tema Changelog 4:3](preview/07-atualizar.png)

Janela de terminal com o comando de atualização e uma observação. Use para: para mostrar como instalar ou atualizar a versão.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | não |
| `comando` | texto com quebras de linha (\n) | sim |
| `observacao` | texto | não |

### `encerramento`

![Layout encerramento do tema Changelog 4:3](preview/08-encerramento.png)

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
