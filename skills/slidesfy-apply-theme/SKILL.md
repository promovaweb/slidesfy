---
name: slidesfy-apply-theme
description: Aplica um tema do Slidesfy a um texto que a pessoa enviou e devolve esse texto como slides, sem mexer no resto do projeto. Use quando a pessoa colar ou indicar um trecho (roteiro, parágrafos, tópicos, transcrição, anotações) e pedir para "colocar no tema", "transformar em slides", "aplicar o tema", "passar para o Slidesfy" ou "fazer os slides disso". O tema vem do pedido ou do slidesfy.json do projeto. Não use para planejar uma aula inteira a partir de um material longo (skill slidesfy), nem para criar tema (slidesfy-theme) ou layout (slidesfy-layout).
---

# Slidesfy: aplicar o tema a um texto

A pessoa entrega um texto e quer ver esse texto nos slides de um tema. O trabalho é de conversão: o conteúdo é o dela, a estrutura é a do tema. Nada além do texto recebido entra nos slides. Nada fora dos slides muda no projeto.

## Leitura prévia

| O que | Onde |
| --- | --- |
| Formato do `slidesfy.json` e chaves gerais | [../slidesfy/references/esquema.md](../slidesfy/references/esquema.md) |
| Layouts e campos do tema | a skill `slidesfy-theme-<tema>` ou `slidesfy themes <tema>` |
| Títulos, itens e fala | [../slidesfy/references/escrita.md](../slidesfy/references/escrita.md) |

## Regras

1. **Só o texto enviado.** Cada frase dos slides sai do texto recebido. Pode encurtar, dividir e reordenar dentro do mesmo trecho; não pode acrescentar exemplo, número, história ou conclusão que o texto não traz.
2. **O tema manda na forma.** Use apenas os layouts e campos da skill do tema. Quando uma ideia não cabe em nenhum layout, use o layout mais próximo e diga isso na entrega; layout novo é outro pedido.
3. **Preserve a configuração.** Acrescente os slides em `slides`. Preserve `marca`, `acento`, `estilo`, os outros slides e os assets. Cores e fontes pertencem à configuração no topo do projeto. Use os campos de cada layout para conteúdo.
4. **O que não vai para a tela vai para a fala.** Explicações longas, ressalvas e transições do texto viram a `fala` do slide, com as palavras da pessoa.
5. **Mídia citada no texto.** Se o texto cita uma imagem ou vídeo, use o nome do arquivo num campo de imagem e confira se ele existe na pasta da apresentação ou em `assets/images`, `assets/videos` e `assets/audio`. Arquivo ausente vai para a lista de pendências da entrega; não invente nome.

## Passos

### 1. Descobrir o tema e o destino

- **Tema:** o do pedido; sem pedido, o `tema` do `slidesfy.json`; sem projeto, `default`. Ids antigos (`padrao`, `escuro`, `lousa`, `tecnico`, `minimo`, `classico`, `cartaz`) valem como `default`, `dark`, `chalkboard`, `technical`, `minimal`, `classic` e `poster`.
- **Destino:** a apresentação que a pessoa indicou. Sem indicação, use o `slidesfy.json` da pasta atual. Sem projeto, rode `slidesfy init <pasta> --theme <tema>` (ou `--template <nome>`, quando a raiz tiver um template para esse material; veja `slidesfy templates`) e troque os slides de exemplo do `slidesfy.json` criado pelo texto.
- **Acréscimo ou troca:** acrescentar slides a uma apresentação existente é o padrão. Substituir slides só quando a pessoa pedir.

### 2. Carregar a estrutura do tema

Carregue a skill `slidesfy-theme-<tema>`. Anote os layouts de abertura e de fecho, os de lista (campo com `passos`), os de texto livre (`corpo`), os de número, citação, comparação e imagem.

### 3. Cortar o texto em ideias

Leia o texto inteiro e marque as ideias, uma por slide:

| No texto | Vira |
| --- | --- |
| Título ou primeira frase que nomeia o assunto | layout de abertura do tema, quando o texto abre uma apresentação |
| Subtítulo ou mudança de assunto | campo `parte` no primeiro slide do trecho |
| Lista de passos, tópicos ou tarefas | layout de lista, um item por linha da lista |
| Número com o que ele mede | layout de número ou dado |
| Frase citada, com o nome do autor | layout de citação |
| Antes e depois, certo e errado | layout de comparação |
| Parágrafo de explicação | layout de texto ou corpo em Markdown, com a frase principal no título |
| Comando, código ou configuração | layout de código (no `technical`, ou `tema: technical` só nesse slide) |
| Chamada para ação, link ou próximo passo | layout de fecho |

Mantenha a ordem do texto. Um parágrafo que carrega duas ideias vira dois slides.

### 4. Escrever os slides

Escreva um objeto por slide no formato do esquema, com os campos obrigatórios do layout, `parte` no começo de cada trecho e `fala` em todos. Acrescente os objetos na lista `slides` do `slidesfy.json`, no ponto que a pessoa pediu ou no fim, e mantenha o JSON válido. Vídeo, post do X e áudio citados no texto entram pelos layouts universais `video`, `tweet` e `audio`. Notícia ou página da web citada entra pelo `pagina` (com `captura` de reserva quando houver a imagem) ou pelo `captura`, com `fonte` apontando o endereço.

### 5. Conferir

```bash
slidesfy doctor <pasta-do-projeto>
```

Corrija toda falha e todo aviso dos slides novos. Com o servidor rodando (`slidesfy serve`), abra `http://localhost:4321/imprimir` e confira que nenhum título ficou cortado ou reduzido demais; divida o slide que ficou apertado.

## Saída

Informe em poucas linhas: o tema usado e de onde ele veio (pedido, `slidesfy.json` ou padrão), o arquivo criado ou alterado, quantos slides entraram e em quantas partes, o layout de cada trecho do texto em uma tabela curta, as ideias que ficaram na `fala`, os arquivos de mídia ausentes e o resultado do doctor.
