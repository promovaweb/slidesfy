# Diagnosticar, rodar e entregar

## Diagnóstico

Rode o doctor na pasta de slides:

```bash
slidesfy doctor caminho/da/pasta
slidesfy doctor caminho/da/pasta --json   # para ler por script
```

| Achado | Nível | Correção |
| --- | --- | --- |
| Tema desconhecido | falha | Use um id de `slidesfy themes`. |
| O tema não tem o layout | falha | Use um layout da skill do tema do slide. |
| Falta o campo | falha | Preencha o campo obrigatório do layout. |
| Media not found | falha | Coloque o arquivo na pasta da apresentação, em `assets/images`, `assets/videos` ou `assets/audio`, ou corrija o nome. |
| page-blocks-embedding | aviso | O site do slide `pagina` proíbe ser embutido. Acrescente `captura` ao slide ou use o layout `captura`. |
| page-unreachable | aviso | O site do slide `pagina` não respondeu. Confira a URL e acrescente `captura` como reserva. |
| Brand logo not found | falha | Corrija o caminho em `[marca]` ou copie o logo para `assets/brand/`. |
| Brand color ... hexadecimal | falha | Escreva a cor como `#RRGGBB`. |
| slidesfy.json is not valid JSON | falha | Corrija o JSON na posição indicada: aspas duplas, vírgulas, colchetes. |
| Field is not part of layout | aviso | O campo é de outro layout ou tema. Renomeie ou leve o conteúdo para a `fala`. |
| No speaker note | aviso | Escreva a `fala`. |
| Layout reads the corpo field | aviso | Escreva o campo `corpo` ou troque de layout. |
| No parts | aviso | Marque o começo de cada parte com `parte`. |

O doctor sai com o exit code 10 quando algum slide falha. Sem `slidesfy` instalado, a tool MCP `slides_doctor` devolve o mesmo diagnóstico.

## Subir o servidor

```bash
slidesfy serve caminho/da/pasta              # sempre em http://localhost:4321/
slidesfy serve caminho/da/pasta --port 5000
```

No Hub da Promovaweb, `npm run slidesfy -- serve caminho/da/pasta` faz o mesmo. O servidor aceita qualquer nome de host, então o painel abre pelo IP, pelo nome da máquina ou pelo Tailscale.

| Tela | Endereço |
| --- | --- |
| Biblioteca | `/` |
| Painel do apresentador | `/<pasta>/painel` |
| Janela do público | `/<pasta>` |
| Impressão | `/<pasta>/imprimir`, com `?notas` opcional |

## Conferência na tela

1. Abra a tela de impressão de cada apresentação alterada. Ela mostra todos os slides em sequência, sem animação.
2. Procure texto muito reduzido: é sinal de slide cheio demais. Divida o slide.
3. Confira que nenhum texto entra na área da câmera, que o painel mostra com um contorno tracejado.
4. Abra o painel e passe pelos slides com a seta, lendo a `fala` de cada um.
5. Em ambiente com navegador automatizado, capture a tela de impressão e confira os slides um a um.

## Entrega

Informe a pasta, o número de slides, as partes, o tema, o resultado do doctor e o endereço do painel. Liste o que ficou sem fonte no material. Não declare a apresentação pronta sem o doctor limpo e a tela de impressão conferida.
