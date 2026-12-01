# Esquema do conteúdo do Slidesfy

Este documento descreve o formato dos arquivos que o [Slidesfy](README.md) lê: a pasta de slides, o `slidesfy.toml` e o `conteudo.md`, com os campos de cada tipo de slide. As regras visuais de cada tipo estão no [guia de slides](GUIA.md). O leitor que aplica este esquema fica em `slidesfy/src/conteudo.ts`.

## Pasta de slides

```text
meu-curso/
├── slidesfy.toml       metadados da coleção, opcional
├── aula-01/
│   └── conteudo.md     uma apresentação
└── aula-02/
    └── conteudo.md
```

| Regra | Comportamento |
| --- | --- |
| Apresentação | Toda subpasta com um `conteudo.md` vira uma apresentação. |
| Identificador | O nome da subpasta, como `aula-01`. Ele aparece no endereço `/a/aula-01`. |
| Ordem | Alfabética, pelo nome da subpasta. Use números com zero à esquerda. |
| Pasta única | Uma pasta com um `conteudo.md` solto vale como uma apresentação. |
| Ignorados | Subpastas iniciadas por ponto e a pasta `node_modules`. |
| Última apresentação | Recebe a etiqueta de fechamento no slide do tipo `proximo`. |

## Arquivo `slidesfy.toml`

O arquivo fica na raiz da pasta de slides. Todas as chaves são opcionais.

| Chave | Tipo | Padrão | Função |
| --- | --- | --- | --- |
| `titulo` | texto | nome da pasta | Nome da coleção na biblioteca e no painel. |
| `descricao` | texto | vazio | Frase abaixo do título na biblioteca. |
| `acento` | cor em hexadecimal | `#15626A` | Cor de destaque: etiqueta da apresentação, número do slide e um detalhe por slide. |
| `tema` | `padrao`, `escuro` ou `lousa` | `padrao` | Tema inicial da coleção. Um valor fora da lista volta ao padrão. |
| `duracao_minutos` | número | `0` | Duração prevista de cada apresentação. Zero desliga a régua de ritmo do painel. |
| `porta` | número | `4321` | Porta do servidor. A opção `--porta` do comando tem prioridade. |
| `rotulo_do_fechamento` | texto | etiqueta do tipo `proximo` | Etiqueta do slide `proximo` na última apresentação da coleção. |
| `[rotulos]` | tabela de tipo para texto | ver abaixo | Etiqueta padrão de cada tipo de slide, mostrada acima do título. |
| `[partes_por_tipo]` | tabela de tipo para texto | vazia | Parte de cada tipo de slide nas apresentações sem slides do tipo `parte`. |

Etiquetas padrão, antes de qualquer troca em `[rotulos]`:

| Tipo | Etiqueta |
| --- | --- |
| `historia` | História |
| `pratica` | Prática |
| `aplicativo` | No aplicativo próprio |
| `software-house` | Na software house |
| `plano` | Plano |
| `perguntas` | Perguntas |
| `caminho` | O percurso |
| `proximo` | Próximo encontro |
| `convite` | Convite |

Exemplo completo:

```toml
titulo = "Promovaweb Founders"
descricao = "Um encontro para cada capítulo do guia."
acento = "#FF4A1C"
tema = "padrao"
duracao_minutos = 50
rotulo_do_fechamento = "Fechamento"

[rotulos]
pratica = "Prática do Founders"
perguntas = "Para o encontro"

[partes_por_tipo]
citacao = "O livro"
historia = "O comentário"
perguntas = "Para o encontro"
```

## Arquivo `conteudo.md`

O arquivo tem um título de nível 1 e uma seção de nível 2 para cada slide. Texto fora desse formato é ignorado pelo leitor e pode servir de anotação.

```markdown
# Aula 03 · Título da aula

## Slide 03.01 · capa

- **Título:** Título da aula
- **Apoio:** Uma frase de apoio.
- **Fala:** A nota que só o apresentador vê.

## Slide 03.02 · pratica

- **Título:** Três tarefas para a semana
- **Itens:**
  - Primeira tarefa
  - Segunda tarefa
- **Fala:** Peça uma resposta por tarefa.
```

### Título da apresentação

| Forma | Resultado |
| --- | --- |
| `# Aula 03 · Título da aula` | Etiqueta `Aula 03` e título `Título da aula`. |
| `# Título da aula` | Sem etiqueta. A capa e o alto dos slides mostram só a trilha de partes. |

A etiqueta é o trecho antes do ponto mediano e termina em número. O separador é o caractere `·`, com um espaço de cada lado. O leitor usa só o primeiro título de nível 1.

### Seção de slide

A linha `## Slide NN.MM · tipo` abre um slide.

| Trecho | Regra |
| --- | --- |
| `Slide` | Palavra fixa, com inicial maiúscula. |
| `NN.MM` | Identificador com dígitos e pontos, como `03.02`. Serve à leitura do arquivo. A ordem dos slides é a ordem das seções. |
| `tipo` | Um dos tipos da tabela abaixo, em minúsculas. Um tipo desconhecido aparece na tela com um aviso. |

### Campos

Cada campo é um item de lista com o nome em negrito seguido de dois-pontos.

| Forma | Leitura |
| --- | --- |
| `- **Campo:** texto` | Campo de texto. Ocupa uma linha. |
| `- **Campo:**` seguido de linhas `- item` com dois espaços de recuo | Campo de lista. Cada subitem é um texto de uma linha. |

