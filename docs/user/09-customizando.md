# Customizando cores, fontes e marca

Você muda a aparência da apresentação no topo do `slidesfy.json`. Comece por uma cor de fundo e uma cor de título. Abra `/imprimir` para conferir as outras páginas antes de trocar a paleta inteira.

## Marca, destaque e câmera

Use `marca.nome` para o nome da marca. `marca.logo` recebe o logo para fundos claros. `marca.logo_escuro` recebe o logo para fundos escuros. Quando só há um arquivo, o Slidesfy usa `logo` nos dois casos. Os arquivos ficam em `assets/brand/` ou em uma URL. Sem marca configurada, os temas changelog mostram o logo padrão da Promovaweb no rodapé. Os demais deixam a área do logo vazia.

`marca.cores` aceita cinco papéis em hexadecimal. Use `primaria` para títulos e formas de marca, `profunda` para fundos escuros, `destaque` para links e realces, `destaque_escuro` para realces de contraste e `fundo` para o fundo claro. O tema decide quais papéis de marca usa. Use `acento` para trocar o destaque dos layouts que leem essa chave, como a etiqueta de um encontro no tema default.

`camera` aceita `"esquerda"`, `"direita"` ou `false`. Em slides 16:9, essa chave define o canto reservado à câmera. Em 6:5, o slide usa a tela inteira. Para trocar uma etiqueta em todos os slides do mesmo layout, use `rotulos`. Para fazê-lo só em um slide, use `rotulo` naquele slide.

## Cores e fontes da apresentação

Em `estilo.cores`, use nomes como `fundo`, `titulo` e `acento` sem o prefixo `--`. Você pode usar hexadecimal, um nome CSS como `navy` ou uma função como `rgb()` e `hsl()`. O tema conserva o padrão de cada papel que você deixa de fora. Uma capa de fundo escuro pode usar `fundo-inverso`. Para saber o papel usado na capa do seu tema, abra o README dele em `themes/<tema>/` ou a skill `slidesfy-theme-<tema>`.

Em `estilo.fontes`, informe uma família por papel. `titulo` cobre os títulos, `texto` cobre corpo e legendas e `mono` cobre código e outros elementos monoespaçados. Você pode escolher fontes do sistema ou registrar arquivos em `estilo.fontes.arquivos`.

Se a fonte está no projeto, ponha o arquivo em `assets/fonts/` e passe o caminho em `src`. Para uma fonte hospedada, passe a URL HTTP(S) do arquivo. A hospedagem precisa permitir que o navegador carregue a fonte. Em cada registro, use o mesmo nome em `familia` e no papel que usa a fonte. `peso` é texto de `"1"` a `"1000"` e vale `"400"` por padrão. Para uma fonte estática, declare um arquivo por peso. Para uma fonte variável, informe um intervalo como `"400 800"`.

### Ordem de prioridade

1. Entram os padrões do tema.
2. Aplicam-se os papéis de `marca.cores` que o tema já aceita.
3. O `acento` legado troca o destaque nos layouts que usam essa configuração.
4. `estilo.cores` e `estilo.fontes` trocam os papéis na apresentação inteira.
5. `estilo.temas.<tema>` tem prioridade entre as configurações do projeto para os papéis que declara.

## Uma aula com a marca da escola

Copie o projeto abaixo para `slidesfy.json` e salve os dois logos nos caminhos indicados. O slide de abertura usa `fundo-inverso`. O slide `ideia` usa `fundo` e recebe a etiqueta Exercício.

