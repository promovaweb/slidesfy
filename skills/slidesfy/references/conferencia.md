# Rodar, conferir e entregar

## Subir o Slidesfy

Pela raiz do Hub da Promovaweb:

```bash
npm run slidesfy -- caminho/da/pasta-de-slides
```

De dentro da pasta de slides, em qualquer máquina com o Bun e o Slidesfy:

```bash
bun /caminho/do/slidesfy/bin/slidesfy
```

O terminal mostra o endereço, por padrão `http://localhost:4321/`. Use `--porta` para trocar a porta. O servidor lê os arquivos a cada pedido: depois de salvar um `conteudo.md`, as janelas abertas atualizam.

## Telas

| Tela | Endereço |
| --- | --- |
| Biblioteca | `/` |
| Painel do apresentador | `/a/<pasta>/painel` |
| Janela do público | `/a/<pasta>` |
| Impressão | `/a/<pasta>/imprimir`, com `?tema=` e `?notas` opcionais |

## Conferência

1. Abra a biblioteca e confirme o número de slides e de partes de cada apresentação.
2. Abra a tela de impressão no tema da coleção. Ela mostra todos os slides em sequência.
3. Em cada slide, confira: nenhum texto cortado nem encostado no rodapé, título em até três linhas, trilha de partes inteira no alto.
4. Procure o aviso "Tipo de slide desconhecido", que indica erro de digitação no tipo.
5. Compare o texto da tela com o `conteudo.md`. Um campo ausente na tela costuma ter o nome escrito sem acento ou sem maiúscula.
6. Abra o painel e passe por todos os slides com a seta, lendo a fala de cada um.
7. Em ambiente com navegador automatizado, meça por script se algum elemento do corpo do slide passa da área de 1920 × 1080 ou do topo do rodapé.

## Correções comuns

| Sintoma | Correção |
| --- | --- |
| Texto encosta no rodapé | Encurte o texto ou divida o slide. |
| Título em quatro linhas ou mais | Reescreva com menos de 60 caracteres. |
| Trilha sai da largura | Encurte os nomes das partes ou reduza para cinco. |
| Itens não aparecem | Confira os dois espaços de recuo dos subitens. |
| Slide sem etiqueta esperada | Defina **Rótulo** no slide ou a entrada em `[rotulos]`. |

## Entrega

Informe a pasta, o número de slides, as partes, o tema e o endereço do painel. Liste o que ficou sem fonte no material. Não declare a apresentação pronta sem ter aberto a tela de impressão.