O nome do campo leva acento e inicial maiúscula, como na tabela de cada tipo. Um campo que o tipo não usa é ignorado. O texto aparece como foi escrito: o Slidesfy não interpreta negrito, itálico, link nem código dentro de um campo.

Campos aceitos em todos os tipos:

| Campo | Forma | Função |
| --- | --- | --- |
| **Fala** | texto | Nota do apresentador. Aparece no painel e na impressão com `?notas`. Nunca vai à janela do público. |
| **Rótulo** | texto | Troca a etiqueta do tipo neste slide. Vale para os tipos que têm etiqueta. |

## Tipos de slide

### Abertura e estrutura

| Tipo | Campos obrigatórios | Campos opcionais | Observação |
| --- | --- | --- | --- |
| `capa` | **Título** | **Apoio** | Mostra a etiqueta da apresentação acima do título. Sem trilha e sem número do slide. |
| `parte` | **Título** | **Apoio** | Abre uma parte. O título vira o nome da parte na trilha e na linha do tempo. A etiqueta é `Parte N de total`, calculada. |
| `proximo` | **Título** | **Apoio**, **Rótulo** | Fecha a apresentação. Sem trilha e sem número do slide. |
| `convite` | **Título** | **Apoio**, **Link**, **Rótulo** | Igual ao `proximo`, com o **Link** em destaque. O endereço aparece como texto. |

### Conteúdo

| Tipo | Campos obrigatórios | Campos opcionais | Observação |
| --- | --- | --- | --- |
| `ideia` | **Título** | **Apoio** | Uma afirmação e uma frase de apoio. Sem etiqueta. |
| `citacao` | **Citação**, **Fonte** | nenhum | **Fonte** no formato `Obra, trecho`. A obra e o trecho aparecem separados. |
| `numero` | **Número**, **Legenda** | nenhum | **Número** aceita algarismos ou palavras, como `noventa dias`. |
| `historia` | **Título**, **Cena**, **Lição** | **Rótulo** | A lição aparece abaixo da etiqueta fixa `O que ela mostra`. |
| `comparacao` | **Título**, **Esquerda**, **Direita** | nenhum | **Esquerda** e **Direita** são listas de dois subitens: o nome do lado e a frase. |

### Listas

| Tipo | Campos obrigatórios | Campos opcionais | Marcador | Itens por avanço |
| --- | --- | --- | --- | --- |
| `pratica` | **Título**, **Itens** | **Rótulo** | Número | Um por vez |
| `aplicativo` | **Título**, **Itens** | **Rótulo** | Quadrado turquesa, com faixa lateral | Um por vez |
| `software-house` | **Título**, **Itens** | **Rótulo** | Quadrado petróleo, com faixa lateral | Um por vez |
| `plano` | **Título**, **Itens** | **Rótulo** | Quadrado na cor de destaque | Um por vez |
| `perguntas` | **Título**, **Itens** | **Rótulo** | Número grande | Um por vez |
| `caminho` | **Título**, **Itens** | **Início**, **Rótulo** | Número a partir de **Início** | Todos juntos |

No tipo `caminho`, o campo **Início** traz o primeiro número da lista. Sem ele, a lista começa em 1.

## Limites de texto

O layout foi conferido com estes volumes. Acima deles, divida o slide em dois.

| Elemento | Limite conferido |
| --- | --- |
| Título | 60 caracteres, em até três linhas |
| Apoio | 130 caracteres |
| Citação | 220 caracteres |
| Cena e lição | 150 caracteres cada |
| Legenda do número | 110 caracteres |
| Frase de cada lado da comparação | 80 caracteres |
| Itens de lista | 5 itens de até 70 caracteres |
| Perguntas | 4 perguntas de até 125 caracteres |
| Itens do `caminho` | 8 itens de até 60 caracteres |
| Nome de parte | 30 caracteres, com até 5 partes por apresentação |

## Partes

A apresentação é dividida em partes, mostradas na trilha do alto de cada slide e na linha do tempo do painel.

| Situação | Como as partes são definidas |
| --- | --- |
| A apresentação tem slides do tipo `parte` | Cada um abre uma parte. Os slides seguintes pertencem a ela até a próxima abertura. Os slides anteriores à primeira abertura ficam sem parte. |
| A apresentação não tem slides do tipo `parte` | Cada slide entra na parte que `[partes_por_tipo]` dá ao tipo dele. As partes aparecem na ordem do primeiro slide de cada uma. Um tipo sem entrada fica sem parte. |

No painel, os slides sem parte do começo aparecem no grupo `Abertura`. Os do fim aparecem no grupo `Fecho`.

## Avanço por itens

Nos tipos `pratica`, `aplicativo`, `software-house`, `plano` e `perguntas`, cada item do campo **Itens** entra na tela com um avanço. O slide seguinte só chega depois do último item. Ao voltar de um slide para o anterior, todos os itens dele aparecem.

## O que o formato ainda não cobre

- Imagem, vídeo e demonstração embutida.
- Bloco de código com realce de sintaxe.
- Tabela e gráfico.
- Texto corrido livre e colunas definidas pelo autor.
- Negrito, itálico, link e código dentro de um campo.
- Campo com mais de uma linha.
- Tema ou duração definidos por apresentação. Hoje os dois valem para a coleção inteira.
