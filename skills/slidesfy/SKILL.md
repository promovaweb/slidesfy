---
name: slidesfy
description: Cria, converte, revisa e apresenta slides no Slidesfy, o framework de slides da Promovaweb (binário slidesfy, em Bun e React). Use quando a pessoa pedir slides, apresentação, deck, aula em slides, material para apresentar um curso, um encontro, uma palestra ou uma reunião, quando pedir para converter um Markdown, um roteiro ou um capítulo em slides, ou quando citar Slidesfy, slidesfy.toml, slidesfy doctor ou slidesfy serve. Cobre a escolha do tema, o roteiro em partes, a escrita do Markdown com um frontmatter por slide, a nota de fala, o diagnóstico e a conferência na tela.
---

# Slidesfy

Esta skill transforma um material (capítulo, roteiro, transcrição, pauta, Markdown solto) em uma apresentação do Slidesfy. O agente escreve só conteúdo: um `slidesfy.toml` por coleção e um Markdown por apresentação, com um bloco de frontmatter por slide. O layout, as cores e o movimento vêm do tema.

Cada tema tem estrutura própria: layouts e campos diferentes. Por isso, depois de escolher o tema, carregue a skill `slidesfy-theme-<tema>` e escreva os slides com os layouts e campos dela.

Quando a pessoa só entrega um trecho de texto e pede para aplicar o tema, use a skill `slidesfy-apply-theme`, que converte aquele texto sem planejar a aula inteira.

## Leitura prévia

| Tarefa | Onde ler |
| --- | --- |
| Formato da pasta, do `slidesfy.toml` e do Markdown | [references/esquema.md](references/esquema.md) e `slidesfy --skill slides` |
| Escolher o tema | a tabela de [Passo 2](#2-escolher-o-tema), `slidesfy themes` e `slidesfy --skill themes` |
| Layouts e campos do tema escolhido | a skill `slidesfy-theme-<tema>` ou `slidesfy themes <tema>` |
| Montar a sequência e dividir em partes | [references/roteiro.md](references/roteiro.md) |
| Escrever títulos, itens e a fala | [references/escrita.md](references/escrita.md) |
| Diagnosticar, rodar e entregar | [references/conferencia.md](references/conferencia.md) |

Com o servidor MCP do Slidesfy configurado, as tools `themes_list`, `theme_show` e `slides_doctor` dão o catálogo, a estrutura de um tema e o diagnóstico sem sair da conversa.

## Regras

1. **Só conteúdo na pasta do curso.** Nada de HTML, CSS, cor ou tamanho de fonte no Markdown. O que nenhum layout cobre vira pedido de layout novo, pela skill `slidesfy-layout`.
2. **A estrutura é a do tema.** Use só os layouts e os campos da skill do tema do slide. Campo de outro tema é ignorado e o doctor avisa.
3. **O texto vem da fonte.** História, número, citação e nome saem do material recebido. Não invente caso, cifra, depoimento nem experiência de quem vai apresentar.
4. **Um slide, uma ideia.** Não há limite de texto, mas o texto longo é reduzido até caber e perde leitura. Divida o slide em vez de apertar.
5. **Toda apresentação tem partes.** Marque o começo de cada bloco com o campo `parte`. A trilha e a linha do tempo do painel dependem disso.
6. **Todo slide tem `fala`.** A nota diz ao apresentador o que fazer naquele slide, em uma a três frases.
7. **A área da câmera fica livre.** Os temas já reservam o canto inferior (direito por padrão). Não tente posicionar texto ali.
8. **O doctor aprova a estrutura.** A apresentação só está pronta com `slidesfy doctor` sem falhas e a conferência na tela feita.
9. **Regras do projeto valem junto.** Em um repositório com regras editoriais próprias, como o Hub da Promovaweb, aplique também essas regras ao texto dos slides.

## Passos

### 1. Entender o pedido

Levante pelo material e pelo pedido: o assunto, o público, a duração, onde será apresentado (sala, palco, vídeo gravado, transmissão), o objetivo (ensinar, vender, alinhar, inspirar) e a ação esperada do público no fim. Pergunte só o que o material não responde e que muda o roteiro ou o tema.

### 2. Escolher o tema

| Situação | Tema |
| --- | --- |
| Aula da Promovaweb, sala clara, material que vira PDF | `default` |
| Palco, sala escura, vídeo com o apresentador sobreposto | `dark` |
| Aula com clima de quadro, oficina, iniciantes | `chalkboard` |
| Palestra de ideias, relatório com números, texto corrido | `editorial` |
| Programação, DevOps, comandos e configuração | `technical` |
| Venda de plano, curso ou serviço; proposta para cliente | `pitch` |
| Fala curta, com a voz carregando o conteúdo | `minimal` |
| Projetor ou tela em 4:3, treinamento presencial | `classic` |
| Abertura de evento, vinheta, peça para rede social em 4:3 | `poster` |

Uma apresentação pode misturar temas quando um trecho pede outra estrutura, como um bloco de código no meio de uma aula: o slide recebe `tema: technical` e segue a estrutura do técnico. Registre o tema principal no `slidesfy.toml` ou no cabeçalho da apresentação e diga o motivo na entrega.

### 3. Carregar a skill do tema

Carregue `slidesfy-theme-<tema>` para cada tema usado. Ela traz cada layout, os campos obrigatórios, um exemplo pronto e o roteiro típico do tema.

### 4. Montar o roteiro

Siga [references/roteiro.md](references/roteiro.md) e o roteiro da skill do tema. Defina de três a cinco partes, o que cada uma entrega e a ordem. Mostre o roteiro em tabela antes de escrever quando a apresentação for nova ou o objetivo ainda não estiver claro.

### 5. Escrever os arquivos

Crie a pasta da apresentação e o Markdown no formato de [references/esquema.md](references/esquema.md), com os layouts da skill do tema e a escrita de [references/escrita.md](references/escrita.md). Em uma coleção nova, crie o `slidesfy.toml` com título, descrição, cor de destaque, tema, duração e o canto da câmera.

Para converter um Markdown existente, siga a seção "Converter um Markdown para este tema" da skill do tema: uma ideia por slide, layout escolhido pela função da ideia, texto copiado da origem e a `fala` com o que fica fora da tela.

### 6. Diagnosticar e conferir

Siga [references/conferencia.md](references/conferencia.md): rode `slidesfy doctor` na pasta, corrija cada falha, suba `slidesfy serve` e passe pelos slides na tela de impressão e no painel.

## Marcos

- Tema escolhido pelo uso, com a skill do tema carregada.
- Roteiro em partes aceito ou coerente com o pedido.
- `slidesfy doctor` sem falhas, com os avisos explicados.
- Todos os slides com `fala`.
- Conferência na tela feita, sem texto reduzido demais.

## Saída

Ao terminar, informe em poucas linhas:

- a pasta criada ou alterada e o número de slides de cada apresentação;
- o tema (ou os temas) e o motivo;
- as partes de cada apresentação;
- o resultado do `slidesfy doctor`;
- o comando para abrir o painel do apresentador;
- o que ficou sem fonte no material e precisa de confirmação.
