<p align="center">
  <a href="https://promovaweb.com/slidesfy/">
    <picture>
      <source type="image/svg+xml" srcset="https://raw.githubusercontent.com/promovaweb/slidesfy/main/brand/logo/icon.svg">
      <img alt="Slidesfy" src="https://raw.githubusercontent.com/promovaweb/slidesfy/main/brand/logo/icon.png" width="112" height="112">
    </picture>
  </a>
</p>

<h1 align="center">Slidesfy</h1>

<p align="center">
  Slides de aula num arquivo JSON escrito por agentes, com temas prontos, painel do apresentador, lousa e área livre para a câmera da gravação.
</p>

<p align="center">Um projeto da <a href="https://promovaweb.com">Promovaweb</a></p>

<p align="center">
  <a href="https://github.com/promovaweb/slidesfy/releases/latest"><img alt="GitHub Release" src="https://img.shields.io/github/v/release/promovaweb/slidesfy"></a>
  <a href="https://www.npmjs.com/package/@promovaweb/slidesfy"><img alt="npm" src="https://img.shields.io/npm/v/@promovaweb/slidesfy"></a>
  <a href="LICENSE"><img alt="Licença" src="https://img.shields.io/github/license/promovaweb/slidesfy"></a>
</p>

<p align="center">
  <a href="https://promovaweb.com/discord"><img alt="Discord: obter ajuda e conversar com a Comunidade" src="https://img.shields.io/badge/Discord-Obter%20ajuda%20e%20conversar%20com%20a%20Comunidade-5865F2?style=for-the-badge&logo=discord&logoColor=white"></a>
</p>

<p align="center">
  <a href="https://promovaweb.com/ferramentas/">Ferramentas</a> ·
  <a href="https://promovaweb.com/docs/">Documentação</a> ·
  <a href="https://promovaweb.com/harness/">Harness</a> ·
  <a href="https://promovaweb.com/discord">Discord</a> ·
  <a href="https://promovaweb.com/planos?utm_source=github&utm_medium=readme&utm_campaign=slidesfy">Planos da Promovaweb</a> ·
  <a href="CHANGELOG.md">Changelog</a>
</p>

<p align="center">
  <img alt="Capa do tema Default" src="themes/default/preview/01-capa.png" width="49%">
  <img alt="Slide de código do tema Technical" src="themes/technical/preview/03-codigo.png" width="49%">
</p>

## O que é

Um projeto do Slidesfy é um arquivo, o `slidesfy.json`, com as configurações, a marca e os slides. Um agente escreve o arquivo a partir do seu pedido, no tema que você escolher. Você roda `slidesfy serve` na pasta. O navegador mostra a apresentação com o logo e as cores do seu projeto. Um painel separado mostra a fala de cada slide, o tempo e os dois próximos slides. No painel, você pode alternar entre 16:9 e 6:5. Em 16:9, o slide reserva um canto para a câmera. Em 6:5, o conteúdo usa a tela inteira.

| Modo | Como entrar | Para quê |
| --- | --- | --- |
| Servidor | `slidesfy serve [pasta]` | Apresentar no navegador: biblioteca, janela do público, painel e impressão. |
| CLI | `slidesfy init`, `doctor`, `themes`, `templates`, `schema` | Criar um projeto, diagnosticar os slides, consultar os temas e o JSON Schema, em texto ou `--json`. |
| TUI | `slidesfy`, sem argumentos | Ver no terminal o diagnóstico de cada slide da pasta e o catálogo de temas. |
| MCP | `slidesfy mcp` | Dar a um agente o catálogo de temas e o diagnóstico dos slides. |
| Skills | `skills/` | Ensinar um agente a escrever slides em cada tema. |

## Instalação

Com o Node.js 18 ou mais novo:

```bash
npm install -g @promovaweb/slidesfy
slidesfy --version
```

O pacote baixa o binário da sua plataforma na primeira execução. Para rodar sem instalar, use `npx @promovaweb/slidesfy`. Para atualizar, rode `npm install -g @promovaweb/slidesfy@latest`.

