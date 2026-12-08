# Apresentando

`slidesfy serve` sobe o servidor da pasta de slides. As telas abrem no navegador:

| Tela | Endereço | Uso |
| --- | --- | --- |
| Painel do apresentador | `/painel` | Você, durante a aula. |
| Janela do público | `/` | A turma, no projetor ou na chamada. |
| Impressão | `/imprimir` | O PDF da aula. |

Quando a pasta servida reúne vários projetos, um por subpasta, `/` mostra a biblioteca e cada apresentação ganha o nome da pasta no endereço: `/<pasta>/painel`, `/<pasta>` e `/<pasta>/imprimir`.

Na biblioteca, a faixa **Templates** lista os templates de `_templates/` da raiz e os nativos, separados das apresentações. Escolha um para abrir a tela de criação, informe a pasta e o título, e o projeto novo entra no catálogo. É o mesmo resultado de `slidesfy init <pasta> --template <nome>`. Quando o template serve em mais de um tema, a tela mostra um grupo de opções de tema, cada uma com o nome e as cores de fundo, título e destaque. O tema do template vem marcado; `Tab` chega ao grupo e as setas trocam a escolha. O projeto sai no tema escolhido, como em `slidesfy init <pasta> --template <nome> --theme <tema>`.

Ao iniciar, o terminal lista `Presenter` para o painel e `Audience` para a
janela do público. Use `localhost` no computador que executa o comando.
Em outro computador ou no celular, copie o link da interface que o
dispositivo consegue alcançar pela rede. Se o dispositivo estiver na sua
rede Tailscale, use o link `Tailscale`, que mostra o nome MagicDNS quando
disponível. Em uma biblioteca, os dois links abrem o catálogo para você
escolher a apresentação.

Execute `slidesfy serve` sem `--dev` para acessar os slides de outro
dispositivo. Com `--dev`, o Bun aceita apenas `localhost`. Todas as janelas
da mesma apresentação ficam no mesmo slide.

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

O cronômetro guarda o tempo mesmo se a página recarregar. Com `duracao_minutos` no `slidesfy.json`, a régua de ritmo compara o tempo decorrido com o ponto onde o slide atual deveria estar. A frase ao lado diz se você está adiantado, no ritmo ou atrasado. Na linha do tempo, o marcador "Agora" mostra o slide no ar e o marcador "Previsto" mostra onde você deveria estar.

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

A paleta também tem seis cores e três espessuras. Escolher uma cor volta para a caneta quando a ferramenta ativa não desenha. O botão **Limpar**, a tecla Delete ou o botão direito do mouse apagam todas as anotações do slide. As anotações ficam salvas no próprio slide, no `slidesfy.json`: ao voltar a um slide, ou ao abrir o projeto outro dia, elas continuam lá.

## Lousa entre os slides

Na linha do tempo, passe o mouse entre duas miniaturas: aparece um botão **+**, que insere uma lousa em branco ali. O botão **Nova lousa**, ao lado de Avançar, insere a lousa depois do slide atual. A tecla L faz o mesmo. O painel vai direto para a lousa nova.

A lousa é um slide como os outros, com o layout `lousa`, válido em todos os temas. O Slidesfy acrescenta o slide no `slidesfy.json`, e tudo o que você desenha com a paleta fica salvo no próprio slide, na chave `anotacoes`, a cada traço. Na aula seguinte, a lousa volta como você deixou.

```json
{ "layout": "lousa", "fundo": "preto", "titulo": "Esboço da arquitetura", "fala": "Desenhe o fluxo com a turma." }
```

| Campo | Função |
| --- | --- |
| `fundo` | `preto` (padrão, com um brilho que se move bem devagar na janela do público), `branco`, `quadro`, em verde de giz, ou `escuro`. |
| `titulo` | Título opcional no alto da lousa. |

Para tirar uma lousa, passe o mouse na miniatura dela, na linha do tempo, e clique na lixeira do canto. O painel pede confirmação e remove o slide com o desenho.

## A janela do público

A janela do público mostra um slide por vez, com a transição na direção do avanço. Um clique avança, dois cliques alternam a tela cheia e a tecla P abre o painel. Arrastar o mouse desenha com a caneta sobre o slide; o botão direito apaga as anotações daquele slide.

## A câmera

Use o seletor ao lado de **Exportar** para trocar a proporção da apresentação. O Slidesfy grava a escolha no `slidesfy.json` e atualiza a janela do público no mesmo slide.

## Trocar o tema

Num projeto de um tema da família `default` (`default`, `dark`, `chalkboard`, `gradient`, `blocks`, `paper` e `neon`), a barra do painel mostra o botão **Tema**, com o nome do tema atual, ao lado do seletor de proporção. Ele abre uma grade com uma miniatura por tema da família, desenhada com o slide que está no ar; um slide de página, captura, vídeo, tweet, áudio ou lousa usa o primeiro slide do projeto como amostra. O tema atual vem marcado. Escolha um tema e o Slidesfy grava o `tema` no `slidesfy.json`, fecha a grade e atualiza o painel e a janela do público sem recarregar. Um slide com `tema` próprio continua no seu tema.

Pelo teclado, `Tab` chega ao botão, `Enter` ou `Espaço` abre a grade, as setas andam entre as miniaturas, `Enter` escolhe e `Esc` fecha. Ao fechar, o foco volta ao botão. Um clique fora da grade também fecha. Um projeto de tema sem família, como o `changelog`, não mostra o botão, e o servidor de exportação também não.

Em 16:9, o slide reserva um retângulo de 448 × 252 pixels no canto inferior direito, a 40 pixels das bordas. O painel marca essa área com um contorno tracejado. Em 6:5, o slide usa a tela inteira. Para reservar o canto esquerdo, use `"camera": "esquerda"` no `slidesfy.json`. Para liberar o canto em 16:9, use `"camera": false`.

## Exportar

Na barra do painel, clique em **Exportar**. Escolha **Slides em PNG** para
baixar cada slide ou **PDF único** para baixar a apresentação inteira. Os
links aparecem no menu assim que os arquivos ficam prontos. O servidor
também guarda os arquivos na pasta `export/` do projeto. Pela CLI, sem `--out`, cada projeto também grava em `<projeto>/export/`, inclusive quando você exporta a raiz inteira.

A exportação preserva as anotações salvas e a proporção de cada slide. Vídeos
do YouTube aparecem como miniaturas ou cartões. Posts do X e áudios aparecem
como cartões. Um slide `pagina` sai com a primeira tela da página e um slide
`captura` sai pelo topo da imagem.

Para gerar o PDF com a fala, use a CLI:

```bash
slidesfy export minha-aula --format pdf --notes --ratio 6:5
```

A exportação precisa de Chrome ou Chromium na máquina que executa o Slidesfy.
Para instalar o Chromium nessa máquina, rode `npx playwright install chromium`.

## Imprimir

A tela de impressão mostra todos os slides em sequência, sem animação. Use a impressão do navegador e escolha salvar em PDF. Com `?notas` no endereço, cada página traz a fala embaixo do slide.
