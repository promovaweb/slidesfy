---
name: slidesfy-theme-changelog
description: "Escreve slides no tema Changelog do Slidesfy, o framework de slides da Promovaweb, no slidesfy.json do projeto. Tema para vídeos de changelog: uma release por vez, com versão, data, canal, breaking changes e linha do tempo das versões. Use quando o slidesfy.json trouxer tema changelog, quando a pessoa pedir slides no tema Changelog, ou quando pedir para converter um texto para a estrutura deste tema. Proporções 16:9 e 6:5. Layouts espera, release, secao, resumo, mudancas, breaking, atencao, linha-do-tempo, atualizar, encerramento, além dos universais lousa, video, tweet, audio, pagina e captura. Traz o modelo completo em modelo.json."
---

# Slidesfy: tema Changelog

Esta skill traz a estrutura do tema `changelog` no `slidesfy.json`, o arquivo único do projeto. Cada tema tem os seus layouts e os seus campos. Um slide escrito para outro tema precisa ser convertido para os layouts daqui.

O arquivo [modelo.json](modelo.json) é um projeto completo neste tema, com todos os layouts, todos os campos e os layouts universais. Comece por ele: copie para `slidesfy.json`, troque o conteúdo e apague os slides que não servem.

Esta skill e o modelo são gerados por `bun run themes:generate` a partir de `src/slides/themes/`. Para mudar a estrutura, altere a definição do tema e gere de novo.

## O tema

| Item | Valor |
| --- | --- |
| Identificador | `changelog` |
| Proporções | 16:9 (1920 × 1080) e 6:5 (1296 × 1080). Padrão 16:9. |
| Layouts | 10, mais os universais `lousa`, `video`, `tweet`, `audio`, `pagina` e `captura` |

Fundo grafite quase preto com um brilho turquesa que se move devagar. A capa traz o logo do sistema num bloco claro, a versão em letras enormes, a data e os selos de canal e de breaking changes, com a linha do tempo das versões embaixo. Os slides internos mantêm uma faixa no topo com o logo, o sistema, a versão e o canal da release.

## Quando usar

- Vídeo de changelog de uma versão de um sistema ou biblioteca.
- Resumo semanal com várias releases: um slide release abre cada sistema.
- Apresentação interna do que mudou numa versão antes de atualizar.

## Estrutura do arquivo

O projeto é a pasta com o `slidesfy.json` e a pasta `assets/` (`brand/`, `images/`, `videos/`). O JSON traz as configurações no topo e os slides em `slides`, na ordem da apresentação:

```json
{
  "$schema": "https://raw.githubusercontent.com/promovaweb/slidesfy/main/schema/slidesfy.schema.json",
  "versao": 1,
  "titulo": "Título da apresentação",
  "etiqueta": "Encontro 01",
  "tema": "changelog",
  "duracao_minutos": 40,
  "camera": "direita",
  "slides": [
    {
      "layout": "espera",
      "fala": "O que o apresentador faz neste slide."
    }
  ]
}
```

O tema de um slide vem do campo `tema` do próprio slide e, sem ele, do `tema` do projeto. Um projeto pode misturar temas: escreva cada slide na estrutura do tema dele e carregue a skill daquele tema. Valide o arquivo com `slidesfy schema` (JSON Schema) e `slidesfy doctor`.

A chave `proporcao` no projeto escolhe o formato padrão dos slides. A mesma chave em um slide fixa o formato dele. Você também pode trocar a proporção do projeto no painel.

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

## Campos gerais

Valem em todo slide, de qualquer tema.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `tema` | texto | não | Tema do slide. Sem ele, vale o tema da apresentação ou o da coleção. |
| `proporcao` | texto | não | Fixa a proporção do slide em 16:9 ou 6:5. Sem ela, vale a escolha do projeto ou o padrão do tema. |
| `layout` | texto | sim | Layout do tema que desenha o slide. |
| `fala` | texto | não | Nota do apresentador. Aparece só no painel e na impressão com notas. |
| `parte` | texto | não | Abre uma parte da apresentação com este nome. Os slides seguintes pertencem a ela. |
| `rotulo` | texto | não | Troca a etiqueta do layout neste slide. |
| `som` | texto | não | Com true, o público ouve o som do vídeo. Sem essa opção, o vídeo fica mudo. |
| `audio` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | não | Áudio (.mp3, .wav, .ogg, .m4a) reproduzido na janela do público quando o slide entra. Aceita arquivo do projeto, URL ou objeto com src. |
| `corpo` | texto em Markdown | não | Texto livre, para os layouts que leem o corpo. |
| `anotacoes` | lista de traços | não | Escrito pelo Slidesfy quando o apresentador desenha no painel. Preserve como está. |