Sem Node.js, baixe o binário na [última release](https://github.com/promovaweb/slidesfy/releases/latest). Há versões para Linux (x64 e arm64), macOS (Intel e Apple Silicon) e Windows:

```bash
chmod +x slidesfy-linux-x64
sudo mv slidesfy-linux-x64 /usr/local/bin/slidesfy
```

## Primeiros passos

```bash
slidesfy init meu-curso --title "Meu curso"
cd meu-curso
slidesfy doctor        # confere cada slide contra o tema
slidesfy serve         # painel em http://localhost:4321/painel
```

O `init` cria o projeto no tema `default`. Use `--theme` para escolher outro:

```text
meu-curso/
├── slidesfy.json       configurações, marca, slides, falas, lousas e anotações
├── assets/
│   ├── brand/          logos do projeto
│   ├── images/         imagens dos slides
│   ├── videos/         vídeos
│   ├── audio/          áudios
│   └── pages/          páginas HTML mostradas num slide
├── roteiro/            roteiro e notas da aula
├── gravacao/           gravações
└── export/             PNG e PDF do slidesfy export
```

Numa pasta raiz, cada subpasta com `slidesfy.json` é um projeto e `_templates/` guarda os seus templates. `slidesfy templates` lista os templates da raiz e os nativos (um por tema), e `slidesfy init encontro-03 --template aula` cria um projeto a partir de um deles, com o título trocado. Fora da raiz, use `--root <raiz>`. No painel, a biblioteca mostra os templates numa faixa própria, com a criação de projeto a partir de um deles.

Os endereços não levam nome nenhum: o painel fica em `/painel` e a janela do público em `/`. Cada slide é um objeto com o layout, os campos dele e a `fala`, que só você vê:

```json
{
  "titulo": "Comece com o que você tem",
  "etiqueta": "Aula 01",
  "tema": "default",
  "slides": [
    { "layout": "capa", "titulo": "Comece com o que você tem", "apoio": "Aula 1 do curso.", "fala": "Receba a turma e diga o objetivo da aula." },
    { "layout": "pratica", "parte": "O primeiro passo", "titulo": "Três tarefas para a semana", "itens": ["Escreva o problema", "Reserve duas horas por dia", "Mostre a ideia a dois clientes"], "fala": "Peça que cada um escreva o dia da primeira tarefa." }
  ]
}
```

No painel, o botão **Abrir janela do público** leva a apresentação para outra janela, que vai para o projetor ou para a chamada.

<!-- apoio:inicio -->
<!-- markdownlint-capture -->
<!-- markdownlint-disable MD013 MD033 -->

## Apoio

Este projeto é aberto e gratuito. Obrigado às empresas que apoiam o trabalho da Promovaweb e ajudam a manter este repositório.

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="https://cart.staycloud.com/aff?aff=343&amp;to=vps-cloud&amp;utm_source=afiliado&amp;utm_campaign=promovaweb&amp;utm_medium=readme&amp;utm_content=slidesfy" rel="sponsored noopener"><img src="https://media.promovaweb.com/apoiadores/staycloud.png" alt="StayCloud: feche o notebook, seus agentes continuam no servidor. VPS em São Paulo, com acesso root e NVMe."></a><br><br>
      <a href="https://cart.staycloud.com/aff?aff=343&amp;to=vps-cloud&amp;utm_source=afiliado&amp;utm_campaign=promovaweb&amp;utm_medium=readme&amp;utm_content=slidesfy" rel="sponsored noopener"><strong>StayCloud</strong></a><br>
      VPS no Brasil para aplicações e agentes de código.<br>
      <sub>Link de afiliado: a Promovaweb recebe comissão pelas contratações.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="https://orkesio.com/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=promovaweb&amp;utm_content=slidesfy"><img src="https://media.promovaweb.com/apoiadores/orkesio.png" alt="Orkesio: uma chamada de API, mensagem entregue no WhatsApp. API de WhatsApp com suporte humano."></a><br><br>
      <a href="https://orkesio.com/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=promovaweb&amp;utm_content=slidesfy"><strong>Orkesio</strong></a><br>
      API para integrar o seu sistema ao WhatsApp.
    </td>
  </tr>
</table>

<!-- markdownlint-restore -->
<!-- apoio:fim -->

## Uso

### Apresentar

O Slidesfy serve um projeto por vez, no endereço `http://localhost:4321/`. A option `--port` troca a porta quando a 4321 estiver ocupada.

| Tela | Endereço |
| --- | --- |
| Painel do apresentador | `/painel` |
| Janela do público | `/` |
| Impressão em PDF | `/imprimir`, com `?notas` para incluir a fala |

Uma pasta com vários projetos, um por subpasta, abre a biblioteca em `/`, e cada apresentação usa o nome da pasta: `/<pasta>/painel`.

O servidor aceita qualquer nome de host. O painel abre pelo IP, pelo nome da máquina ou pelo Tailscale. Todas as janelas da mesma apresentação ficam no mesmo slide. Quando o `slidesfy.json` muda, as janelas abertas mostram a mudança.

No painel, as setas avançam e voltam, `T` liga o cronômetro e `F` alterna a tela cheia. Na janela do público, um clique avança e dois cliques alternam a tela cheia.

### Anotar durante a aula

Abaixo do slide no ar fica a paleta de anotação: caneta, marca-texto, seta, círculo, retângulo, check, xis, laser, lupa, texto e borracha, com seis cores e três espessuras. As teclas de 1 a 9 e o 0, que é o texto, escolhem a ferramenta. `E` é a borracha, `Esc` solta o mouse e `Delete` limpa o slide. A turma vê cada marca na hora, na janela do público.

### Lousa entre os slides

Na linha do tempo do painel, o botão **+** entre duas miniaturas insere uma lousa preta naquele ponto, com um brilho que se move bem devagar ao fundo. O botão **Nova lousa** e a tecla `L` inserem depois do slide atual. A lixeira na miniatura remove a lousa. A lousa é um slide `lousa`, em qualquer tema, com o desenho salvo no próprio slide do `slidesfy.json`. As anotações dos outros slides também ficam salvas.

### Marca, mídia e embeds

O Slidesfy não traz logo de nenhuma empresa. O logo e as cores do projeto ficam em `marca`, com os arquivos em `assets/brand/`:

```json
"marca": { "nome": "Minha escola", "logo": "assets/brand/logo.png", "logo_escuro": "assets/brand/logo-dark.png", "cores": { "primaria": "#3B1F6B", "destaque": "#FF7A59" } }
```

Todo campo de mídia aceita o nome de um arquivo do projeto, uma URL ou um objeto com `src`, `alt`, `legenda` e `credito`. Um vídeo num campo de imagem roda mudo e em repetição; `"som": true` liga o som. Quatro layouts valem em qualquer tema: `video` (tela cheia, arquivo ou YouTube), `tweet` (post do X no centro, sobre fundo preto com movimento discreto), `audio` e `lousa`.

### Temas

```bash
slidesfy themes             # lista os temas
slidesfy themes technical   # layouts e campos de um tema
```

Os catorze temas oferecem 16:9 e 6:5. Sete deles formam a família padrão (`default`, `dark`, `chalkboard`, `gradient`, `blocks`, `paper` e `neon`): têm os mesmos layouts, então um projeto ou um template de um abre em qualquer outro só com a troca do campo `tema`. O painel do apresentador traz um seletor de tema com a miniatura de cada um, e `slidesfy init <projeto> --template <nome> --theme <tema>` escolhe o tema na criação. A tabela indica a proporção padrão de cada tema.

| [![Capa do tema default](https://raw.githubusercontent.com/promovaweb/slidesfy/main/themes/default/preview/01-capa.png)](https://github.com/promovaweb/slidesfy/blob/main/themes/default/)<br>[`default`](https://github.com/promovaweb/slidesfy/blob/main/themes/default/), 16:9 | [![Capa do tema dark](https://raw.githubusercontent.com/promovaweb/slidesfy/main/themes/dark/preview/01-capa.png)](https://github.com/promovaweb/slidesfy/blob/main/themes/dark/)<br>[`dark`](https://github.com/promovaweb/slidesfy/blob/main/themes/dark/), 16:9 | [![Capa do tema chalkboard](https://raw.githubusercontent.com/promovaweb/slidesfy/main/themes/chalkboard/preview/01-capa.png)](https://github.com/promovaweb/slidesfy/blob/main/themes/chalkboard/)<br>[`chalkboard`](https://github.com/promovaweb/slidesfy/blob/main/themes/chalkboard/), 16:9 |
| --- | --- | --- |
| [![Capa do tema editorial](https://raw.githubusercontent.com/promovaweb/slidesfy/main/themes/editorial/preview/01-capa.png)](https://github.com/promovaweb/slidesfy/blob/main/themes/editorial/)<br>[`editorial`](https://github.com/promovaweb/slidesfy/blob/main/themes/editorial/), 16:9 | [![Capa do tema technical](https://raw.githubusercontent.com/promovaweb/slidesfy/main/themes/technical/preview/01-capa.png)](https://github.com/promovaweb/slidesfy/blob/main/themes/technical/)<br>[`technical`](https://github.com/promovaweb/slidesfy/blob/main/themes/technical/), 16:9 | [![Capa do tema pitch](https://raw.githubusercontent.com/promovaweb/slidesfy/main/themes/pitch/preview/01-capa.png)](https://github.com/promovaweb/slidesfy/blob/main/themes/pitch/)<br>[`pitch`](https://github.com/promovaweb/slidesfy/blob/main/themes/pitch/), 16:9 |
| [![Capa do tema minimal](https://raw.githubusercontent.com/promovaweb/slidesfy/main/themes/minimal/preview/01-capa.png)](https://github.com/promovaweb/slidesfy/blob/main/themes/minimal/)<br>[`minimal`](https://github.com/promovaweb/slidesfy/blob/main/themes/minimal/), 16:9 | [![Capa do tema classic](https://raw.githubusercontent.com/promovaweb/slidesfy/main/themes/classic/preview/01-capa.png)](https://github.com/promovaweb/slidesfy/blob/main/themes/classic/)<br>[`classic`](https://github.com/promovaweb/slidesfy/blob/main/themes/classic/), 6:5 | [![Capa do tema poster](https://raw.githubusercontent.com/promovaweb/slidesfy/main/themes/poster/preview/01-capa.png)](https://github.com/promovaweb/slidesfy/blob/main/themes/poster/)<br>[`poster`](https://github.com/promovaweb/slidesfy/blob/main/themes/poster/), 6:5 |
| [![Capa do tema changelog](https://raw.githubusercontent.com/promovaweb/slidesfy/main/themes/changelog/preview/01-release.png)](https://github.com/promovaweb/slidesfy/blob/main/themes/changelog/)<br>[`changelog`](https://github.com/promovaweb/slidesfy/blob/main/themes/changelog/), 16:9 | [![Capa do tema gradient](https://raw.githubusercontent.com/promovaweb/slidesfy/main/themes/gradient/preview/01-capa.png)](https://github.com/promovaweb/slidesfy/blob/main/themes/gradient/)<br>[`gradient`](https://github.com/promovaweb/slidesfy/blob/main/themes/gradient/), 16:9 | [![Capa do tema blocks](https://raw.githubusercontent.com/promovaweb/slidesfy/main/themes/blocks/preview/01-capa.png)](https://github.com/promovaweb/slidesfy/blob/main/themes/blocks/)<br>[`blocks`](https://github.com/promovaweb/slidesfy/blob/main/themes/blocks/), 16:9 |
| [![Capa do tema paper](https://raw.githubusercontent.com/promovaweb/slidesfy/main/themes/paper/preview/01-capa.png)](https://github.com/promovaweb/slidesfy/blob/main/themes/paper/)<br>[`paper`](https://github.com/promovaweb/slidesfy/blob/main/themes/paper/), 16:9 | [![Capa do tema neon](https://raw.githubusercontent.com/promovaweb/slidesfy/main/themes/neon/preview/01-capa.png)](https://github.com/promovaweb/slidesfy/blob/main/themes/neon/)<br>[`neon`](https://github.com/promovaweb/slidesfy/blob/main/themes/neon/), 16:9 | |

| Tema | Proporção padrão | Para que serve |
| --- | --- | --- |
| [`default`](https://github.com/promovaweb/slidesfy/blob/main/themes/default/) | 16:9 | Aula em fundo claro, com capa e aberturas escuras. |
| [`dark`](https://github.com/promovaweb/slidesfy/blob/main/themes/dark/) | 16:9 | Palco, sala escura e vídeo. |
| [`chalkboard`](https://github.com/promovaweb/slidesfy/blob/main/themes/chalkboard/) | 16:9 | Quadro de giz, para oficinas. |
| [`gradient`](https://github.com/promovaweb/slidesfy/blob/main/themes/gradient/) | 16:9 | Malha de cor em degradê e cartões translúcidos, para produto e lançamento. |
| [`blocks`](https://github.com/promovaweb/slidesfy/blob/main/themes/blocks/) | 16:9 | Blocos geométricos chapados e tipografia pesada, como um cartaz. |
| [`paper`](https://github.com/promovaweb/slidesfy/blob/main/themes/paper/) | 16:9 | Página de jornal com fios finos e marca-texto, para leitura e notícia. |
| [`neon`](https://github.com/promovaweb/slidesfy/blob/main/themes/neon/) | 16:9 | Fundo escuro com grade e linhas acesas, para tecnologia. |
| [`editorial`](https://github.com/promovaweb/slidesfy/blob/main/themes/editorial/) | 16:9 | Revista, com manchetes e números. |
| [`technical`](https://github.com/promovaweb/slidesfy/blob/main/themes/technical/) | 16:9 | Código e terminal. |
| [`pitch`](https://github.com/promovaweb/slidesfy/blob/main/themes/pitch/) | 16:9 | Apresentação comercial. |
| [`minimal`](https://github.com/promovaweb/slidesfy/blob/main/themes/minimal/) | 16:9 | Uma ideia por slide. |
| [`classic`](https://github.com/promovaweb/slidesfy/blob/main/themes/classic/) | 6:5 | Título e conteúdo para aulas e treinamentos. |
| [`poster`](https://github.com/promovaweb/slidesfy/blob/main/themes/poster/) | 6:5 | Uma frase por slide, em blocos de cor. |
| [`changelog`](https://github.com/promovaweb/slidesfy/blob/main/themes/changelog/) | 16:9 | Vídeo de changelog: versão, data, canal, breaking changes e linha do tempo. |

A pasta [`themes/`](https://github.com/promovaweb/slidesfy/blob/main/themes/) mostra cada tema com uma apresentação de exemplo e os prints de cada layout. Uma apresentação pode misturar temas, slide a slide, com o campo `tema`.

### Cores e fontes

Defina cores e fontes na seção `estilo` do `slidesfy.json`. Os nomes das cores são os mesmos em todos os temas (`fundo`, `titulo`, `texto`, `acento`, `sucesso`, `aviso`, `perigo` e os demais), e cada tema mostra o valor padrão de cada um no README da vitrine e na skill dele.

```json
"estilo": {
  "cores": { "fundo": "#F6E4C3", "titulo": "#481B43" },
  "fontes": {
    "titulo": "Poppins",
    "arquivos": [{ "familia": "Poppins", "src": "assets/fonts/poppins.woff2", "peso": "400 800" }]
  },
  "temas": { "changelog": { "cores": { "aviso": "#FFBE63" } } }
}
```

`estilo.cores` e `estilo.fontes` valem na apresentação inteira. `estilo.temas.<tema>` troca só naquele tema. As fontes vêm do sistema, de um arquivo do projeto ou de uma URL. O estilo aparece no painel, na janela do público, na impressão e na exportação. O passo a passo está no [guia de customização](https://github.com/promovaweb/slidesfy/blob/main/docs/user/09-customizando.md).

### Exportar os slides

No painel, abra **Exportar** e escolha **Slides em PNG** ou **PDF único**. Os links para baixar aparecem quando a exportação termina. Pela CLI, você gera os dois formatos de uma vez:

```bash
slidesfy export minha-apresentacao --format all --out ./export
slidesfy export minha-apresentacao --format pdf --notes --ratio 6:5
```

Cada slide vira um PNG nas dimensões da sua proporção, com as anotações
salvas. O PDF reúne os slides e pode incluir a fala com `--notes`.
A opção `--ratio 6:5` escolhe o formato do projeto só para essa exportação.
O comando usa Chrome ou Chromium. Para instalar o Chromium, rode
`npx playwright install chromium`.

### Exemplos

A pasta [`examples/`](https://github.com/promovaweb/slidesfy/blob/main/examples/) tem uma apresentação completa em cada tema, pronta para abrir:

```bash
slidesfy serve examples/technical
```

### Diagnóstico

```bash
slidesfy doctor caminho/do/curso
```

O doctor confere cada slide: tema e layout conhecidos, campos obrigatórios, JSON válido e mídia presente. Confere também os logos e as cores da marca. Campos ignorados, slides sem fala e apresentações sem partes aparecem como aviso. O `slidesfy` sem argumentos, aberto na pasta, mostra o mesmo diagnóstico na TUI e atualiza a cada arquivo salvo.

## Uso com agentes

A pasta `skills/` ensina um agente a montar slides no Slidesfy. Instale as skills com o [skills](https://github.com/vercel-labs/skills):

```bash
npx skills add promovaweb/slidesfy -a claude-code -a codex -a antigravity-cli -a opencode
```

| Skill | Para quê |
| --- | --- |
| `slidesfy` | Montar uma aula inteira a partir de um material: tema, partes, slides, fala e conferência. |
| `slidesfy-apply-theme` | Transformar um texto colado em slides no tema do projeto, sem mexer no resto. |
| `slidesfy-theme-<tema>` | Layouts, campos e exemplo de cada tema. Há uma por tema. |
| `slidesfy-theme` e `slidesfy-layout` | Criar um tema ou um layout. |

Para o agente consultar os temas e diagnosticar os slides, configure o servidor MCP no cliente:

```json
{ "command": "slidesfy", "args": ["mcp"] }
```

| Tool | Função |
| --- | --- |
| `themes_list` | Temas com as proporções disponíveis e os layouts. |
| `theme_show` | Layouts e campos de um tema. |
| `slides_doctor` | Diagnóstico de uma pasta de slides. |

Nenhuma tool grava arquivos.

## Saída para scripts

Todo command aceita `--json`:

```bash
slidesfy doctor caminho/do/curso --json
```

```json
{ "ok": false, "command": "slidesfy doctor", "data": { "slides": { "summary": { "presentations": 1, "slides": 12, "fail": 1, "warn": 2 } } } }
```

| Exit code | Significado |
| --- | --- |
| 0 | Sucesso. |
| 2 | Argumento ou option inválido. |
| 6 | Pasta sem apresentação ou tema desconhecido. |
| 10 | Algum slide não pode ser desenhado. |

A tabela completa está em `slidesfy --skill exit-codes`.

## Arquivos

Só o `slidesfy init` grava na pasta do projeto. Os outros commands apenas leem os slides. As preferências da TUI ficam em `~/.slidesfy/`. O invólucro do npm guarda o binário em `~/.slidesfy/bin/`. `slidesfy doctor --env` confere o ambiente.

## Documentação

- `slidesfy --skill`: a documentação completa, embutida no binário.
- `slidesfy --skill slides`: o formato do `slidesfy.json`, da mídia, da marca e dos layouts universais.
- `slidesfy schema`: o JSON Schema do `slidesfy.json`.
- `slidesfy --skill themes`: os temas, a área da câmera e como criar um tema.
- [Vitrine de temas](https://github.com/promovaweb/slidesfy/blob/main/themes/).

## Feito com

| Projeto | Uso |
| --- | --- |
| [Bun](https://github.com/oven-sh/bun) | Runtime, servidor e compilação do binário. |
| [React](https://github.com/facebook/react) | Interface do navegador e layouts dos temas. |
| [OpenTUI](https://github.com/sst/opentui) | Interface do terminal. |
| [Model Context Protocol SDK](https://github.com/modelcontextprotocol/typescript-sdk) | Servidor MCP. |
| [Termfy Starter Kit](https://github.com/promovaweb/termfy-starter-kit) | Base do binário: CLI, TUI e MCP no mesmo executável. |
| [Termfy](https://github.com/promovaweb/termfy) | Skills que guiam a evolução do binário. |
| [Playwright](https://github.com/microsoft/playwright) | Prints da vitrine de temas. |

## Comunidade e suporte

- [Discord da Promovaweb](https://promovaweb.com/discord), para tirar dúvidas e conversar com a comunidade.
- [Issues do GitHub](https://github.com/promovaweb/slidesfy/issues), para relatar problemas e pedir melhorias.
- [Changelog](https://github.com/promovaweb/slidesfy/blob/main/CHANGELOG.md), com o que mudou em cada versão.

## Contribuir

Desenvolvimento, testes, criação de temas e publicação estão no [CONTRIBUTING.md](https://github.com/promovaweb/slidesfy/blob/main/CONTRIBUTING.md).

## Promovaweb

O Slidesfy é mantido pela [Promovaweb](https://promovaweb.com), escola de automação, IA e desenvolvimento para empreendedores e desenvolvedores que constroem o próprio sistema. Conheça os [planos da Promovaweb](https://promovaweb.com/planos?utm_source=github&utm_medium=readme&utm_campaign=slidesfy).

## Licença

Distribuído sob a [GNU Affero General Public License 3.0](https://github.com/promovaweb/slidesfy/blob/main/LICENSE). A licença não cede o uso das marcas Promovaweb e Slidesfy.
