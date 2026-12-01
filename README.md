<p align="center">
  <a href="https://promovaweb.com">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://promovaweb.com/promovaweb-logo-dark-586.png">
      <img alt="Promovaweb" src="https://promovaweb.com/promovaweb-logo-light-586.png" width="240">
    </picture>
  </a>
</p>

<h1 align="center">Slidesfy</h1>

<p align="center">
  Slides de aula em Markdown, com temas prontos, painel do apresentador e área livre para a câmera da gravação.
</p>

<p align="center">
  <a href="https://github.com/promovaweb/slidesfy/releases/latest"><img alt="GitHub Release" src="https://img.shields.io/github/v/release/promovaweb/slidesfy"></a>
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

O Slidesfy é o jeito da Promovaweb de montar aulas e apresentações. Você escreve cada slide como um bloco de frontmatter em um arquivo Markdown, escolhe um tema e roda `slidesfy serve` na pasta. O navegador mostra a apresentação com a marca aplicada, e um painel do apresentador mostra a fala, o tempo e os próximos slides. Cada tema reserva um canto da tela sem texto para a câmera, então o slide já sai pronto para a edição da aula gravada.

| Modo | Como entrar | Para quê |
| --- | --- | --- |
| Servidor | `slidesfy serve [pasta]` | Apresentar no navegador: biblioteca, janela do público, painel e impressão. |
| CLI | `slidesfy doctor`, `slidesfy themes` | Diagnosticar os slides e consultar os temas, em texto ou `--json`. |
| TUI | `slidesfy`, sem argumentos | Ver no terminal o diagnóstico de cada slide da pasta e o catálogo de temas. |
| MCP | `slidesfy mcp` | Dar a um agente o catálogo de temas e o diagnóstico dos slides. |
| Skills | `skills/` | Ensinar um agente a escrever e converter slides em cada tema. |

## Instalação

