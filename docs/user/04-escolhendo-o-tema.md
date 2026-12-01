# Escolhendo o tema

O tema decide a aparência e a estrutura dos slides. Cada tema tem layouts próprios, com campos próprios. Por isso a escolha vem antes da escrita: os slides seguem os layouts do tema escolhido.

## Os nove temas

| Tema | Proporção | Quando usar |
| --- | --- | --- |
| `padrao` | 16:9 | Aula da Promovaweb, sala clara, material que vira PDF. |
| `escuro` | 16:9 | Palco, sala escura, vídeo com o apresentador sobreposto. |
| `lousa` | 16:9 | Clima de quadro de giz, oficina, iniciantes. |
| `editorial` | 16:9 | Palestra de ideias, relatório com números, texto corrido. |
| `tecnico` | 16:9 | Programação, comandos e configuração. |
| `pitch` | 16:9 | Venda de um plano, curso ou serviço. |
| `minimo` | 16:9 | Fala curta, com a voz carregando o conteúdo. |
| `classico` | 4:3 | Projetor 4:3 e treinamento presencial. |
| `cartaz` | 4:3 | Abertura de evento, vinheta, peça em 4:3. |

O padrão, o escuro e a lousa compartilham os mesmos 18 layouts e mudam só a aparência. Os outros seis têm layouts pensados para o próprio uso.

![Slide de código do tema Técnico](imagens/tecnico-03-codigo.png)

![Slide de números do tema Editorial](imagens/editorial-06-dados.png)

![Cartões de benefícios do tema Pitch](imagens/pitch-04-beneficios.png)

![Lista de prática do tema Lousa](imagens/lousa-08-pratica.png)

![Duas colunas do tema Clássico, em 4:3](imagens/classico-04-duas-colunas.png)

![Número do tema Cartaz, em 4:3](imagens/cartaz-03-numero.png)

![Palavra do tema Mínimo](imagens/minimo-03-palavra.png)

![Comparação do tema Escuro](imagens/escuro-07-comparacao.png)

## Consultar um tema

```bash
slidesfy themes             # todos os temas
slidesfy themes editorial   # layouts e campos do editorial
```

A saída lista cada layout com o uso e os campos, com um asterisco nos obrigatórios. A aba Themes da TUI mostra o mesmo catálogo. No repositório do Slidesfy, a pasta `themes/` traz uma apresentação de exemplo de cada tema, com um slide por layout, e os prints de cada layout.

## Misturar temas

Uma aula da Promovaweb no tema padrão pode precisar de um slide de código. Esse slide recebe `tema: tecnico` e usa um layout do técnico. Os demais seguem no padrão. A trilha de partes, o número do slide e a área da câmera continuam em todos os slides.

## O que todos os temas têm em comum

- As fontes Manrope e Inter e as cores da Promovaweb. A lousa é a exceção, com letras de giz.
- A área sem texto no canto da câmera.
- O logo e o número do slide no canto oposto ao da câmera.
- O ajuste automático do texto.
- A animação de entrada na janela do público, desligada para quem pede menos movimento no sistema.
