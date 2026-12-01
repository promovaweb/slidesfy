---
name: slidesfy-theme-technical
description: Escreve e converte slides no tema Technical do Slidesfy, o framework de slides da Promovaweb. Tema escuro para aula técnica, com blocos de código e de terminal. Use quando o slidesfy.toml da pasta ou o frontmatter de um slide trouxer tema technical, quando a pessoa pedir slides no tema Technical, ou quando pedir para converter um Markdown para a estrutura deste tema. Proporção 16:9. Layouts capa, topico, codigo, terminal, passos, antes-depois, diagrama, resumo, fim.
---

# Slidesfy: tema Technical

Esta skill traz a estrutura de Markdown do tema `technical`. Cada tema do Slidesfy tem os seus layouts e os seus campos. Um slide escrito para outro tema precisa ser convertido para os layouts daqui.

Este arquivo é gerado por `slidesfy/scripts/gerar.ts` a partir de `slidesfy/src/temas/`. Para mudar a estrutura, altere a definição do tema e gere de novo.

## O tema

| Item | Valor |
| --- | --- |
| Identificador | `technical` |
| Proporção | 16:9, desenhado em 1920 × 1080 |
| Layouts | 9 |

Fundo profundo com grade de pontos, títulos em Manrope, etiquetas e código em fonte monoespaçada e destaques em turquesa. Blocos de código largos, com a linguagem no canto.

## Quando usar

- Aula de programação, DevOps e infraestrutura.
- Demonstração de comandos e de configuração.
- Revisão de código com antes e depois.

## Estrutura do arquivo

Cada apresentação é uma pasta com um ou mais arquivos Markdown, lidos em ordem alfabética. O arquivo é uma sequência de blocos de frontmatter YAML entre linhas `---`. O primeiro bloco é o cabeçalho da apresentação. Cada bloco seguinte é um slide.

```markdown
---
apresentacao: "Título da apresentação"
etiqueta: "Aula 01"
tema: "technical"
---

---
layout: "capa"
titulo: "Deploy com Docker Swarm"
apoio: "Do compose ao serviço no ar."
modulo: "devops / aula 04"
fala: "O que o apresentador faz neste slide."
---
```

O tema de um slide vem do campo `tema` do próprio slide. Sem ele, vale o `tema` do cabeçalho da apresentação e, por último, o `tema` do `slidesfy.toml` da pasta. Uma apresentação pode misturar temas: escreva cada slide na estrutura do tema dele e carregue a skill daquele tema.

Dentro do texto de um slide, não use uma linha só com `---`, porque ela abre outro bloco.

## Campos gerais

Valem em todo slide, de qualquer tema.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `tema` | texto de uma linha | não | Tema do slide. Sem ele, vale o tema da apresentação ou o da coleção. |
| `layout` | texto de uma linha | sim | Layout do tema que desenha o slide. |
| `fala` | texto de uma linha | não | Nota do apresentador. Aparece só no painel e na impressão com notas. |
| `parte` | texto de uma linha | não | Abre uma parte da apresentação com este nome. Os slides seguintes pertencem a ela. |
| `rotulo` | texto de uma linha | não | Troca a etiqueta do layout neste slide. |
| `som` | texto de uma linha | não | Com true, o vídeo do slide toca com som na janela do público. Sem ele, o vídeo toca mudo. |

## Layouts

| Layout | Use para |
| --- | --- |
| `capa` | Primeiro slide. |
| `topico` | Começo de cada assunto. |
| `codigo` | Explicar um trecho de código. |
| `terminal` | Mostrar comandos e a saída deles. |
| `passos` | Roteiro para a turma executar. |
| `antes-depois` | Comparar uma versão com a outra. |
| `diagrama` | Arquitetura, fluxo ou captura de tela. |
| `resumo` | Fechar um assunto. |
| `fim` | Último slide. |

### `capa`

Título grande com o módulo em fonte monoespaçada. Use para: primeiro slide.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Título do slide. |
| `apoio` | texto de uma linha | não | Frase de apoio. |
| `modulo` | texto de uma linha | não | Nome do módulo ou da trilha. |

```markdown
---
layout: "capa"
titulo: "Deploy com Docker Swarm"
apoio: "Do compose ao serviço no ar."
modulo: "devops / aula 04"
fala: "O que o apresentador faz neste slide."
---
```

### `topico`

Abertura de assunto, com marcador de comentário. Use para: começo de cada assunto.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Título do slide. |
| `apoio` | texto de uma linha | não | O que o assunto cobre. |

```markdown
---
layout: "topico"
parte: "Stack"
titulo: "O arquivo da stack"
apoio: "Serviços, redes e volumes em um arquivo só."
fala: "O que o apresentador faz neste slide."
---
```

### `codigo`

Bloco de código à esquerda e notas à direita. Use para: explicar um trecho de código.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Título do slide. |
| `linguagem` | texto de uma linha | não | Nome da linguagem, mostrado no canto do bloco. |
| `codigo` | texto em bloco literal, com a barra vertical | sim | O trecho, em bloco literal do YAML. |
| `notas` | lista de textos | não | Observações sobre o trecho. Entram uma por vez. Os itens entram um por vez a cada avanço. |

```markdown
---
layout: "codigo"
titulo: "Um serviço com réplicas"
linguagem: "yaml"
codigo: |
  services:
    web:
      image: nginx:1.27
      deploy:
        replicas: 3
notas:
  - "image fixa a versão"
  - "replicas define as cópias"
fala: "O que o apresentador faz neste slide."
---
```

