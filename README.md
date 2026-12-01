# Slidesfy

O Slidesfy é o framework de slides da [Promovaweb](https://promovaweb.com). Você escreve cada aula em Markdown, roda um comando dentro da pasta e apresenta pelo navegador, com a marca aplicada e um painel do apresentador.

O layout mora no Slidesfy. A pasta de slides guarda só o texto das aulas e um arquivo de metadados. Uma mudança de layout no framework vale para todas as aulas e todos os cursos.

## Requisitos

- [Bun](https://bun.sh) 1.2.3 ou mais novo.
- A pasta `brand/` do Hub, de onde saem as fontes e os logos.

## Como apresentar

Entre na pasta que guarda os slides e rode o comando:

```bash
cd formacoes/founders/slides
bun /home/luizeof/hub/slidesfy/bin/slidesfy
```

O terminal mostra o endereço, por padrão `http://localhost:4321/`. Pela raiz do Hub, o mesmo comando sai assim:

```bash
npm run slidesfy -- formacoes/founders/slides
```

| Opção | Efeito |
| --- | --- |
| `slidesfy [pasta]` | Usa a pasta informada. Sem ela, usa a pasta atual. |
| `--porta 5000` | Troca a porta. Também pode vir do `slidesfy.toml`. |
| `--dev` | Liga a recarga de código do Bun, para alterar o framework. Nesse modo o servidor só aceita `localhost`. |

O servidor escuta em todas as interfaces da máquina e aceita qualquer nome de host. Um aparelho na mesma rede ou no mesmo Tailscale abre o painel pelo IP ou pelo nome da máquina e controla a apresentação.

## Telas

| Tela | Endereço | Para que serve |
| --- | --- | --- |
| Biblioteca | `/` | Lista as apresentações da pasta. |
| Painel do apresentador | `/a/<pasta>/painel` | Slide atual, próximo slide, fala, cronômetro, controles e todos os slides agrupados por parte. |
| Janela do público | `/a/<pasta>` | Um slide por vez, com transição entre slides e entrada em sequência dos elementos. |
| Impressão | `/a/<pasta>/imprimir` | Todos os slides, um por página, para salvar em PDF. Com `?notas`, cada página traz a fala. |

No painel, o botão **Abrir janela do público** abre a apresentação em outra janela, para o projetor ou para compartilhar na chamada. As duas janelas ficam na mesma posição. O conteúdo é lido do disco a cada pedido: ao salvar um `conteudo.md`, as janelas abertas atualizam o slide.

| Tecla | Ação |
| --- | --- |
| seta para a direita, espaço | Avança um item ou um slide |
| seta para a esquerda | Volta |
| seta para baixo e seta para cima | Vai à parte seguinte ou à anterior, no painel |
| Home e End | Primeiro e último slide |
| T | Liga e pausa o cronômetro, no painel |
| F | Tela cheia, na janela do público |
| P | Abre o painel, na janela do público |

### Desenhar sobre o slide

Na janela do público e no slide **No ar** do painel, arrastar o mouse com o botão esquerdo
desenha sobre o slide. O traço aparece nas duas janelas enquanto você desenha.

| Mouse | Ação |
| --- | --- |
| arrastar com o botão esquerdo | Desenha sobre o slide |
| clique simples, sem arrastar | Avança, na janela do público |
| botão direito | Apaga o desenho do slide atual |
| dois cliques | Tela cheia |

Cada slide guarda o próprio desenho. Ao trocar de slide, o desenho dele sai e entra o do
slide novo; ao voltar, o desenho anterior reaparece. Os desenhos ficam na memória do
servidor e somem quando o comando `slidesfy` é encerrado.

## Temas

| Tema | Aparência |
| --- | --- |
| `padrao` | Slides claros da marca, com capa e fechamento em petróleo. |
| `escuro` | Todos os slides em fundo escuro, com cartões em petróleo e destaques em turquesa. |
| `lousa` | Quadro verde com moldura de madeira, texto de giz em letra manuscrita e traços coloridos. |

A chave `tema` do `slidesfy.toml` define o tema da coleção. No painel, o seletor **Tema** troca o tema da apresentação aberta. A janela do público acompanha. Na impressão, `?tema=lousa` no endereço escolhe o tema do PDF.

## Como montar uma pasta de slides

```text
meu-curso/
├── slidesfy.toml       metadados da coleção
├── aula-01/
│   └── conteudo.md     texto e falas da aula
└── aula-02/
    └── conteudo.md
```

Cada subpasta com um `conteudo.md` vira uma apresentação, em ordem alfabética. Uma pasta com um `conteudo.md` solto também funciona, como apresentação única.

### O arquivo `slidesfy.toml`

Todas as chaves são opcionais.

```toml
titulo = "Promovaweb Founders"
descricao = "Um encontro para cada capítulo do guia."
acento = "#FF4A1C"           # cor de destaque da coleção
tema = "padrao"              # padrao, escuro ou lousa
duracao_minutos = 50         # liga o aviso de adiantado ou atrasado no painel
porta = 4321
rotulo_do_fechamento = "Fechamento"

[rotulos]                    # etiqueta de cada tipo, acima do título
pratica = "Prática do Founders"

[partes_por_tipo]            # trilha das aulas sem slides do tipo "parte"
citacao = "O livro"
historia = "O comentário"
```

### O arquivo `conteudo.md`

```markdown
# Aula 01 · Título da aula

## Slide 01.01 · capa

- **Título:** Título da aula
- **Apoio:** Uma frase de apoio.
- **Fala:** A nota que só o apresentador vê.

## Slide 01.02 · pratica

- **Título:** Três tarefas para a semana
- **Itens:**
  - Primeira tarefa
  - Segunda tarefa
```

O [esquema do conteúdo](ESQUEMA.md) traz o formato completo dos dois arquivos, com os campos de cada tipo de slide e os limites de texto. O [guia de slides](GUIA.md) descreve as regras visuais de cada tipo. Os slides do [Promovaweb Founders](../formacoes/founders/slides/) servem de exemplo completo.

## Skills para agentes

A pasta `skills/` traz três skills para um agente trabalhar com o Slidesfy:

| Skill | Uso |
| --- | --- |
| `slidesfy` | Cria e revisa apresentações: roteiro em partes, escolha do tipo de cada slide, escrita, nota de fala, escolha do tema e conferência. Traz uma referência para cada tema. |
| `slidesfy-tema` | Cria ou altera um tema visual. |
| `slidesfy-tipo` | Cria ou altera um tipo de slide, para o conteúdo que os tipos atuais não cobrem. |

No Hub, as três estão ligadas em `.codex/skills/`. Para pedir uma apresentação, descreva o material e o objetivo ao agente e cite o Slidesfy.

## Testes

```bash
npm run slidesfy:test
```

O comando roda os testes do leitor de conteúdo e da navegação com `bun test` e confere os tipos com o TypeScript.