## Mídia

Campos de imagem, vídeo e áudio aceitam o nome de um arquivo do projeto (procurado na raiz, em `assets/images` e em `assets/videos`), uma URL, ou um objeto com metadados:

```json
{ "imagem": { "src": "assets/images/tela.png", "alt": "Painel do sistema", "legenda": "A primeira versão", "credito": "Promovaweb" } }
```

Arquivos `.mp4`, `.webm` e `.mov` num campo de imagem são reproduzidos em repetição e sem som. Use `"som": true` para ligar o som. O campo geral `audio` reproduz o arquivo quando o slide entra.

## Layouts

| Layout | Use para |
| --- | --- |
| `espera` | Primeiro slide de todo vídeo ou apresentação, no ar enquanto a gravação ou a transmissão começa. |
| `release` | Primeiro slide de cada release. |
| `secao` | No começo de cada parte do vídeo, para o público saber onde está. Sem o campo parte, o título do slide abre a parte. |
| `resumo` | Logo depois da capa, para dizer o tamanho da versão. |
| `mudancas` | Um slide por tipo de mudança: novidades, melhorias, correções, segurança, desempenho ou remoções. |
| `breaking` | Quando a versão quebra compatibilidade. Logo depois do resumo. |
| `atencao` | Antes do comando de atualização, quando há algo para testar. |
| `linha-do-tempo` | Para mostrar o caminho até a versão, ou fechar um resumo de várias releases. |
| `atualizar` | Para mostrar como instalar ou atualizar a versão. |
| `encerramento` | Último slide. |

### `espera`

Tela de espera: fundo preto com um gradiente de luz em movimento lento e o logo no centro. Use para: primeiro slide de todo vídeo ou apresentação, no ar enquanto a gravação ou a transmissão começa.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `logo` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | não | Logo no centro. Sem ele, vale o logo da marca do projeto (marca.logo_escuro ou marca.logo) e, sem marca, o da Promovaweb. |
| `texto` | texto | não | Frase curta embaixo do logo, como Já vamos começar. Opcional. |

```json
{
  "layout": "espera",
  "fala": "O que o apresentador faz neste slide."
}
```

### `release`

Capa da release: logo do sistema, nome, versão enorme, data, selos de canal e de breaking changes e a linha do tempo das versões. Use para: primeiro slide de cada release.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `sistema` | texto | sim | Nome do sistema, como aparece na release. |
| `versao` | texto | sim | Versão, sem o v na frente (ex.: 2.4.0). |
| `data` | texto | sim | Data da release em AAAA-MM-DD. O slide escreve por extenso. |
| `canal` | texto | sim | Canal da versão: estavel, beta, pre-release, rc, alpha, lts ou nightly. |
| `breaking` | número | não | Quantidade de breaking changes. 0 mostra o selo de versão sem breaking changes. |
| `logo` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | não | Logo do sistema: arquivo do projeto, URL ou objeto com src. |
| `resumo` | texto | não | O que a versão traz, em uma frase. |
| `linha` | lista de objetos com as chaves `versao` e `data` e `canal` | não | Versões anteriores na linha do tempo, da mais antiga para a mais nova. A versão do slide entra no fim, marcada. |

```json
{
  "layout": "release",
  "sistema": "Orbit CLI",
  "versao": "2.4.0",
  "data": "2026-12-01",
  "canal": "estavel",
  "breaking": 2,
  "logo": "assets/images/logo.svg",
  "resumo": "Plugins assinados, modo offline e uma nova forma de configurar perfis.",
  "linha": [
    {
      "versao": "2.2.0",
      "data": "2026-10-02",
      "canal": "estavel"
    },
    {
      "versao": "2.3.0",
      "data": "2026-11-04",
      "canal": "estavel"
    },
    {
      "versao": "2.4.0-beta.1",
      "data": "2026-11-20",
      "canal": "beta"
    }
  ],
  "fala": "O que o apresentador faz neste slide."
}
```

