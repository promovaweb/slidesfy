---
name: slidesfy
description: Cria, converte, revisa e apresenta slides no Slidesfy, o framework de slides da Promovaweb (binário slidesfy, em Bun e React). Use quando a pessoa pedir slides, apresentação, deck, aula em slides, material para apresentar um curso, um encontro, uma palestra ou uma reunião, quando pedir para transformar um roteiro, um capítulo ou um texto em slides, quando pedir slides para comentar uma notícia ou uma página da web, ou quando citar Slidesfy, slidesfy.json, slidesfy doctor, slidesfy serve, slidesfy templates ou _templates. Cobre a raiz de projetos e os templates, a escolha do tema, o roteiro em partes, a escrita do slidesfy.json com um objeto por slide, a nota de fala, os layouts de página e captura, o diagnóstico e a conferência na tela.
---

# Slidesfy

Esta skill transforma um material (capítulo, roteiro, transcrição, pauta, texto solto) em uma apresentação do Slidesfy. O agente escreve só conteúdo, no `slidesfy.json` do projeto: configurações no topo e um objeto por slide em `slides`. O layout, as cores e o movimento vêm do tema.

Cada tema tem estrutura própria: layouts e campos diferentes. Por isso, depois de escolher o tema, carregue a skill `slidesfy-theme-<tema>` e escreva os slides com os layouts e campos dela.

Quando a pessoa só entrega um trecho de texto e pede para aplicar o tema, use a skill `slidesfy-apply-theme`, que converte aquele texto sem planejar a aula inteira.

## Leitura prévia

