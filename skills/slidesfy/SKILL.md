---
name: slidesfy
description: Cria, revisa e apresenta slides no Slidesfy, o framework de slides da Promovaweb em React servido pelo Bun. Use quando a pessoa pedir slides, apresentação, deck, aula em slides, material para apresentar um curso, um encontro, uma palestra ou uma reunião, ou quando citar Slidesfy, slidesfy.toml ou conteudo.md. Cobre o roteiro em partes, a escolha do tipo de cada slide, a escrita do conteudo.md, a nota de fala, a escolha do tema (padrao, escuro ou lousa) e a conferência na tela.
---

# Slidesfy

Esta skill transforma um material (capítulo, roteiro, transcrição, pauta) em uma apresentação do Slidesfy. O agente escreve só conteúdo: um `slidesfy.toml` por coleção e um `conteudo.md` por apresentação. O layout, as cores e o movimento vêm do framework e do tema.

## Leitura prévia

Leia o que a tarefa pede:

| Tarefa | Referência |
| --- | --- |
| Escrever ou corrigir um `conteudo.md` ou um `slidesfy.toml` | [references/esquema.md](references/esquema.md) |
| Montar a sequência da apresentação e dividir em partes | [references/roteiro.md](references/roteiro.md) |
| Escolher o tipo de cada slide | [references/tipos-de-slide.md](references/tipos-de-slide.md) |
| Escrever títulos, itens e a nota de fala | [references/escrita.md](references/escrita.md) |
| Escolher o tema da coleção | [references/tema-padrao.md](references/tema-padrao.md), [references/tema-escuro.md](references/tema-escuro.md) e [references/tema-lousa.md](references/tema-lousa.md) |
| Rodar, conferir e entregar | [references/conferencia.md](references/conferencia.md) |

O formato completo dos arquivos está em `slidesfy/ESQUEMA.md` e as regras visuais em `slidesfy/GUIA.md`. Quando uma referência desta skill divergir desses dois arquivos, eles valem.

## Regras

1. **Só conteúdo na pasta do curso.** Nada de HTML, CSS, cor ou tamanho de fonte no `conteudo.md`. O que o formato não cobre vira pedido de tipo novo, pela skill `slidesfy-tipo`.
2. **O texto vem da fonte.** História, número, citação e nome saem do material recebido. Não invente caso, cifra, depoimento nem experiência da pessoa que vai apresentar.
3. **Um slide, uma ideia.** Quando o texto passa do limite do tipo, divida em dois slides. Não aperte o texto.
4. **Toda apresentação tem partes.** Use slides do tipo `parte` ou a tabela `[partes_por_tipo]` do `slidesfy.toml`. A trilha e a linha do tempo dependem disso.
5. **Todo slide tem Fala.** A nota diz ao apresentador o que fazer naquele slide, em uma a três frases.
6. **O tema é da coleção.** Escolha um tema pelo uso da apresentação, registre no `slidesfy.toml` e diga o motivo na entrega.
7. **Confira na tela.** A apresentação só está pronta depois de aberta no Slidesfy e conferida na tela de impressão.
8. **Regras do projeto valem junto.** Em um repositório com regras editoriais próprias, como o Hub da Promovaweb, aplique também essas regras ao texto dos slides.

## Passos

### 1. Entender o pedido

Levante, pelo material e pelo pedido: o assunto, o público, a duração, o objetivo da apresentação (ensinar, vender, alinhar, inspirar) e a ação esperada do público ao final. Pergunte só o que o material não responde e que muda o roteiro.

### 2. Montar o roteiro

Siga [references/roteiro.md](references/roteiro.md). Defina de três a cinco partes, o que cada uma entrega e a ordem. Mostre o roteiro em tabela antes de escrever os slides quando a apresentação for nova ou o objetivo ainda não estiver claro.

### 3. Escolher os tipos

Para cada ideia do roteiro, escolha o tipo em [references/tipos-de-slide.md](references/tipos-de-slide.md). Varie os tipos dentro de uma parte: três slides seguidos do mesmo tipo cansam a leitura.

### 4. Escrever os arquivos

Crie a pasta da apresentação com o `conteudo.md`, no formato de [references/esquema.md](references/esquema.md), e escreva conforme [references/escrita.md](references/escrita.md). Em uma coleção nova, crie também o `slidesfy.toml` com título, descrição, cor de destaque, tema, duração e as etiquetas que o curso usa.

### 5. Escolher o tema

Leia a referência do tema candidato. Cada uma traz quando usar, o que o tema muda na leitura e os cuidados de escrita. Registre a escolha na chave `tema` do `slidesfy.toml`.

### 6. Rodar e conferir

Siga [references/conferencia.md](references/conferencia.md): suba o Slidesfy na pasta, abra a tela de impressão no tema escolhido, confira o texto de cada slide e corrija o que saiu da área.

## Marcos

- Roteiro em partes aceito ou coerente com o pedido.
- `conteudo.md` lido pelo Slidesfy sem slide de tipo desconhecido.
- Todos os slides com **Fala**.
- Nenhum texto fora da área na tela de impressão, no tema escolhido.
- Tema registrado no `slidesfy.toml`.

## Saída

Ao terminar, informe em poucas linhas:

- a pasta criada ou alterada e o número de slides de cada apresentação;
- as partes de cada apresentação;
- o tema escolhido e o motivo;
- o comando para abrir o painel do apresentador;
- o que ficou sem fonte no material e precisa de confirmação.