```json
{
  "titulo": "Oficina de fotografia",
  "tema": "default",
  "acento": "#785116",
  "camera": "esquerda",
  "marca": {
    "nome": "Escola de Fotografia",
    "logo": "assets/brand/claro.png",
    "logo_escuro": "assets/brand/escuro.png",
    "cores": {
      "primaria": "#392523",
      "destaque": "#FFC857"
    }
  },
  "rotulos": {
    "ideia": "Exercício"
  },
  "estilo": {
    "cores": {
      "fundo": "#FFF6E8",
      "titulo": "#392523",
      "acento": "#854106",
      "fundo-inverso": "#392523",
      "titulo-inverso": "#FFF6E8"
    },
    "fontes": {
      "titulo": "Georgia",
      "texto": "Inter",
      "mono": "monospace"
    }
  },
  "slides": [
    {
      "layout": "capa",
      "titulo": "Fotografe com luz de janela",
      "apoio": "Aula prática",
      "fala": "Mostre a janela da sala."
    },
    {
      "layout": "ideia",
      "titulo": "Mude a posição da câmera",
      "apoio": "O fundo muda quando você vira para a janela.",
      "fala": "Peça que cada pessoa tire duas fotos."
    }
  ]
}
```

## Um tema de changelog dentro da aula

Use `estilo.temas.changelog` quando quiser mudar a aparência dos slides de release e conservar os ajustes gerais no restante da aula. Neste projeto, a capa da release usa um fundo azul escuro e o selo beta fica âmbar. Substitua a URL de exemplo pelo endereço da fonte que você hospeda e copie os arquivos Poppins para a pasta indicada.

```json
{
  "titulo": "Oficina e novidades do aplicativo",
  "tema": "default",
  "camera": false,
  "estilo": {
    "cores": {
      "fundo": "#F5EEE6",
      "titulo": "#302A28"
    },
    "fontes": {
      "titulo": "Georgia",
      "texto": "Inter",
      "arquivos": [
        {
          "familia": "Poppins",
          "src": "assets/fonts/poppins-regular.woff2",
          "peso": "400"
        },
        {
          "familia": "Poppins",
          "src": "assets/fonts/poppins-bold.woff2",
          "peso": "700"
        },
        {
          "familia": "JetBrains Mono",
          "src": "https://fontes.exemplo.com/jetbrains-mono.woff2",
          "peso": "100 800"
        }
      ]
    },
    "temas": {
      "changelog": {
        "cores": {
          "fundo": "#17203A",
          "titulo": "#F5EEE6",
          "aviso": "#F59E0B"
        },
        "fontes": {
          "titulo": "Poppins",
          "mono": "JetBrains Mono"
        }
      }
    }
  },
  "slides": [
    {
      "layout": "ideia",
      "titulo": "Reveja as fotos",
      "fala": "Retome o exercício da aula."
    },
    {
      "tema": "changelog",
      "layout": "release",
      "sistema": "Álbum",
      "versao": "2.1.0",
      "data": "2026-12-02",
      "canal": "beta",
      "fala": "Apresente a versão do aplicativo."
    }
  ]
}
```

## Todos os papéis de cor

