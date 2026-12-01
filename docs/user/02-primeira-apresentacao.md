# Primeira apresentação

Este capítulo cria um projeto, pede os slides a um agente e abre a apresentação no navegador.

## O projeto

```bash
slidesfy init meu-curso --title "Meu curso"
```

```text
meu-curso/
├── slidesfy.json
└── assets/
    ├── brand/
    ├── images/
    └── videos/
```

O tema padrão é o `default`. Para outro, use `--theme`, como em `slidesfy init meu-curso --theme editorial`. O `slidesfy.json` já vem com slides de exemplo do tema, prontos para trocar pelo seu conteúdo.

## Os slides

Peça os slides a um agente com as skills do Slidesfy instaladas (capítulo 7), citando o material e o objetivo:

```text
Monte os slides da aula 1 no projeto meu-curso, a partir deste roteiro.
A aula tem 40 minutos e termina com três tarefas para a semana.
```

O agente escreve o `slidesfy.json`. Cada slide é um objeto com o `layout`, os campos desse layout e a `fala`, que só você vê:

```json
{
  "titulo": "Comece com o que você tem",
  "etiqueta": "Aula 01",
  "tema": "default",
  "duracao_minutos": 40,
  "slides": [
    { "layout": "capa", "titulo": "Comece com o que você tem", "apoio": "Aula 1 do curso.", "fala": "Receba a turma e diga o objetivo da aula." },
    { "layout": "historia", "parte": "Como eu comecei", "titulo": "Montei a empresa sozinho", "cena": "Fiquei um ano inteiro sozinho na empresa.", "licao": "Quis saber primeiro se o negócio daria certo.", "fala": "Conte como foi o primeiro ano." },
    { "layout": "pratica", "parte": "O primeiro passo", "titulo": "Três tarefas para a semana", "itens": ["Escreva o problema", "Reserve duas horas por dia", "Mostre a ideia a dois clientes"], "fala": "Peça que cada um escreva o dia da primeira tarefa." }
  ]
}
```

O campo `parte` abre uma parte da aula; as partes aparecem no alto dos slides e na linha do tempo do painel.

![Layout história do tema Default](imagens/padrao-06-historia.png)

## Conferir e apresentar

Na pasta do curso:

```bash
slidesfy doctor
slidesfy serve
```

O doctor confere cada slide. O `serve` mostra os dois endereços: o painel em `http://localhost:4321/painel` e a janela do público em `http://localhost:4321/`. No painel, o botão **Abrir janela do público** leva a apresentação para o projetor ou para a chamada; o painel fica na sua tela.
