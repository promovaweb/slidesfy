# Slides com agentes

Um agente de código, como o Claude Code, o Codex ou o OpenCode, consegue escrever slides no Slidesfy a partir de um capítulo, um roteiro ou um texto solto. Ele precisa saber a estrutura do tema e conferir o resultado. As skills e o servidor MCP dão as duas coisas.

## As skills

Instale as skills do Slidesfy no agente:

```bash
npx skills add promovaweb/slidesfy -a claude-code -a codex -a antigravity-cli -a opencode
```

| Skill | O que ensina |
| --- | --- |
| `slidesfy` | O trabalho inteiro: escolher o tema, montar o roteiro em partes, escrever os slides com a fala, rodar o doctor e conferir na tela. |
| `slidesfy-apply-theme` | Aplicar o tema a um texto enviado: o texto vira slides no tema do projeto, sem mexer no resto. |
| `slidesfy-theme-<tema>` | A estrutura de um tema: cada layout, os campos e um modelo completo do `slidesfy.json` com todas as opções. Há uma por tema. |
| `slidesfy-theme` | Como criar ou alterar um tema. |
| `slidesfy-layout` | Como criar um layout novo em um tema. |

Para pedir slides, descreva o material e o objetivo e cite o tema:

```text
Monte os slides da aula 2 do curso no tema default do Slidesfy, a partir do
capítulo 2. A aula tem 50 minutos e termina com três tarefas para a semana.
```

O agente carrega a skill `slidesfy`, depois a `slidesfy-theme-default`, escreve o `slidesfy.json` e roda o doctor antes de entregar.

Para um trecho pronto, basta colar o texto e pedir para aplicar o tema:

```text
Aplique o tema do projeto a este texto e acrescente os slides na aula 3:
<texto>
```

A skill `slidesfy-apply-theme` lê o tema no `slidesfy.json`, corta o texto em uma ideia por slide, escolhe o layout de cada trecho e põe na `fala` o que não cabe na tela. Só os slides novos entram no arquivo.

## O servidor MCP

Com o servidor MCP configurado, o agente consulta os temas e diagnostica os slides sem sair da conversa:

```json
{ "command": "slidesfy", "args": ["mcp"] }
```

| Tool | Função |
| --- | --- |
| `themes_list` | Os temas, com as proporções e os layouts. |
| `theme_show` | Os layouts e os campos de um tema. |
| `slides_doctor` | O diagnóstico de uma pasta de slides. Use `ratio` para testar `"16:9"` ou `"6:5"`. |

Nenhuma tool grava arquivos. A escrita dos slides continua com o agente, nos arquivos da pasta.
