# Apresentando

`slidesfy serve` sobe o servidor da pasta de slides. As telas abrem no navegador:

| Tela | Endereço | Uso |
| --- | --- | --- |
| Biblioteca | `/` | Você, para escolher a apresentação. |
| Painel do apresentador | `/<aula>/painel` | Você, durante a aula. |
| Janela do público | `/<aula>` | A turma, no projetor ou na chamada. |
| Impressão | `/<aula>/imprimir` | O PDF da aula. |

O servidor aceita qualquer nome de host. O painel abre pelo IP, pelo nome da máquina ou pelo Tailscale, em outro computador ou no celular. Todas as janelas da mesma apresentação ficam no mesmo slide.

## O painel

O painel mostra o slide no ar à esquerda, com os controles logo abaixo. À direita ficam o tempo, a fala do slide e os dois próximos slides. Embaixo, a linha do tempo reúne todos os slides por parte.

| Controle | Teclado |
| --- | --- |
| Avançar um item ou um slide | seta para a direita ou espaço |
| Voltar | seta para a esquerda |
| Inserir uma lousa depois do slide atual | L |
| Primeiro e último slide | Home e End |
| Ligar e pausar o cronômetro | T |
| Tela cheia | F, ou dois cliques no slide |

O cronômetro guarda o tempo mesmo se a página recarregar. Com `duracao_minutos` no `slidesfy.toml`, a régua de ritmo compara o tempo decorrido com o ponto onde o slide atual deveria estar. A frase ao lado diz se você está adiantado, no ritmo ou atrasado. Na linha do tempo, o marcador "Agora" mostra o slide no ar e o marcador "Previsto" mostra onde você deveria estar.

Um clique numa miniatura leva a turma direto para aquele slide.

## Anotar no slide

Abaixo do slide no ar fica a paleta de anotação. A ferramenta escolhida age sobre o slide do painel. Cada marca aparece na mesma hora na janela do público.

| Ferramenta | Tecla | O que faz |
| --- | --- | --- |
| Mouse livre | Esc | Solta o mouse, sem anotar. |
| Caneta | 1 | Traço livre. |
| Marca-texto | 2 | Faixa larga e transparente sobre o texto. |
| Seta | 3 | Arraste do começo à ponta da seta. |
| Círculo | 4 | Arraste para desenhar a elipse em volta de um ponto. |
| Retângulo | 5 | Arraste de um canto ao outro. |
| Check | 6 | Um clique deixa um ✓. |
| Xis | 7 | Um clique deixa um ✗. |
| Laser | 8 | Um ponto vermelho segue o mouse na janela do público e some quando o mouse sai do slide. |
| Lupa | 9 | Aumenta a região em volta do mouse, nas duas janelas. |
| Texto | 0 | Um clique abre uma caixa no ponto. Digite e tecle Enter; Esc desiste. A espessura escolhe o tamanho da letra. |
| Borracha | E | Apaga a marca sob o mouse. |

A paleta também tem seis cores e três espessuras. Escolher uma cor volta para a caneta quando a ferramenta ativa não desenha. O botão **Limpar**, a tecla Delete ou o botão direito do mouse apagam todas as anotações do slide. As anotações ficam guardadas por slide enquanto o servidor roda: ao voltar a um slide, elas continuam lá.

## Lousa entre os slides

Na linha do tempo, passe o mouse entre duas miniaturas: aparece um botão **+**, que insere uma lousa em branco ali. O botão **Nova lousa**, ao lado de Avançar, insere a lousa depois do slide atual. A tecla L faz o mesmo. O painel vai direto para a lousa nova.

A lousa é um slide como os outros, com o layout `lousa`, válido em todos os temas. O Slidesfy acrescenta o bloco no Markdown da aula e cria o arquivo em `lousas/lousa-01.svg`, na pasta da apresentação. Tudo o que você desenha com a paleta fica salvo nesse arquivo, a cada traço:

```markdown
---
layout: lousa
lousa: "lousas/lousa-01.svg"
fundo: "preto"
titulo: "Esboço da arquitetura"
fala: "Desenhe o fluxo com a turma."
---
```

| Campo | Função |
| --- | --- |
| `lousa` | Arquivo SVG do desenho, a partir da pasta da apresentação. Obrigatório. |
| `fundo` | `preto` (padrão, com um brilho que se move bem devagar na janela do público), `branco`, `quadro`, em verde de giz, ou `escuro`. |
| `titulo` | Título opcional no alto da lousa. |

O SVG guarda cada marca como forma vetorial, então abre em qualquer editor de imagem vetorial e no navegador. Os traços também ficam em JSON dentro do próprio arquivo. O Slidesfy os carrega de volta para você continuar desenhando na aula seguinte. Mudanças feitas em outro editor aparecem nas miniaturas e na impressão, mas o próximo traço feito no Slidesfy grava o arquivo de novo a partir dos traços dele.

## A janela do público

A janela do público mostra um slide por vez, com a transição na direção do avanço. Um clique avança, dois cliques alternam a tela cheia e a tecla P abre o painel. Arrastar o mouse desenha com a caneta sobre o slide; o botão direito apaga as anotações daquele slide.

## A câmera

Cada tema deixa sem texto um retângulo de 448 × 252 pixels no canto inferior direito, a 40 pixels das bordas. Na edição da aula gravada, a imagem da câmera entra nesse canto sem cobrir nada importante. No painel, o slide no ar mostra o contorno tracejado dessa área. Para usar o canto esquerdo, defina `camera = "esquerda"` no `slidesfy.toml`; para desligar a reserva, `camera = false`.

## Imprimir

A tela de impressão mostra todos os slides em sequência, sem animação. Use a impressão do navegador e escolha salvar em PDF. Com `?notas` no endereço, cada página traz a fala embaixo do slide.
