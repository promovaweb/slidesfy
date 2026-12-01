# Tema Technical

Tema escuro para aula técnica, com blocos de código e de terminal. Proporção 16:9, desenhado em 1920 × 1080.

![Capa do tema Technical](preview/01-capa.png)

Fundo profundo com grade de pontos, títulos em Manrope, etiquetas e código em fonte monoespaçada e destaques em turquesa. Blocos de código largos, com a linguagem no canto.

## Quando usar

- Aula de programação, DevOps e infraestrutura.
- Demonstração de comandos e de configuração.
- Revisão de código com antes e depois.

## Como usar

No `slidesfy.toml` da pasta, `tema = "technical"`. Em um slide, `tema: technical` no frontmatter. A apresentação de exemplo deste tema está em [slides.md](slides.md), com um slide de cada layout, e a skill `slidesfy-theme-technical` traz a estrutura completa para um agente escrever os slides.

## Layouts

### `capa`

![Layout capa do tema Technical](preview/01-capa.png)

Título grande com o módulo em fonte monoespaçada. Use para: primeiro slide.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `apoio` | texto de uma linha | não |
| `modulo` | texto de uma linha | não |

### `topico`

![Layout topico do tema Technical](preview/02-topico.png)

Abertura de assunto, com marcador de comentário. Use para: começo de cada assunto.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `apoio` | texto de uma linha | não |

### `codigo`

![Layout codigo do tema Technical](preview/03-codigo.png)

Bloco de código à esquerda e notas à direita. Use para: explicar um trecho de código.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `linguagem` | texto de uma linha | não |
| `codigo` | texto em bloco literal, com a barra vertical | sim |
| `notas` | lista de textos | não |

### `terminal`

![Layout terminal do tema Technical](preview/04-terminal.png)

Sessão de terminal em largura inteira. Use para: mostrar comandos e a saída deles.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `linhas` | lista de textos | sim |

### `passos`

![Layout passos do tema Technical](preview/05-passos.png)

Passos numerados em fonte monoespaçada. Use para: roteiro para a turma executar.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `itens` | lista de textos | sim |

### `antes-depois`

![Layout antes-depois do tema Technical](preview/06-antes-depois.png)

Dois blocos de código lado a lado. Use para: comparar uma versão com a outra.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `antes` | texto em bloco literal, com a barra vertical | sim |
| `depois` | texto em bloco literal, com a barra vertical | sim |

### `diagrama`

![Layout diagrama do tema Technical](preview/07-diagrama.png)

Imagem em área ampla, com legenda. Use para: arquitetura, fluxo ou captura de tela.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `imagem` | nome do arquivo de imagem ou vídeo (pasta da apresentação, assets/images ou assets/videos) | sim |
| `legenda` | texto de uma linha | não |

### `resumo`

![Layout resumo do tema Technical](preview/08-resumo.png)

Lista de conferência com marcas turquesa. Use para: fechar um assunto.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `itens` | lista de textos | sim |

### `fim`

![Layout fim do tema Technical](preview/09-fim.png)

Encerramento com endereço em fonte monoespaçada. Use para: último slide.

| Campo | Forma | Obrigatório |
| --- | --- | --- |
| `titulo` | texto de uma linha | sim |
| `apoio` | texto de uma linha | não |
| `link` | texto de uma linha | não |

## Cuidados

- Mostre só o trecho de código que a explicação usa.
- Em terminal, comece cada comando com o cifrão seguido de espaço.
- Use bloco literal do YAML, com a barra vertical, para preservar as quebras de linha do código.