| Cor | Papel no slide |
| --- | --- |
| `fundo` | Fundo principal do slide. |
| `fundo-inverso` | Fundo das variações de alto contraste, como capas escuras. |
| `fundo-profundo` | Fundo mais escuro, como em citações e aberturas de parte. |
| `fundo-alternativo` | Fundo secundário, como no slide de perguntas. |
| `superficie` | Cartões, blocos e superfícies elevadas. |
| `superficie-forte` | Superfície de alto contraste, como blocos em destaque. |
| `titulo` | Títulos e manchetes. |
| `texto` | Texto principal e itens de lista. |
| `texto-suave` | Texto complementar, apoios e legendas. |
| `titulo-inverso` | Títulos sobre fundo de alto contraste. |
| `texto-inverso` | Texto sobre fundo de alto contraste. |
| `texto-inverso-suave` | Apoios e legendas em fundo de alto contraste. |
| `acento` | Etiquetas, marcadores e outros destaques de leitura. |
| `acento-forte` | Realce principal em links, números, formas e indicadores. |
| `acento-contraste` | Realce ajustado ao contraste do fundo. |
| `acento-suave` | Texto e detalhes com realce mais suave. |
| `sobre-acento` | Texto e ícones sobre uma faixa, selo ou botão colorido. |
| `borda` | Contorno de cartões e quadros. |
| `linha` | Divisórias, fios e grades. |
| `sombra` | Sombra de cartões e elementos elevados. |
| `brilho` | Brilho suave de fundos e grafismos. |
| `brilho-secundario` | Anéis e segunda camada de brilho. |
| `brilho-terciario` | Textura sutil sobre o fundo. |
| `sombra-texto` | Sombra ou halo ao redor de letras. |
| `grafismo-primario` | Forma decorativa principal. |
| `grafismo-secundario` | Forma decorativa secundária. |
| `grafismo-contorno` | Contorno externo de uma moldura decorativa. |
| `grafismo-contorno-interno` | Contorno interno da moldura decorativa. |
| `trilha-texto` | Etapas inativas da trilha. |
| `trilha-inversa` | Etapas inativas da trilha sobre fundo escuro. |
| `link-fundo` | Fundo de links apresentados como botão. |
| `link-texto` | Texto de links apresentados como botão. |
| `sucesso` | Confirmações e canal estável. |
| `aviso` | Alertas, pontos de atenção e canal beta. |
| `perigo` | Quebras de compatibilidade e ações destrutivas. |
| `info` | Informações, melhorias e suporte prolongado. |
| `neutro` | Estados neutros, canal nightly e remoções. |
| `destaque` | Destaques alternativos, pré-release e segurança. |
| `destaque-secundario` | Destaques secundários, desempenho e canal alpha. |
| `codigo-fundo` | Fundo de código, comandos e terminal. |
| `codigo-texto` | Texto dos blocos de código e comandos. |
| `codigo-borda` | Bordas de código e mídia técnica. |
| `codigo-comentario` | Comentários, rótulos e detalhes técnicos de menor ênfase. |
| `codigo-saida` | Saída do terminal. |
| `imagem-sombra` | Sombra sob texto sobreposto a imagens. |
| `imagem-sombra-final` | Extremidade translúcida da sombra da imagem. |
| `midia-fundo` | Fundo do vídeo e do palco de mídia. |
| `midia-fundo-alternativo` | Fundo alternativo da mídia e da lousa preta. |
| `midia-titulo` | Título no áudio, no post e na lousa escura. |
| `midia-texto` | Texto principal nos layouts universais. |
| `midia-texto-suave` | Contadores, créditos e informações secundárias da mídia. |
| `midia-sem-conteudo` | Mensagem de mídia ausente e detalhes da lousa clara. |
| `midia-legenda-fundo` | Fundo da legenda do vídeo. |
| `midia-borda` | Borda do cartão que representa um post. |
| `midia-superficie` | Fundo do cartão que representa um post. |
| `midia-apoio` | Linha de apoio do slide de áudio. |
| `midia-realce` | Barras do áudio e luz principal do palco de mídia. |
| `midia-luz` | Luz secundária sobre o fundo de mídia. |
| `quadro-claro` | Fundo da lousa branca. |
| `quadro-colorido` | Fundo da lousa verde. |
| `quadro-escuro` | Fundo da lousa na opção escura. |
| `quadro-titulo-claro` | Título na lousa branca. |
| `transparente` | Extremidades de degradês e elementos sem preenchimento. |
| `contorno` | Bordas e ícones que acompanham a cor atual do texto. |
| `mascara-opaca` | Trecho opaco da máscara usada em grafismos. |

## Conferir a apresentação

Rode `slidesfy doctor` na pasta do projeto. O comando aponta temas e tokens desconhecidos, cores inválidas, famílias sem nome, pesos fora do intervalo e arquivos locais de fonte ausentes. Falhas de carregamento de uma URL aparecem no navegador. Se uma fonte remota falhar, o slide usa a fonte de reserva.

Abra `/imprimir` e confira a cor do texto sobre o fundo e as quebras de linha. As mesmas escolhas seguem para a janela do público, o slide atual e as miniaturas do painel e os arquivos PNG e PDF da exportação.
