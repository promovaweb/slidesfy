# Guia de slides do Slidesfy

Este guia define o padrão dos slides da Promovaweb no [Slidesfy](README.md). Ele serve ao autor que escreve um `conteudo.md` e ao agente que altera o layout no framework. O texto de cada slide fica no Markdown da aula. O layout fica em `slidesfy/src/app/Slide.tsx` e em `slidesfy/src/app/tema.css`.

## Como escrever o conteúdo

O formato completo dos arquivos, com os campos obrigatórios de cada tipo, está no [esquema do conteúdo](ESQUEMA.md). Esta seção resume o essencial.

O título `# Etiqueta NN · Título` abre o arquivo. A etiqueta, como `Encontro 01` ou `Aula 03`, aparece na capa e no alto de cada slide. Cada `## Slide NN.MM · tipo` vira um slide, na ordem do arquivo. O tipo escolhe o layout. Os campos em negrito trazem o texto.

| Campo | Onde vale | Função |
| --- | --- | --- |
| **Título** | todos, menos `citacao` e `numero` | Frase principal do slide |
| **Apoio** | `capa`, `parte`, `ideia`, `proximo`, `convite` | Frase abaixo do título |
| **Fala** | todos | Nota do apresentador. Aparece só no painel e na impressão com notas |
| **Rótulo** | todos os tipos com etiqueta | Troca a etiqueta padrão do tipo |
| **Itens** | listas e `caminho` | Lista de frases, uma por subitem |
| **Início** | `caminho` | Primeiro número da lista |
| **Link** | `convite` | Endereço mostrado em destaque |

Escreva frases curtas. Um título ocupa até três linhas. Uma lista tem até cinco itens. Um slide de perguntas tem até quatro. Quando o texto não cabe, divida o slide em dois.

## Partes e trilha

A trilha no alto mostra ao público a relação entre os slides. Um slide do tipo `parte` abre uma parte. Os slides seguintes pertencem a ela até a próxima abertura. O título desse slide vira o nome da parte na trilha, por isso ele tem poucas palavras.

Uma apresentação sem slides do tipo `parte` usa a tabela `[partes_por_tipo]` do `slidesfy.toml`, que dá uma parte a cada tipo de slide. No painel, os slides aparecem agrupados pelas mesmas partes.

## Tipos de slide

| Tipo | Fundo | Composição |
| --- | --- | --- |
| `capa` | Petróleo | Etiqueta da apresentação em cor de destaque, título em Display branco, apoio em turquesa e círculo turquesa cortado no canto direito. |
| `parte` | Fundo profundo | Rótulo `PARTE N DE TOTAL` em turquesa, título em Display branco e uma frase de apoio que liga os slides seguintes. |
| `citacao` | Fundo profundo | Aspas grandes em turquesa, citação em branco e a fonte em rótulo turquesa. O campo **Fonte** traz a obra e o trecho, separados por vírgula. |
| `ideia` | Claro | Linha turquesa, título em petróleo e apoio abaixo. |
| `historia` | Claro | Duas colunas. À esquerda, rótulo e título. À direita, um cartão branco com a cena em cima e a lição embaixo, depois do rótulo `O QUE ELA MOSTRA`. |
| `numero` | Fundo profundo | Número em Display turquesa à esquerda e legenda em branco à direita, alinhada pela base. |
| `comparacao` | Claro | Título e dois cartões lado a lado. O da esquerda é branco com borda, o da direita é petróleo. Cada lado traz um nome e uma frase. |
| `pratica` | Claro | Rótulo em cor de destaque, título e itens numerados. |
| `aplicativo` | Claro | Faixa vertical turquesa na borda esquerda, rótulo, título e itens com marcador turquesa. |
| `software-house` | Claro | Mesma estrutura do `aplicativo`, com a faixa e os marcadores em petróleo. |
| `plano` | Claro | Rótulo em cor de destaque, título e até cinco itens. O slide não traz o preço do plano. |
| `perguntas` | Branco | Rótulo, título e perguntas com números grandes em cor de destaque. |
| `caminho` | Claro | Rótulo, título e uma grade de duas colunas com até oito itens numerados. |
| `proximo` | Petróleo | Rótulo em turquesa, título em branco e apoio em turquesa claro. |
| `convite` | Petróleo | Mesma composição do `proximo`, com o endereço do campo **Link** em uma pílula turquesa. |

Nos tipos `pratica`, `aplicativo`, `software-house`, `plano` e `perguntas`, os itens entram um por vez a cada avanço. Nos demais, o conteúdo aparece junto.

## Sistema visual

Cada slide é desenhado em 1920 × 1080 e escalado para a janela. A aparência é de material editorial claro, com espaço em branco, títulos grandes e uma cor de destaque por slide.

### Cores