Baixe o binário da sua plataforma na [última release](https://github.com/promovaweb/slidesfy/releases/latest), dê permissão de execução e coloque-o no `PATH`:

```bash
chmod +x slidesfy-linux-x64
sudo mv slidesfy-linux-x64 /usr/local/bin/slidesfy
slidesfy --version
```

Há binários para Linux (x64 e arm64), macOS (Intel e Apple Silicon) e Windows. Para rodar a partir do código, com o [Bun](https://bun.sh) 1.4.4 ou mais novo:

```bash
git clone https://github.com/promovaweb/slidesfy.git
cd slidesfy && bun install
bun run src/main.ts --help
```

Para atualizar, baixe o binário da release nova no lugar do antigo.

## Primeiros passos

Crie uma pasta para o curso, um `slidesfy.toml` e uma pasta por aula:

```text
meu-curso/
├── slidesfy.toml
└── aula-01/
    └── slides.md
```

```toml
# meu-curso/slidesfy.toml
titulo = "Meu curso"
tema = "default"
duracao_minutos = 40
camera = "direita"
```

```markdown
---
apresentacao: "Comece com o que você tem"
etiqueta: "Aula 01"
---

---
layout: capa
titulo: "Comece com o que você tem"
apoio: "Aula 1 do curso."
fala: "Receba a turma e diga o objetivo da aula."
---

---
layout: pratica
parte: "O primeiro passo"
titulo: "Três tarefas para a semana"
itens:
  - "Escreva o problema"
  - "Reserve duas horas por dia"
  - "Mostre a ideia a dois clientes"
fala: "Peça que cada um escreva o dia da primeira tarefa."
---
```

Confira e apresente:

```bash
cd meu-curso
slidesfy doctor        # confere cada slide contra o tema
slidesfy serve         # abre em http://localhost:4321/
```

Na biblioteca, **Apresentar** abre o painel. O botão **Abrir janela do público** abre a apresentação em outra janela, para o projetor ou para a chamada.

## Uso

### Apresentar

```bash
slidesfy serve caminho/do/curso --port 5000
```

| Tela | Endereço |
| --- | --- |
| Biblioteca | `/` |
| Painel do apresentador | `/<aula>/painel` |
| Janela do público | `/<aula>` |
| Impressão em PDF | `/<aula>/imprimir`, com `?notas` para incluir a fala |

O servidor aceita qualquer nome de host: o painel abre pelo IP, pelo nome da máquina ou pelo Tailscale, e todas as janelas ficam sincronizadas. Ao salvar um Markdown, as janelas abertas atualizam o slide.

No painel, as setas avançam e voltam, as setas para cima e para baixo pulam de parte, `T` liga o cronômetro e `F` alterna a tela cheia. Na janela do público, um clique avança e dois cliques alternam a tela cheia.

Abaixo do slide no ar, a paleta de anotação traz caneta, marca-texto, seta, círculo, retângulo, check, xis, laser, lupa e borracha, com seis cores e três espessuras. As teclas de 1 a 9 escolhem a ferramenta, `E` é a borracha, `Esc` solta o mouse e `Delete` limpa o slide. Tudo aparece na hora na janela do público.

### Temas

```bash
slidesfy themes             # lista os temas
slidesfy themes technical     # layouts e campos de um tema
```

| Tema | Proporção | Para que serve |
| --- | --- | --- |
| [`default`](themes/default/) | 16:9 | Aula clara da Promovaweb. |
| [`dark`](themes/dark/) | 16:9 | Palco, sala escura e vídeo. |
| [`chalkboard`](themes/chalkboard/) | 16:9 | Quadro de giz, para oficinas. |
| [`editorial`](themes/editorial/) | 16:9 | Revista, com manchetes e números. |
| [`technical`](themes/technical/) | 16:9 | Código e terminal. |
| [`pitch`](themes/pitch/) | 16:9 | Apresentação comercial. |
| [`minimal`](themes/minimal/) | 16:9 | Uma ideia por slide. |
| [`classic`](themes/classic/) | 4:3 | Título e conteúdo, para projetor 4:3. |
| [`poster`](themes/poster/) | 4:3 | Uma frase por slide, em blocos de cor. |

A pasta [`themes/`](themes/) é a vitrine: cada tema tem uma apresentação de exemplo e os prints reais de cada layout. Uma apresentação pode misturar temas, slide a slide, com o campo `tema`.

### Diagnóstico

```bash
slidesfy doctor caminho/do/curso
```

O doctor confere cada slide: tema e layout conhecidos, campos obrigatórios, frontmatter válido e imagens presentes. Também avisa de campos ignorados, slides sem fala e apresentações sem partes. Abrir o `slidesfy` sem argumentos na pasta mostra o mesmo diagnóstico na TUI, que atualiza ao salvar um arquivo.

## Uso com agentes

As skills da pasta `skills/` ensinam um agente a montar slides no Slidesfy: a `slidesfy` conduz o trabalho, a `slidesfy-apply-theme` transforma um texto colado em slides no tema do projeto, e cada tema tem a sua `slidesfy-theme-<tema>`, com os layouts, os campos e o roteiro para converter um Markdown para a estrutura do tema. Instale-as com o [skills](https://github.com/vercel-labs/skills):

```bash
npx skills add promovaweb/slidesfy
```

Para o agente consultar os temas e diagnosticar os slides, configure o servidor MCP no cliente:

```json
{ "command": "slidesfy", "args": ["mcp"] }
```

| Tool | Função |
| --- | --- |
| `themes_list` | Temas com proporção e layouts. |
| `theme_show` | Layouts e campos de um tema. |
| `slides_doctor` | Diagnóstico de uma pasta de slides. |

Todas as tools só leem.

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

O Slidesfy lê a pasta de slides e não grava nela. As preferências da TUI ficam em `~/.slidesfy/`. `slidesfy doctor --env` confere o ambiente.

## Documentação

- `slidesfy --skill`: a documentação completa, embutida no binário.
- `slidesfy --skill slides`: o formato da pasta, do `slidesfy.toml` e do Markdown.
- `slidesfy --skill themes`: os temas, a área da câmera e como criar um tema.
- [Vitrine de temas](themes/).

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
- [Changelog](CHANGELOG.md), com o que mudou em cada versão.

## Contribuir

Desenvolvimento, testes, criação de temas e publicação estão no [CONTRIBUTING.md](CONTRIBUTING.md).

## Promovaweb

O Slidesfy é mantido pela [Promovaweb](https://promovaweb.com), que ensina automação, IA e desenvolvimento para quem constrói o próprio sistema. Conheça os [planos da Promovaweb](https://promovaweb.com/planos?utm_source=github&utm_medium=readme&utm_campaign=slidesfy).

## Licença

Distribuído sob a [GNU Affero General Public License 3.0](LICENSE). A licença não cede o uso das marcas Promovaweb e Slidesfy.
