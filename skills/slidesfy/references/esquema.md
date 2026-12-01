# Esquema resumido

O formato completo, com padrões e limites, está em `slidesfy/ESQUEMA.md`. Este resumo basta para escrever uma apresentação comum.

## Pasta e metadados

```text
meu-curso/
├── slidesfy.toml
├── aula-01/conteudo.md
└── aula-02/conteudo.md
```

Cada subpasta com `conteudo.md` é uma apresentação, em ordem alfabética. Use números com zero à esquerda no nome das pastas.

```toml
titulo = "Nome do curso"
descricao = "Uma frase sobre a coleção."
acento = "#FF4A1C"        # cor de destaque
tema = "padrao"           # padrao, escuro ou lousa
duracao_minutos = 50      # liga a régua de ritmo do painel

[rotulos]                 # etiqueta de cada tipo, opcional
pratica = "Prática da turma"

[partes_por_tipo]         # só para apresentações sem slides do tipo "parte"
citacao = "O livro"
```

## Arquivo de conteúdo

```markdown
# Aula 03 · Título da aula

## Slide 03.01 · capa

- **Título:** Título da aula
- **Apoio:** Uma frase de apoio.
- **Fala:** O que o apresentador faz neste slide.

## Slide 03.02 · pratica

- **Título:** Três tarefas para a semana
- **Itens:**
  - Primeira tarefa
  - Segunda tarefa
- **Fala:** Peça uma resposta por tarefa.
```

Regras do formato:

- O título `# Etiqueta NN · Título` usa o caractere `·` com um espaço de cada lado. A etiqueta termina em número.
- Cada slide abre com `## Slide NN.MM · tipo`. A ordem dos slides é a ordem das seções.
- Campo de texto: `- **Campo:** texto`, em uma linha.
- Campo de lista: `- **Campo:**` seguido de subitens com dois espaços de recuo.
- O texto aparece como foi escrito. Negrito, link e código dentro de um campo não são interpretados.

## Campos por tipo

| Tipo | Campos |
| --- | --- |
| `capa` | Título, Apoio |
| `parte` | Título, Apoio |
| `ideia` | Título, Apoio |
| `citacao` | Citação, Fonte (`Obra, trecho`) |
| `numero` | Número, Legenda |
| `historia` | Título, Cena, Lição |
| `comparacao` | Título, Esquerda (nome e frase), Direita (nome e frase) |
| `pratica`, `aplicativo`, `software-house`, `plano`, `perguntas` | Título, Itens |
| `caminho` | Título, Itens, Início |
| `proximo` | Título, Apoio |
| `convite` | Título, Apoio, Link |

Todo tipo aceita **Fala**. Os tipos com etiqueta aceitam **Rótulo**, que troca a etiqueta naquele slide.

## Limites

| Elemento | Limite |
| --- | --- |
| Título | 60 caracteres |
| Apoio | 130 caracteres |
| Citação | 220 caracteres |
| Cena e lição | 150 caracteres cada |
| Itens de lista | 5 itens de até 70 caracteres |
| Perguntas | 4 de até 125 caracteres |
| Itens do `caminho` | 8 de até 60 caracteres |
| Partes | até 5, com nomes de até 30 caracteres |
