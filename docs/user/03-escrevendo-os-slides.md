# O projeto em JSON

O projeto inteiro mora em um arquivo, o `slidesfy.json`, na pasta do projeto. O agente escreve o arquivo a partir do seu pedido; você revisa os slides na tela. Este capítulo mostra como o arquivo é organizado, para você saber o que pedir e onde cada coisa fica.

## A pasta do projeto

```text
meu-curso/
├── slidesfy.json
└── assets/
    ├── brand/      logos
    ├── images/     imagens
    └── videos/     vídeos
```

As imagens, os vídeos e os áudios ficam em `assets/`. O JSON cita cada arquivo pelo nome. Ao salvar o arquivo, as janelas abertas atualizam o slide.

## As configurações

O topo do `slidesfy.json` guarda as configurações do projeto. Todas são opcionais:

| Chave | Função |
| --- | --- |
| `titulo` e `descricao` | Título e frase da apresentação. |
| `etiqueta` | Etiqueta curta acima do título, como `Encontro 03`. |
| `tema` | Tema dos slides que não informam outro. O padrão é `default`. |
| `acento` | Cor de destaque, em hexadecimal. |
| `duracao_minutos` | Duração prevista. Liga a régua de ritmo do painel. |
| `camera` | Canto livre para a câmera: `"direita"`, `"esquerda"` ou `false`. |
| `rotulos` | Etiqueta de cada layout, acima do título. |
| `partes_por_layout` | Parte de cada layout, quando nenhum slide declara `parte`. |
| `marca` | Nome, logos e cores do projeto. |
| `estilo` | Paleta e fontes da apresentação ou de um tema específico. |

## A marca

O logo e as cores do projeto ficam em `marca`, com os arquivos em `assets/brand/`:

```json
"marca": {
  "nome": "Minha escola",
  "logo": "assets/brand/logo.png",
  "logo_escuro": "assets/brand/logo-dark.png",
  "cores": { "primaria": "#3B1F6B", "destaque": "#FF7A59" }
}
```

## O estilo

Use `estilo.cores` para trocar papéis como `fundo` e `titulo` na apresentação inteira. Em `estilo.fontes`, indique as famílias de `titulo`, `texto` e `mono`. Para mudar somente os slides de um tema, use `estilo.temas.<tema>`. A lista de cores e os exemplos de fontes locais e por URL ficam no [guia de customização](09-customizando.md).

## Os slides

Os slides ficam na lista `slides`, na ordem da apresentação. Cada slide tem um `layout`, os campos desse layout e as chaves gerais:

```json
{
  "layout": "pratica",
  "parte": "O primeiro passo",
  "titulo": "Três tarefas para a semana",
  "itens": ["Escreva o problema", "Reserve duas horas por dia", "Mostre a ideia a dois clientes"],
  "fala": "Peça que cada um escreva o dia da primeira tarefa."
}
```

| Chave | Função |
| --- | --- |
| `layout` | Layout do tema que desenha o slide. Obrigatória. |
| `tema` | Tema do slide, quando ele foge do tema do projeto. |
| `fala` | Nota do apresentador, vista só no painel. |
| `parte` | Abre uma parte da apresentação com este nome. |
| `rotulo` | Troca a etiqueta do layout neste slide. |
| `corpo` | Texto em Markdown, nos layouts de texto livre. |
| `audio` | Áudio reproduzido quando o slide entra. |
| `anotacoes` | O que você desenhou no painel, salvo pelo Slidesfy. |

Os outros campos dependem do layout e do tema. Cada tema tem a sua lista, em `slidesfy themes <tema>`, e a skill de cada tema traz um modelo com todas as opções.

## Imagens, vídeos e áudios

Todo campo de mídia aceita o nome de um arquivo, uma URL ou um objeto com informações:

```json
"imagem": { "src": "tela.png", "alt": "Painel do sistema", "legenda": "A primeira versão", "credito": "Promovaweb" }
```

O Slidesfy procura o arquivo na raiz do projeto, em `assets/images/` e em `assets/videos/`. Um vídeo num campo de imagem roda mudo e em repetição; `"som": true` liga o som.

Para mídia ocupando a tela, há quatro layouts que valem em qualquer tema:

| Layout | O que mostra |
| --- | --- |
| `video` | Vídeo em tela cheia: arquivo do projeto ou link do YouTube. |
| `tweet` | Um post do X no centro da tela, sobre fundo preto com movimento discreto. |
| `audio` | Um áudio com título, sobre fundo escuro. |
| `lousa` | Um quadro para desenhar durante a aula. |

## Tamanho do texto

Não há limite de slides nem de texto. Quando o conteúdo não cabe, o Slidesfy diminui o tamanho até caber, sem invadir a área da câmera. Texto muito reduzido fica difícil de ler no fundo da sala. Quando um slide fica pequeno demais, peça ao agente para dividir em dois.

## Conferir o arquivo

`slidesfy doctor` aponta JSON inválido, layout que o tema não tem, campo obrigatório faltando e arquivo de mídia ausente. `slidesfy schema` imprime o JSON Schema do arquivo, que o agente usa para validar o que escreve.