### `secao`

Abertura de uma parte da apresentação: o número da parte em letras enormes, o título da seção, uma frase de apoio e a trilha com todas as partes, a atual em destaque. Use para: no começo de cada parte do vídeo, para o público saber onde está. Sem o campo parte, o título do slide abre a parte.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Título da seção. Sem o campo parte, também vira o nome da parte na trilha. |
| `numero` | texto | não | Número mostrado em destaque. Sem ele, vale a posição da parte (01, 02...). |
| `apoio` | texto | não | O que a seção cobre, em uma frase. |

```json
{
  "layout": "secao",
  "titulo": "O que mudou",
  "apoio": "As novidades, as melhorias e as correções da 2.4.0.",
  "fala": "O que o apresentador faz neste slide."
}
```

### `resumo`

Texto do resumo da versão e números de mudanças por tipo em cartões. Use para: logo depois da capa, para dizer o tamanho da versão. Etiqueta padrão: Resumo.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | não | Título do slide. |
| `texto` | texto | sim | Resumo da versão em até três frases. |
| `numeros` | lista de objetos com as chaves `valor` e `rotulo` | não | Até quatro números da versão, cada um com valor e rotulo (ex.: 4 novidades). |

```json
{
  "layout": "resumo",
  "titulo": "O que mudou na 2.4.0",
  "texto": "A versão traz plugins assinados e um modo offline para trabalhar sem rede. Perfis passam a ficar num arquivo próprio.",
  "numeros": [
    {
      "valor": "4",
      "rotulo": "novidades"
    },
    {
      "valor": "6",
      "rotulo": "melhorias"
    },
    {
      "valor": "9",
      "rotulo": "correções"
    },
    {
      "valor": "2",
      "rotulo": "breaking changes"
    }
  ],
  "fala": "O que o apresentador faz neste slide."
}
```

### `mudancas`

Mudanças de um tipo numa linha do tempo vertical, com a cor e o ícone do tipo. Os itens entram um por vez. Use para: um slide por tipo de mudança: novidades, melhorias, correções, segurança, desempenho ou remoções.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `tipo` | texto | sim | Tipo das mudanças: novidades, melhorias, correcoes, seguranca, desempenho ou remocoes. |
| `titulo` | texto | não | Título do slide. Sem ele, vale o nome do tipo. |
| `itens` | lista de objetos com as chaves `titulo` e `texto` | sim | Mudanças, cada uma com titulo curto e texto de uma frase. Os itens entram um por vez a cada avanço. Cabem 4 em 16:9 e 4 em 6:5 por página. O excedente vira página de continuação automática. |

```json
{
  "layout": "mudancas",
  "tipo": "novidades",
  "itens": [
    {
      "titulo": "Plugins assinados",
      "texto": "O CLI confere a assinatura de cada plugin antes de carregar."
    },
    {
      "titulo": "Modo offline",
      "texto": "orbit --offline usa o cache local e não chama a rede."
    },
    {
      "titulo": "Perfis em arquivo",
      "texto": "Cada perfil fica em profiles.toml, separado da configuração."
    }
  ],
  "fala": "O que o apresentador faz neste slide."
}
```

### `breaking`

Faixa de aviso e, para cada breaking change, o que era e como fica, lado a lado. Use para: quando a versão quebra compatibilidade. Logo depois do resumo. Etiqueta padrão: Breaking changes.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | não | Título do slide. Sem ele, vale Breaking changes. |
| `itens` | lista de objetos com as chaves `titulo` e `antes` e `depois` | sim | Breaking changes, cada uma com titulo, antes e depois (comando, chave ou comportamento). Os itens entram um por vez a cada avanço. Cabem 2 em 16:9 e 3 em 6:5 por página. O excedente vira página de continuação automática. |

