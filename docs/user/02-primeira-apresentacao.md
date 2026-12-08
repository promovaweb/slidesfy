# Primeira apresentação

Este capítulo cria um projeto, pede os slides a um agente e abre a apresentação no navegador.

## O projeto

```bash
slidesfy init meu-curso --title "Meu curso"
```

```text
meu-curso/
├── slidesfy.json
├── assets/
│   ├── brand/
│   ├── images/
│   ├── videos/
│   ├── audio/
│   └── pages/
├── roteiro/
├── gravacao/
└── export/
```

O tema padrão é o `default`. Para outro, use `--theme`, como em `slidesfy init meu-curso --theme editorial`. O `slidesfy.json` já vem com slides de exemplo do tema, prontos para trocar pelo seu conteúdo.

## Raiz e templates

Rode o Slidesfy numa pasta raiz: cada subpasta com `slidesfy.json` é um projeto, e `_templates/` guarda os seus templates, um por subpasta. Os templates nativos, um por tema, vêm com o binário.

```text
aulas/
├── _templates/
│   └── aula/           slidesfy.json, assets/ e roteiro/ do modelo
├── encontro-01/
└── encontro-02/
```

```bash
cd aulas
slidesfy templates                                  # templates da raiz e nativos
slidesfy init encontro-03 --template aula           # copia o template e troca o título
slidesfy init palestra --template editorial         # template nativo do tema editorial
slidesfy init encontro-04 --template aula --theme neon   # o mesmo template, no tema neon
```

Fora da raiz, informe-a com `--root`: `slidesfy init encontro-03 --root ~/aulas --template aula` cria `~/aulas/encontro-03/` com o template de `~/aulas/_templates/aula/`.

Um template escrito para um tema da família `default` serve em qualquer tema dela: `default`, `dark`, `chalkboard`, `gradient`, `blocks`, `paper` e `neon`. Com `--theme`, o `init` copia o template e troca só o campo `tema` do projeto. Os temas fora da família têm layouts próprios, e o `init` recusa a troca, dizendo quais temas o template aceita. O `slidesfy templates` mostra os temas aceitos por template.

Com o mesmo nome na raiz e entre os nativos, o template da raiz ganha. O `slidesfy doctor` na raiz confere os projetos e, num grupo separado, os templates.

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
