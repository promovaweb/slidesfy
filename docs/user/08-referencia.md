# Referência

## Commands

| Command | Função |
| --- | --- |
| `slidesfy` | Abre a TUI na aba Slides, com o diagnóstico da pasta atual. |
| `slidesfy serve [pasta] [--port <porta>]` | Sobe o servidor de apresentação. |
| `slidesfy doctor [pasta]` | Diagnostica cada slide da pasta e o ambiente. |
| `slidesfy doctor --env` | Diagnostica só o ambiente. |
| `slidesfy themes [tema]` | Lista os temas ou mostra os layouts e campos de um tema. |
| `slidesfy mcp` | Sobe o servidor MCP por stdio. |
| `slidesfy --skill [tópico]` | Imprime a documentação embutida. Os tópicos `slides` e `themes` cobrem o formato e os temas. |

Todo command aceita `--json`.

## Keys do `slidesfy.toml`

| Key | Padrão | Função |
| --- | --- | --- |
| `titulo` | nome da pasta | Nome da coleção. |
| `descricao` | vazio | Frase da coleção. |
| `acento` | `#15626A` | Cor de destaque. |
| `tema` | `padrao` | Tema dos slides sem outro tema. |
| `duracao_minutos` | `0` | Duração prevista de cada apresentação. |
| `porta` | `4321` | Porta do servidor. |
| `camera` | `"direita"` | Canto da câmera: `"direita"`, `"esquerda"` ou `false`. |
| `[rotulos]` | vazio | Etiqueta de cada layout. |
| `[partes_por_layout]` | vazio | Parte de cada layout. |

## Campos gerais do slide

| Campo | Função |
| --- | --- |
| `layout` | Layout do tema. Obrigatório. |
| `tema` | Tema do slide. |
| `fala` | Nota do apresentador. |
| `parte` | Abre uma parte. |
| `rotulo` | Troca a etiqueta do layout. |

## Telas do servidor

| Tela | Endereço |
| --- | --- |
| Biblioteca | `/` |
| Painel do apresentador | `/a/<aula>/painel` |
| Janela do público | `/a/<aula>` |
| Impressão | `/a/<aula>/imprimir` e `/a/<aula>/imprimir?notas` |

## Exit codes

| Código | Significado |
| --- | --- |
| 0 | Sucesso. |
| 1 | Falha inesperada. |
| 2 | Argumento ou option inválido. |
| 3 | Configuração inválida. |
| 6 | Pasta sem apresentação ou tema desconhecido. |
| 8 | A TUI precisa de um terminal interativo. |
| 10 | Algum slide não pode ser desenhado. |
| 130 | Interrompido. |
