# Primeira apresentação

Este capítulo monta uma aula de três slides e abre a apresentação no navegador.

## A pasta

Uma coleção de slides é uma pasta com um `slidesfy.toml` e uma subpasta por apresentação. O `slidesfy init` monta essa pasta:

```bash
slidesfy init meu-curso --title "Meu curso"
```

```text
meu-curso/
├── slidesfy.toml
├── assets/
│   ├── brand/
│   ├── images/
│   └── videos/
└── aula-01/
    └── slides.md
```

O tema padrão é o `default`. Para outro, use `--theme`, como em `slidesfy init meu-curso --theme editorial`. A primeira apresentação já vem com slides de exemplo do tema, prontos para trocar pelo seu texto.

O `slidesfy.toml` diz o nome da coleção, o tema e a duração prevista de cada aula:

```toml
titulo = "Meu curso"
tema = "default"
duracao_minutos = 40
camera = "direita"
```

## Os slides

O `slides.md` começa por um cabeçalho com o título da apresentação. Depois vem um bloco por slide:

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
layout: historia
parte: "Como eu comecei"
titulo: "Montei a empresa sozinho, com uma webcam simples"
cena: "Fiquei um ano inteiro sozinho na empresa."
licao: "Quis saber primeiro se o negócio daria certo."
fala: "Conte o tempo nos grupos, respondendo dúvidas."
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

Cada bloco tem um `layout`, os campos desse layout no tema default e a `fala`, que só você vê. O campo `parte` abre uma parte da aula; as partes aparecem no alto dos slides e na linha do tempo do painel.

![Layout história do tema Default](imagens/padrao-06-historia.png)

## Conferir e apresentar

Na pasta do curso:

```bash
slidesfy doctor
slidesfy serve
```

O doctor confere os três slides. O `serve` mostra o endereço, `http://localhost:4321/` por padrão. Abra no navegador, clique em **Apresentar** e, no painel, em **Abrir janela do público**. A janela do público vai para o projetor ou para a chamada; o painel fica na sua tela.
