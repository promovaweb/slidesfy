# Tema Changelog

Tema para vídeos de changelog: uma release por vez, com versão, data, canal, breaking changes e linha do tempo das versões. Proporção 16:9, desenhado em 1920 × 1080.

![Capa do tema Changelog](preview/01-release.png)

Fundo grafite quase preto com um brilho turquesa que se move devagar. A capa traz o logo do sistema num bloco claro, a versão em letras enormes, a data e os selos de canal e de breaking changes, com a linha do tempo das versões embaixo. Os slides internos mantêm uma faixa no topo com o logo, o sistema, a versão e o canal da release.

## Quando usar

- Vídeo de changelog de uma versão de um sistema ou biblioteca.
- Resumo semanal com várias releases: um slide release abre cada sistema.
- Apresentação interna do que mudou numa versão antes de atualizar.

## Como usar

No `slidesfy.json` do projeto, `"tema": "changelog"`. Em um slide só, `"tema": "changelog"` no objeto do slide. O projeto de exemplo deste tema está em [slidesfy.json](slidesfy.json), com um slide de cada layout, e a skill `slidesfy-theme-changelog` traz o modelo completo para um agente escrever os slides.

## Layouts

### `release`

![Layout release do tema Changelog](preview/01-release.png)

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

![Layout resumo do tema Changelog](preview/02-resumo.png)

Texto do resumo da versão e números de mudanças por tipo em cartões. Use para: logo depois da capa, para dizer o tamanho da versão.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | não |
| `texto` | texto | sim |
| `numeros` | lista de objetos | não |

### `mudancas`

![Layout mudancas do tema Changelog](preview/03-mudancas.png)

Mudanças de um tipo numa linha do tempo vertical, com a cor e o ícone do tipo. Os itens entram um por vez. Use para: um slide por tipo de mudança: novidades, melhorias, correções, segurança, desempenho ou remoções.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `tipo` | texto | sim |
| `titulo` | texto | não |
| `itens` | lista de objetos | sim |

### `breaking`

![Layout breaking do tema Changelog](preview/04-breaking.png)

Faixa de aviso e, para cada breaking change, o que era e como fica, lado a lado. Use para: quando a versão quebra compatibilidade. Logo depois do resumo.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | não |
| `itens` | lista de objetos | sim |

### `atencao`

![Layout atencao do tema Changelog](preview/05-atencao.png)

Cartões com o que conferir depois de atualizar e o teste sugerido de cada um. Use para: antes do comando de atualização, quando há algo para testar.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | não |
| `itens` | lista de objetos | sim |

### `linha-do-tempo`

![Layout linha-do-tempo do tema Changelog](preview/06-linha-do-tempo.png)

Linha do tempo horizontal das versões, com data, canal e destaque de cada uma. A versão atual fica marcada. Use para: para mostrar o caminho até a versão, ou fechar um resumo de várias releases.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | não |
| `versoes` | lista de objetos | sim |

### `atualizar`

![Layout atualizar do tema Changelog](preview/07-atualizar.png)

Janela de terminal com o comando de atualização e uma observação. Use para: para mostrar como instalar ou atualizar a versão.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto | não |
| `comando` | texto com quebras de linha (\n) | sim |
| `observacao` | texto | não |

### `encerramento`

![Layout encerramento do tema Changelog](preview/08-encerramento.png)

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
