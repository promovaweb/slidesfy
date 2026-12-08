# Referência

## Commands

| Command | Função |
| --- | --- |
| `slidesfy` | Abre a TUI na aba Slides, com o diagnóstico da pasta atual. |
| `slidesfy serve [pasta] [--port <porta>]` | Sobe o servidor de apresentação. |
| `slidesfy export [pasta]` | Exporta PNG e PDF de uma apresentação ou biblioteca. |
| `slidesfy doctor [pasta] [--fit] [--ratio <ratio>]` | Diagnostica cada slide da pasta e o ambiente. `--fit` verifica o encaixe em Chromium. |
| `slidesfy doctor --env` | Diagnostica só o ambiente. |
| `slidesfy themes [tema]` | Lista os temas, com a família, ou mostra os layouts e campos de um tema. |
| `slidesfy templates [nome]` | Lista os templates da raiz (`_templates/`) e os nativos, com os temas que cada um aceita, ou mostra um deles. |
| `slidesfy init <projeto> --template <nome> [--theme <tema>] [--root <raiz>]` | Cria um projeto a partir de um template da raiz ou nativo, no tema dele ou em outro tema da mesma família. |
| `slidesfy mcp` | Sobe o servidor MCP por stdio. |
| `slidesfy --skill [tópico]` | Imprime a documentação embutida. Os tópicos `slides` e `themes` cobrem o formato e os temas. |

Todo command aceita `--json`.

### Options de exportação

| Option | Efeito |
| --- | --- |
| `--format <formato>` | `png` por slide, `pdf` por apresentação ou `all` para ambos. O padrão é `all`. |
| `--out <pasta>` | Troca o destino. O padrão é `export/` na pasta informada. |
| `--notes` | Inclui a fala nas páginas do PDF. |
| `--ratio <ratio>` | Escolhe `16:9` ou `6:5` como proporção do projeto nesta exportação. |
| `--json` | Lista os caminhos absolutos dos arquivos por apresentação. |

## Chaves do `slidesfy.json`

| Chave | Padrão | Função |
| --- | --- | --- |
| `titulo` | nome da pasta | Título da apresentação. |
| `descricao` | vazio | Frase da apresentação. |
| `etiqueta` | vazio | Etiqueta acima do título. |
| `acento` | `#15626A` | Cor de destaque. |
| `tema` | `default` | Tema dos slides sem outro tema. |
| `proporcao` | padrão do tema | Formato do projeto, `"16:9"` ou `"6:5"`. |
| `duracao_minutos` | `0` | Duração prevista. |
| `camera` | `"direita"` | Canto da câmera: `"direita"`, `"esquerda"` ou `false`. |
| `rotulos` | vazio | Etiqueta de cada layout. |
| `partes_por_layout` | vazio | Parte de cada layout. |
| `marca` | vazio | `nome`, `logo`, `logo_escuro` e `cores` por papel: `primaria`, `profunda`, `destaque`, `destaque_escuro`, `fundo`. |
| `estilo` | vazio | Cores e fontes. Veja o [guia de customização](09-customizando.md). |
| `slides` | | Os slides, na ordem da apresentação. |

## Campos gerais do slide

| Campo | Função |
| --- | --- |
| `layout` | Layout do tema. Obrigatório. |
| `tema` | Tema do slide. |
| `proporcao` | Formato fixo do slide, `"16:9"` ou `"6:5"`. |
| `fala` | Nota do apresentador. |
| `parte` | Abre uma parte. |
| `rotulo` | Troca a etiqueta do layout. |
| `som` | Com `true`, o vídeo sai com som. |

O layout `lousa` vale em todos os temas, com os campos `lousa` (arquivo SVG), `fundo` (`preto`, o padrão, `branco`, `quadro` ou `escuro`) e `titulo`.

## Telas do servidor

| Tela | Endereço |
| --- | --- |
| Biblioteca | `/`, quando a pasta reúne vários projetos |
| Painel do apresentador | `/painel`, ou `/<pasta>/painel` na biblioteca |
| Janela do público | `/`, ou `/<pasta>` na biblioteca |
| Impressão | `/imprimir` e `/imprimir?notas`, ou `/<pasta>/imprimir` na biblioteca |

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
| 11 | Chrome ou Chromium indisponível para exportação. |
| 130 | Interrompido. |