```json
{
  "layout": "breaking",
  "titulo": "Duas mudanças pedem ajuste",
  "itens": [
    {
      "titulo": "Perfis saem do config.toml",
      "antes": "[profiles.dev] em config.toml",
      "depois": "profiles.toml na mesma pasta"
    },
    {
      "titulo": "Flag renomeada",
      "antes": "orbit sync --force",
      "depois": "orbit sync --overwrite"
    }
  ],
  "fala": "O que o apresentador faz neste slide."
}
```

### `atencao`

Cartões com o que conferir depois de atualizar e o teste sugerido de cada um. Use para: antes do comando de atualização, quando há algo para testar. Etiqueta padrão: Ponto de atenção.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | não | Título do slide. |
| `itens` | lista de objetos com as chaves `titulo` e `texto` e `teste` | sim | Pontos, cada um com titulo, texto e teste sugerido. Os itens entram um por vez a cada avanço. Cabem 2 em 16:9 e 3 em 6:5 por página. O excedente vira página de continuação automática. |

```json
{
  "layout": "atencao",
  "titulo": "Confira depois de atualizar",
  "itens": [
    {
      "titulo": "Automações com --force",
      "texto": "Scripts antigos param com a flag removida.",
      "teste": "Rode o script de deploy em modo de ensaio."
    },
    {
      "titulo": "Plugins sem assinatura",
      "texto": "Plugins locais deixam de carregar por padrão.",
      "teste": "orbit plugins list --verify"
    }
  ],
  "fala": "O que o apresentador faz neste slide."
}
```

### `linha-do-tempo`

Linha do tempo horizontal das versões, com data, canal e destaque de cada uma. A versão atual fica marcada. Use para: para mostrar o caminho até a versão, ou fechar um resumo de várias releases. Etiqueta padrão: Linha do tempo.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | não | Título do slide. |
| `versoes` | lista de objetos com as chaves `versao` e `data` e `canal` e `destaque` e `atual` | sim | Versões, da mais antiga para a mais nova: versao, data (AAAA-MM-DD), canal, destaque em poucas palavras e atual: sim na versão do vídeo. Os itens entram um por vez a cada avanço. Cabem 5 por página. O excedente vira página de continuação automática. |

```json
{
  "layout": "linha-do-tempo",
  "titulo": "Do 2.2 ao 2.4",
  "versoes": [
    {
      "versao": "2.2.0",
      "data": "2026-10-02",
      "canal": "estavel",
      "destaque": "Sincronização em lote"
    },
    {
      "versao": "2.3.0",
      "data": "2026-11-04",
      "canal": "estavel",
      "destaque": "Login por navegador"
    },
    {
      "versao": "2.4.0-beta.1",
      "data": "2026-11-20",
      "canal": "beta",
      "destaque": "Plugins assinados"
    },
    {
      "versao": "2.4.0",
      "data": "2026-12-01",
      "canal": "estavel",
      "destaque": "Modo offline",
      "atual": "sim"
    }
  ],
  "fala": "O que o apresentador faz neste slide."
}
```

### `atualizar`

Janela de terminal com o comando de atualização e uma observação. Use para: para mostrar como instalar ou atualizar a versão. Etiqueta padrão: Como atualizar.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | não | Título do slide. |
| `comando` | texto com quebras de linha (\n) | sim | Comando de instalação ou atualização, uma linha por comando. |
| `observacao` | texto | não | Requisito ou cuidado, em uma frase. |

```json
{
  "layout": "atualizar",
  "titulo": "Atualize pelo gerenciador",
  "comando": "npm install -g orbit-cli@2.4.0\norbit --version",
  "observacao": "Requer Node.js 20 ou mais novo.",
  "fala": "O que o apresentador faz neste slide."
}
```

### `encerramento`

Fechamento com o link do changelog completo e o QR code desse endereço, gerado na hora. Use para: último slide.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto | sim | Título do slide. |
| `apoio` | texto | não | O que a pessoa encontra no link. |
| `link` | texto | sim | Endereço do changelog completo ou da release. |
| `qr` | texto | não | Endereço do QR code. Sem ele, o QR code usa o link. |