### `terminal`

Sessão de terminal em largura inteira. Use para: mostrar comandos e a saída deles.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Título do slide. |
| `linhas` | lista de textos | sim | Linhas da sessão. Comandos começam com cifrão e espaço. Os itens entram um por vez a cada avanço. |

```markdown
---
layout: "terminal"
titulo: "Subindo a stack"
linhas:
  - "$ docker stack deploy -c stack.yaml app"
  - "Creating service app_web"
  - "$ docker service ls"
fala: "O que o apresentador faz neste slide."
---
```

### `passos`

Passos numerados em fonte monoespaçada. Use para: roteiro para a turma executar.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Título do slide. |
| `itens` | lista de textos | sim | Os passos, em ordem. Os itens entram um por vez a cada avanço. |

```markdown
---
layout: "passos"
titulo: "Faça agora"
itens:
  - "Crie o arquivo stack.yaml"
  - "Rode o deploy"
  - "Confira os serviços"
fala: "O que o apresentador faz neste slide."
---
```

### `antes-depois`

Dois blocos de código lado a lado. Use para: comparar uma versão com a outra.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Título do slide. |
| `antes` | texto em bloco literal, com a barra vertical | sim | Código antes da mudança. |
| `depois` | texto em bloco literal, com a barra vertical | sim | Código depois da mudança. |

```markdown
---
layout: "antes-depois"
titulo: "Fixe a versão da imagem"
antes: "image: nginx:latest"
depois: "image: nginx:1.27"
fala: "O que o apresentador faz neste slide."
---
```

### `diagrama`

Imagem em área ampla, com legenda. Use para: arquitetura, fluxo ou captura de tela.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Título do slide. |
| `imagem` | nome do arquivo de imagem ou vídeo (pasta da apresentação, assets/images ou assets/videos) | sim | Imagem ou vídeo: na pasta da apresentação, em assets/images ou em assets/videos. |
| `legenda` | texto de uma linha | não | Legenda. |

```markdown
---
layout: "diagrama"
titulo: "A rede do cluster"
imagem: "exemplo.svg"
legenda: "Três nós gerentes e dois de trabalho."
fala: "O que o apresentador faz neste slide."
---
```

### `resumo`

Lista de conferência com marcas turquesa. Use para: fechar um assunto.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Título do slide. |
| `itens` | lista de textos | sim | O que a turma leva. Os itens entram um por vez a cada avanço. |

```markdown
---
layout: "resumo"
titulo: "O que fica desta aula"
itens:
  - "Versão fixa na imagem"
  - "Réplicas no deploy"
  - "Stack em um arquivo"
fala: "O que o apresentador faz neste slide."
---
```

### `fim`

Encerramento com endereço em fonte monoespaçada. Use para: último slide.

| Campo | Forma | Obrigatório | Função |
| --- | --- | --- | --- |
| `titulo` | texto de uma linha | sim | Título do slide. |
| `apoio` | texto de uma linha | não | Próximo passo. |
| `link` | texto de uma linha | não | Endereço. |

```markdown
---
layout: "fim"
titulo: "Na próxima aula, o Traefik"
apoio: "Traga a stack de hoje rodando."
link: "promovaweb.com/docs"
fala: "O que o apresentador faz neste slide."
---
```

## Roteiro neste tema

- Abra com capa e apresente cada assunto com topico.
- Alterne codigo ou terminal com passos, para a turma executar.
- Feche o assunto com resumo e a apresentação com fim.

## Converter um Markdown para este tema

1. Leia o arquivo de origem inteiro e separe as ideias, uma por slide.
2. Para cada ideia, escolha o layout pela tabela "Layouts". Quando a ideia não couber em um layout, divida em dois slides.
3. Escreva o bloco do slide com `layout` e os campos da tabela do layout. Use só os nomes de campo desta skill, em minúsculas e sem acento.
4. Copie o texto da origem sem inventar caso, número, depoimento ou citação. O que a origem não traz fica de fora.
5. Escreva o campo `fala` de cada slide com o que o apresentador conta além da tela.
6. Marque o começo de cada parte com o campo geral `parte`.
7. Slide vindo de outro tema: troque o `layout` pelo equivalente daqui e renomeie os campos. Campo sem equivalente vai para a `fala`.

## Cuidados

- Mostre só o trecho de código que a explicação usa.
- Em terminal, comece cada comando com o cifrão seguido de espaço.
- Use bloco literal do YAML, com a barra vertical, para preservar as quebras de linha do código.
- Texto longo é reduzido automaticamente para caber no slide. Prefira dividir o slide a depender da redução.

## Conferência

1. Rode `slidesfy doctor <pasta>`. Ele confere cada slide contra os layouts e campos deste tema e sai com o exit code 10 quando algum slide falha. A tool MCP `slides_doctor` dá o mesmo diagnóstico.
2. Suba `slidesfy serve <pasta>` e abra `/<apresentacao>/imprimir` para ver todos os slides sem animação.
3. Abra o painel da apresentação e passe pelos slides lendo a `fala`. O contorno tracejado mostra a área da câmera.
4. A vitrine deste tema fica em `themes/technical/`, com a apresentação de exemplo e os prints reais de cada layout em `preview/`.