| Tarefa | Onde ler |
| --- | --- |
| Formato do `slidesfy.json`, da mídia e da marca | [references/esquema.md](references/esquema.md), `slidesfy --skill slides` e `slidesfy schema` |
| Escolher o tema | a tabela de [Passo 2](#2-escolher-o-tema), `slidesfy themes` e `slidesfy --skill themes` |
| Layouts e campos do tema escolhido | a skill `slidesfy-theme-<tema>` ou `slidesfy themes <tema>` |
| Montar a sequência e dividir em partes | [references/roteiro.md](references/roteiro.md) |
| Escrever títulos, itens e a fala | [references/escrita.md](references/escrita.md) |
| Diagnosticar, rodar e entregar | [references/conferencia.md](references/conferencia.md) |

Com o servidor MCP do Slidesfy configurado, as tools `themes_list`, `theme_show` e `slides_doctor` dão o catálogo, a estrutura de um tema e o diagnóstico sem sair da conversa.

## Regras

1. **Só conteúdo na pasta do curso.** Nada de HTML, CSS, cor ou tamanho de fonte nos campos. O que nenhum layout cobre vira pedido de layout novo, pela skill `slidesfy-layout`.
2. **A estrutura é a do tema.** Use só os layouts e os campos da skill do tema do slide. Campo de outro tema é ignorado e o doctor avisa.
3. **O texto vem da fonte.** História, número, citação e nome saem do material recebido. Não invente caso, cifra, depoimento nem experiência atribuída ao apresentador.
4. **Um slide, uma ideia.** Não há limite de texto, mas o texto longo é reduzido até caber e perde leitura. Divida o slide em vez de apertar.
5. **Toda apresentação tem partes.** Marque o começo de cada parte com o campo `parte`. A trilha e a linha do tempo do painel dependem disso.
6. **Todo slide tem `fala`.** A nota diz ao apresentador o que fazer naquele slide, em uma a três frases.
7. **Área da câmera.** Em 16:9, reserve o canto inferior para a câmera (direito por padrão). Em 6:5, o slide usa a tela inteira. Escolha a proporção do projeto no painel ou em `proporcao` no `slidesfy.json`.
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
| Aulas e treinamentos presenciais | `classic` |
| Abertura de evento, vinheta, peça para rede social em 6:5 | `poster` |
| Vídeo de changelog de uma versão: logo, versão, data, canal e breaking changes | `changelog` |

Uma apresentação pode misturar temas quando um trecho pede outra estrutura, como um bloco de código no meio de uma aula. O slide recebe `"tema": "technical"` e segue a estrutura do technical. Registre o tema principal no topo do `slidesfy.json` e diga o motivo na entrega.

### 3. Carregar a skill do tema

Carregue `slidesfy-theme-<tema>` para cada tema usado. Ela traz cada layout, os campos obrigatórios, um exemplo pronto e o roteiro típico do tema.

### 4. Montar o roteiro

Siga [references/roteiro.md](references/roteiro.md) e o roteiro da skill do tema. Defina de três a cinco partes, o que cada uma entrega e a ordem. Mostre o roteiro em tabela antes de escrever quando a apresentação for nova ou o objetivo ainda não estiver claro.

### 5. Escrever os arquivos

Sem projeto, crie um a partir de um template quando a raiz tiver um que sirva (veja "Raiz e templates" abaixo), ou rode `slidesfy init <pasta> --theme <tema>`. Comece pelo `modelo.json` da skill do tema, que traz todos os layouts e opções, e escreva o `slidesfy.json` no formato de [references/esquema.md](references/esquema.md), com os layouts da skill do tema e a escrita de [references/escrita.md](references/escrita.md). Preencha título, etiqueta, tema, duração, câmera e, quando houver, a marca.

Para transformar um texto pronto em slides, siga a seção "Converter um texto para este tema" da skill do tema, ou use a skill `slidesfy-apply-theme` quando a pessoa só entregou um trecho.

#### Raiz e templates

A raiz é a pasta onde o comando roda. Cada subpasta com `slidesfy.json` é um projeto, e `_templates/` guarda os templates da raiz, um por subpasta, cada um com `slidesfy.json` e os arquivos que usa. Toda pasta que começa com `_` fica fora da biblioteca. Os templates nativos, um por tema, vêm com o binário.

1. Rode `slidesfy templates` (ou a tool MCP `templates_list`) para ver os templates da raiz e os nativos, com origem, tema, proporção e slides. Com o mesmo nome, o da raiz ganha, e a listagem marca o nativo como encoberto.
2. Confira um deles com `slidesfy templates <nome>` (ou `template_show`).
3. Crie o projeto com `slidesfy init <pasta> --template <nome>`. O comando copia o template inteiro e troca só o `titulo`. Fora da raiz, acrescente `--root <raiz>`. `--template` e `--theme` não andam juntos.
4. Troque o conteúdo dos slides pelo material e mantenha a estrutura do template. Um template nativo cita arquivos de mídia de exemplo: coloque os arquivos da pessoa ou tire os campos, até o `doctor` passar.

Todo projeto novo nasce com `assets/brand`, `assets/images`, `assets/videos`, `assets/audio`, `assets/pages`, `roteiro/`, `gravacao/` e `export/`. Para guardar uma apresentação como modelo da raiz, copie a pasta dela para `_templates/<nome>/`.

#### Notícia e página da web no slide

Para comentar uma notícia, use os layouts universais `pagina` e `captura`, que valem em qualquer tema e ocupam o slide inteiro, sem título, rodapé nem marca do tema.

- `pagina` mostra a página ao vivo: `"pagina": "https://site.com/noticia"`, um HTML do projeto em `assets/pages/` ou um objeto com `src`, `zoom` e `legenda`. Ela carrega só na janela do público; no painel aparece um cartão com o endereço.
- `captura` mostra a captura de tela inteira da página, uma imagem alta na largura do slide, que rola na vertical. A rolagem feita no painel aparece no público.
- Preencha `fonte` com o endereço da notícia: ele aparece no painel.
- Muitos sites de notícia proíbem ser embutidos. Sempre que tiver a captura, coloque-a também no campo `captura` do slide `pagina`: o slide mostra a imagem quando o site recusa ou não responde. O `doctor` avisa esses casos com `page-blocks-embedding` e `page-unreachable`.

```json
{ "layout": "pagina", "pagina": "https://site.com/noticia", "captura": "noticia.png", "fonte": "https://site.com/noticia", "fala": "Comente a manchete." }
{ "layout": "captura", "captura": { "src": "noticia.png", "alt": "Página da notícia" }, "fonte": "https://site.com/noticia", "fala": "Desça até o gráfico." }
```

#### Customizar cores e fontes no projeto

Declare logos e cores de marca em `marca`. Para a paleta, use `estilo.cores` com os nomes semânticos do tema, como `fundo`, `superficie`, `titulo`, `texto`, `acento`, `sucesso`, `aviso` e `perigo`. O vocabulário é igual em todos os temas. Consulte a tabela na seção "Como customizar este tema" da skill correspondente.

Em `estilo.fontes`, use os papéis `titulo`, `texto` e `mono`. Registre arquivos locais ou URLs em `estilo.fontes.arquivos` com `familia`, `src` e `peso`. Para uma mudança em um tema específico, use `estilo.temas.<tema>`.

A prioridade começa nos padrões do tema, passa por `marca.cores` e `acento`, depois por `estilo.cores` e `estilo.fontes`. `estilo.temas.<tema>` tem prioridade para os papéis que declara. Preserve o estilo existente sempre que o pedido tratar apenas do conteúdo.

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