```json
{
  "layout": "encerramento",
  "titulo": "O changelog completo está no site",
  "apoio": "Todas as versões, com notas e links das releases.",
  "link": "promovaweb.com/changelog/",
  "fala": "O que o apresentador faz neste slide."
}
```

## Layouts universais

Valem em qualquer tema e desenham o próprio palco escuro.

### `lousa`

Quadro para desenhar ao vivo com a paleta do painel. Os traços ficam salvos no próprio slide, em anotacoes. Use para: explicar algo desenhando durante a apresentação.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `fundo` | texto | não | preto (padrão, com brilho discreto em movimento), branco, quadro (verde de giz) ou escuro. |
| `titulo` | texto | não | Título opcional no alto da lousa. |

```json
{
  "layout": "lousa",
  "fundo": "preto",
  "titulo": "Esboço da arquitetura",
  "fala": "O que o apresentador faz neste slide."
}
```

### `video`

Vídeo em tela cheia, sobre fundo preto. Arquivo do projeto, link do YouTube ou link de um arquivo de vídeo. Use para: mostrar uma demonstração, um depoimento ou um trecho de vídeo inteiro na tela.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `video` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | sim | Arquivo (.mp4, .webm, .mov) em assets/videos, link do YouTube (youtube.com/watch, youtu.be, shorts) ou objeto com src, alt, legenda e credito. |
| `inicio` | número | não | Ponto inicial do vídeo, em segundos. |
| `legenda` | texto | não | Linha discreta no rodapé, sobre o vídeo. |

```json
{
  "layout": "video",
  "video": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "legenda": "Demonstração do painel",
  "fala": "O que o apresentador faz neste slide."
}
```

### `tweet`

Post do X (Twitter) no centro da tela, sobre fundo preto com movimento discreto. Use para: trazer uma frase, um anúncio ou uma discussão pública para a apresentação.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `tweet` | texto | sim | Link do post, como `https://x.com/usuario/status/123`. |
| `legenda` | texto | não | Linha discreta abaixo do post. |

```json
{
  "layout": "tweet",
  "tweet": "https://x.com/promovaweb/status/1800000000000000000",
  "legenda": "O anúncio da semana",
  "fala": "O que o apresentador faz neste slide."
}
```

### `audio`

Áudio reproduzido na janela do público, com título e apoio sobre fundo escuro com movimento discreto. Use para: reproduzir um depoimento, um trecho de podcast ou uma gravação.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `audio` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | sim | Arquivo (.mp3, .wav, .ogg, .m4a) do projeto, link do áudio ou objeto com src e credito. |
| `titulo` | texto | sim | O que o público está ouvindo. |
| `apoio` | texto | não | Nome da pessoa ou fonte do áudio. |

```json
{
  "layout": "audio",
  "audio": "depoimento.mp3",
  "titulo": "O primeiro cliente",
  "apoio": "Depoimento gravado em março",
  "fala": "O que o apresentador faz neste slide."
}
```

### `pagina`