| Função | Cor | Onde entra |
| --- | --- | --- |
| Fundo claro | `#F2F8F9` | fundo padrão |
| Superfície | `#FFFFFF` | cartões e slide de perguntas |
| Petróleo | `#003E51` | títulos, texto forte e fundos de capa e fechamento |
| Fundo profundo | `#00161E` | citação, número e abertura de parte |
| Turquesa | `#01E3C4` | linhas, marcadores e destaques sobre fundo escuro |
| Turquesa escuro | `#15626A` | rótulos sobre fundo claro e cor de destaque padrão |
| Destaque da coleção | chave `acento` do `slidesfy.toml` | etiqueta da apresentação, número do slide e um detalhe por slide |
| Texto secundário | `#3D5A66` | apoio, cena e legendas sobre fundo claro |
| Borda | `#B9EEE8` | contornos de cartão e divisores |

A cor de destaque ocupa pouca área e não pinta fundos inteiros. Não use gradiente multicolorido, sombra pesada, brilho neon nem fundo preto puro.

### Tipografia

| Nível | Fonte | Tamanho em 1920 × 1080 | Uso |
| --- | --- | --- | --- |
| Display | Manrope 800 | 112 a 150 px | capa, abertura de parte e número |
| Título | Manrope 800 | 60 a 96 px | título dos demais slides |
| Citação | Manrope 600 | 56 a 68 px | passagem citada |
| Apoio | Inter 400 | 38 a 44 px | apoio, cena, lição e legenda |
| Item | Inter 500 | 34 a 38 px | itens e perguntas |
| Rótulo | Inter 600, maiúsculas com espaçamento | 22 a 24 px | etiquetas e trilha |

O tamanho do título diminui conforme o número de caracteres, pela função `porTamanho` do componente. O texto fica alinhado à esquerda. Nenhum texto projetado fica abaixo de 30 px, com exceção da trilha e do rodapé.

### Grade e elementos fixos

As margens são de 120 px nas laterais. Todo slide, exceto a capa, o próximo e o convite, tem três elementos fixos:

- no alto, a etiqueta da apresentação em cor de destaque, seguida da trilha de partes, com a parte atual em petróleo e sublinhada em turquesa;
- embaixo à esquerda, o logo da Promovaweb com 28 px de altura;
- embaixo à direita, o número do slide no formato `MM / total`.

Uma linha turquesa de 6 px, com 96 px de largura, antecede o título nos slides de desenvolvimento. Os slides escuros usam um círculo grande cortado pela borda. Não use ícones decorativos, ilustrações genéricas nem fotografias de banco de imagem.

## Temas

O Slidesfy traz três temas: `padrao`, `escuro` e `lousa`. As tabelas de cores e de tipografia acima descrevem o tema `padrao`. Um tema troca só os valores das variáveis do bloco `.tema` em `tema.css`: fundos, cores de texto, formas, fontes e a escala dos títulos. O layout de cada tipo de slide é o mesmo nos três.

O tema `escuro` leva todos os slides para o fundo profundo e inverte o cartão de destaque da comparação para turquesa. O tema `lousa` usa as fontes Caveat Brush nos títulos e Patrick Hand no texto, guardadas em `slidesfy/src/app/fontes/` com a licença OFL. Ele desenha cartões, linhas e formas como traço de giz. Na lousa, a cor de destaque da coleção dá lugar ao giz amarelo.

Um tema novo entra como um bloco `.tema-nome` em `tema.css`, na lista `temas` de `slidesfy/src/conteudo.ts` e no seletor do painel. Confira os slides de todas as apresentações na tela de impressão com `?tema=nome`.

## Movimento

A janela do público tem movimento em toda troca de slide. O slide que sai desliza e some para o lado, enquanto o novo chega pelo lado oposto. A direção inverte ao voltar. Dentro do slide, os elementos entram em sequência: a linha se desenha, o título sobe, os cartões chegam pelas laterais, o número salta e as formas crescem e seguem flutuando devagar. Os itens de lista entram um por vez a cada avanço.

O painel do apresentador e as miniaturas ficam parados, para a leitura. Com a preferência `prefers-reduced-motion` ativa, a janela do público troca de slide sem animação.

## Como alterar o layout

1. Altere o componente em `slidesfy/src/app/Slide.tsx` e os estilos em `slidesfy/src/app/tema.css`. Um tipo novo entra no `switch` do componente e, quando tiver etiqueta, em `rotulosPadrao` de `slidesfy/src/conteudo.ts`.
2. Rode `npm run slidesfy:test`.
3. Abra `/a/<pasta>/imprimir` de cada apresentação afetada e confira que nenhum texto sai da área do slide nem encosta no rodapé.
4. Olhe a janela do público nos tipos alterados, com e sem movimento reduzido.
5. Registre o tipo novo neste guia.

## O que não fazer

- Não coloque layout, cor ou tamanho de fonte no `conteudo.md`.
- Não crie uma cópia do tema dentro da pasta de um curso.
- Não carregue fonte, script ou imagem de endereço externo.
- Não use a cor de destaque como fundo de slide nem como cor de parágrafo.
- Não mostre a **Fala** na janela do público.

## Referências da marca

A marca está documentada em `brand/README.md` e o sistema de cards em `CARDS.md`. Em caso de divergência sobre cor, logo ou fonte, vale o manual da marca.
