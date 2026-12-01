# Apresentando

`slidesfy serve` sobe o servidor da pasta de slides. As telas abrem no navegador:

| Tela | Endereço | Para quem |
| --- | --- | --- |
| Biblioteca | `/` | Você, para escolher a apresentação. |
| Painel do apresentador | `/a/<aula>/painel` | Você, durante a aula. |
| Janela do público | `/a/<aula>` | A turma, no projetor ou na chamada. |
| Impressão | `/a/<aula>/imprimir` | O PDF da aula. |

O servidor aceita qualquer nome de host. O painel abre pelo IP, pelo nome da máquina ou pelo Tailscale, em outro computador ou no celular, e todas as janelas da mesma apresentação ficam no mesmo slide.

## O painel

O painel mostra o slide no ar à esquerda, com os controles logo abaixo. À direita ficam o tempo, a fala do slide e os dois próximos slides. Embaixo, a linha do tempo reúne todos os slides por parte.

| Controle | Teclado |
| --- | --- |
| Avançar um item ou um slide | seta para a direita ou espaço |
| Voltar | seta para a esquerda |
| Parte seguinte e parte anterior | setas para baixo e para cima |
| Primeiro e último slide | Home e End |
| Ligar e pausar o cronômetro | T |
| Tela cheia | F, ou dois cliques no slide |

O cronômetro guarda o tempo mesmo se a página recarregar. Com `duracao_minutos` no `slidesfy.toml`, a régua de ritmo compara o tempo decorrido com o ponto onde o slide atual deveria estar, e a frase ao lado diz se você está adiantado, no ritmo ou atrasado. Na linha do tempo, o marcador "Agora" mostra o slide no ar e o marcador "Previsto" mostra onde você deveria estar.

Um clique numa miniatura leva a turma direto para aquele slide.

## A janela do público

A janela do público mostra um slide por vez, com a transição na direção do avanço. Um clique avança, dois cliques alternam a tela cheia e a tecla P abre o painel. Arrastar o mouse desenha sobre o slide, nas duas janelas; o botão direito apaga o desenho daquele slide.

## A câmera

Cada tema deixa sem texto um retângulo de 448 × 252 pixels no canto inferior direito, a 40 pixels das bordas. Na edição da aula gravada, a imagem da câmera entra nesse canto sem cobrir nada importante. No painel, o slide no ar mostra o contorno tracejado dessa área. Para usar o canto esquerdo, defina `camera = "esquerda"` no `slidesfy.toml`; para desligar a reserva, `camera = false`.

## Imprimir

A tela de impressão mostra todos os slides em sequência, sem animação. Use a impressão do navegador e escolha salvar em PDF. Com `?notas` no endereço, cada página traz a fala embaixo do slide.