Página da web ou HTML do projeto ocupando 100% do slide, de borda a borda, sem nenhum elemento do tema. Interativa na janela do público; no painel e nas miniaturas aparece um cartão com o endereço. Use para: comentar uma notícia, mostrar um site ou uma demonstração em HTML ao vivo.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `pagina` | texto | sim | URL (https://…), arquivo HTML do projeto (procurado na pasta do projeto e em assets/pages, como demo/index.html) ou objeto com src, zoom (padrão 1) e legenda. |
| `captura` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | não | Captura de tela inteira mostrada com rolagem quando o site proíbe ser embutido ou não responde. Arquivo, URL ou objeto com src, alt, legenda e credito. |
| `fonte` | texto | não | Endereço da notícia, mostrado no painel do apresentador. |

```json
{
  "layout": "pagina",
  "pagina": "https://example.com/",
  "captura": "noticia.png",
  "fonte": "https://example.com/",
  "fala": "O que o apresentador faz neste slide."
}
```

### `captura`

Captura de tela inteira de uma página: imagem alta na largura total do slide, que rola na vertical com a roda, o arrasto e as teclas ↑ ↓ PageUp PageDown Home End. A rolagem do painel aparece na janela do público. Use para: comentar uma notícia ou página longa a partir de uma imagem, sem depender da rede.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `captura` | mídia: arquivo do projeto, URL ou objeto { src, alt, legenda, credito } | sim | Imagem da página inteira: arquivo do projeto, URL ou objeto com src, alt, legenda e credito. |
| `fonte` | texto | não | Endereço da notícia, mostrado no painel do apresentador. |

```json
{
  "layout": "captura",
  "captura": "noticia.png",
  "fonte": "https://example.com/noticia",
  "fala": "O que o apresentador faz neste slide."
}
```

## Roteiro neste tema

- Abra sempre com espera, a tela de espera com o logo no centro.
- Siga com release, com sistema, versao, data, canal, breaking e a linha do tempo das versões anteriores.
- Siga com resumo e depois um slide mudancas por tipo (novidades, melhorias, correcoes, seguranca, desempenho, remocoes). Lista maior que o limite da página vira página de continuação sozinha: não divida à mão.
- Abra cada parte do vídeo com um slide secao; o título dele vira o nome da parte na trilha.
- Quando breaking for maior que zero, use breaking logo depois do resumo, com o antes e o depois de cada mudança.
- Use atencao para os testes sugeridos e atualizar para o comando de atualização.
- Num resumo com vários sistemas, repita a sequência a partir de um novo slide release; a faixa do topo acompanha a release mais recente.
- Termine em encerramento, com o link do changelog completo.
- Num changelog com seções, cada seção vira um layout: Resumo vira resumo; Novidades, Melhorias e Correções viram um mudancas de cada tipo; Breaking changes vira breaking; Ponto de atenção vira atencao, com o teste sugerido em teste; o link da release vai para o encerramento.
- O canal sai da release: tag com -beta, -alpha ou -rc, ou release marcada como pre-release no GitHub, define o canal; sem marca, estavel.

## Converter um texto para este tema

1. Leia o texto de origem inteiro e separe as ideias, uma por slide.
2. Para cada ideia, escolha o layout pela tabela "Layouts". Quando a ideia não couber em um layout, divida em dois slides.
3. Escreva o objeto do slide com `layout` e os campos da tabela do layout. Use só os nomes de campo desta skill, em minúsculas e sem acento.
4. Copie o texto da origem sem inventar caso, número, depoimento ou citação. O que a origem não traz fica de fora.
5. Use o campo `fala` para escrever o que o apresentador acrescenta em voz alta.
6. Marque o começo de cada parte com o campo geral `parte`.
7. Vídeo, post do X ou áudio citados na origem entram pelos layouts universais `video`, `tweet` e `audio`. Uma notícia ou página da web entra pelo `pagina` (com `captura` de reserva) ou pelo `captura`, que ocupam o slide inteiro.

## Cuidados

- Versão, data, canal e breaking changes vêm da release oficial ou do changelog do site, nunca de memória.
- Sem breaking change descrita na origem, use breaking 0 e não crie o slide breaking.
- O logo do sistema fica em assets/brand ou assets/images do projeto; não desenhe um logo de imitação.
- O rodapé mostra o logo da marca do projeto (marca.logo e marca.logo_escuro). Sem marca, mostra o logo da Promovaweb.
- Cada item de mudança diz o que muda no uso do sistema, em uma frase curta.
- Texto longo é reduzido automaticamente para caber no slide. Prefira dividir o slide a depender da redução.
- O `slidesfy.json` precisa continuar um JSON válido: aspas duplas, vírgulas entre os itens e nenhuma vírgula depois do último.

## Conferência

1. Rode `slidesfy doctor <pasta>`. Ele confere cada slide contra os layouts e campos deste tema e sai com o exit code 10 quando algum slide falha. A tool MCP `slides_doctor` dá o mesmo diagnóstico.
2. Suba `slidesfy serve <pasta>` e abra `/imprimir` para ver todos os slides sem animação.
3. Abra `/painel` e passe pelos slides lendo a `fala`. Em 16:9, o contorno tracejado mostra a área da câmera. Em 6:5, o slide usa a tela inteira.
4. A vitrine deste tema fica em `themes/changelog/`, com o projeto de exemplo e os prints reais de cada layout em `preview/`.
