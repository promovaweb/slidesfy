# Escolhendo o tema

O tema decide a aparência e a estrutura dos slides. Cada tema tem layouts próprios, com campos próprios. Por isso a escolha vem antes da escrita: os slides seguem os layouts do tema escolhido.

## Os dez temas

| Tema | Proporção padrão | Quando usar |
| --- | --- | --- |
| `default` | 16:9 | Aula da Promovaweb, sala clara, material que vira PDF. |
| `dark` | 16:9 | Palco, sala escura, vídeo com o apresentador sobreposto. |
| `chalkboard` | 16:9 | Clima de quadro de giz, oficina, iniciantes. |
| `editorial` | 16:9 | Palestra de ideias, relatório com números, texto corrido. |
| `technical` | 16:9 | Programação, comandos e configuração. |
| `pitch` | 16:9 | Venda de um plano, curso ou serviço. |
| `minimal` | 16:9 | Fala curta, com a voz carregando o conteúdo. |
| `classic` | 6:5 | Aulas e treinamentos presenciais. |
| `poster` | 6:5 | Abertura de evento, vinheta, peça em 6:5. |
| `changelog` | 16:9 | Vídeo de changelog de uma versão de sistema. |

O default, o dark e o chalkboard compartilham os mesmos 18 layouts e mudam só a aparência. Os outros sete têm layouts próprios. Em qualquer tema, use o seletor do painel para escolher 16:9 ou 6:5.

![Slide de código do tema Technical](imagens/tecnico-03-codigo.png)

![Slide de números do tema Editorial](imagens/editorial-06-dados.png)

![Cartões de benefícios do tema Pitch](imagens/pitch-04-beneficios.png)

![Lista de prática do tema Chalkboard](imagens/lousa-08-pratica.png)

![Duas colunas do tema Classic](imagens/classico-04-duas-colunas.png)

![Número do tema Poster](imagens/cartaz-03-numero.png)

![Palavra do tema Minimal](imagens/minimo-03-palavra.png)

![Comparação do tema Dark](imagens/escuro-07-comparacao.png)

## Consultar um tema

```bash
slidesfy themes             # todos os temas
slidesfy themes editorial   # layouts e campos do editorial
```

A saída lista cada layout com o uso e os campos, com um asterisco nos obrigatórios. A aba Themes da TUI mostra o mesmo catálogo. No repositório do Slidesfy, a pasta `themes/` traz uma apresentação de exemplo de cada tema, com um slide por layout. Os prints de cada layout ficam ao lado.

## A família default

Sete temas usam os mesmos layouts, com os mesmos campos: `default`, `dark`, `chalkboard`, `gradient`, `blocks`, `paper` e `neon`. Cada um tem cores, formas, fundo e tipografia próprios. Um projeto escrito para um deles abre em qualquer outro só com a troca do campo `tema`, e um template da família vira projeto em qualquer um dos sete com `slidesfy init <projeto> --template <nome> --theme <tema>`. O `slidesfy themes` marca esses temas com `default family`. Os demais (`editorial`, `technical`, `pitch`, `minimal`, `classic`, `poster` e `changelog`) têm layouts próprios.

## Misturar temas

Uma aula da Promovaweb no tema default pode precisar de um slide de código. Esse slide recebe `tema: technical` e usa um layout do technical. Os demais seguem no default. A trilha continua acompanhando as partes da aula. A área da câmera aparece nos slides em 16:9.

## O que todos os temas têm em comum

- As fontes Manrope e Inter e a paleta padrão, que o `[marca]` do projeto troca pelas cores dele. O chalkboard é a exceção, com letras de giz.
- A área sem texto no canto da câmera.
- O logo do projeto, quando ele existe, no canto oposto ao da câmera. O número do slide fica só no painel.
- O ajuste automático do texto.
- A animação de entrada na janela do público. Ela fica desligada quando o sistema pede menos movimento.
