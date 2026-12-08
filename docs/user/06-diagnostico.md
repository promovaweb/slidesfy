# Diagnóstico

O `slidesfy doctor` lê cada apresentação da pasta e confere cada slide contra a estrutura do tema dele. Rode antes de apresentar e depois de cada mudança grande.

```bash
slidesfy doctor caminho/do/curso
```

Para conferir se cada página cabe em 6:5, rode
`slidesfy doctor caminho/do/curso --fit --ratio 6:5`. Use `--ratio 16:9`
para testar o outro formato. A escolha vale para aquela execução.

```text
Meu curso
/home/voce/meu-curso
2 presentations, 25 slides, 1 failures, 2 warnings

✓ meu-curso  Comece com o que você tem  (12 slides, 4 parts, theme default)
✗ aula-02  O problema certo  (13 slides, 4 parts, theme padrao, tecnico)
    ✗ slide 07 imagem: Image not found: tela.png
    ! slide 09 ideia: No speaker note (fala).
```

## O que falha

Uma falha impede o slide de ser desenhado direito:

| Achado | O que fazer |
| --- | --- |
| Tema desconhecido | Use um tema de `slidesfy themes`. |
| O tema não tem o layout | Use um layout do tema do slide. |
| Falta um campo obrigatório | Preencha o campo. |
| Mídia não encontrada | Coloque o arquivo na pasta da apresentação, em `assets/images`, `assets/videos` ou `assets/audio`, ou corrija o nome. |
| Logo da marca não encontrado | Confira o caminho de `logo` e `logo_escuro` em `marca`. |
| Cor da marca inválida | Escreva a cor em hexadecimal, como `#15626A`. |
| slidesfy.json inválido | Corrija o JSON no ponto indicado: aspas duplas, vírgula entre os itens e nenhuma vírgula depois do último. |

## O que gera aviso

Um aviso não quebra o slide, mas merece atenção: um campo que o layout não usa e que fica de fora, um slide sem fala, um layout de texto livre sem texto e uma apresentação longa sem partes. Um projeto sem `titulo` também gera aviso. Num slide `pagina`, o doctor consulta a URL: `page-blocks-embedding` avisa que o site proíbe ser mostrado dentro de outra página (`X-Frame-Options` ou `frame-ancestors`) e `page-unreachable` avisa que o site não respondeu a tempo. Nos dois casos, acrescente uma `captura` ao slide. Sem rede, a consulta vira aviso e o diagnóstico segue. O doctor também indica tokens desconhecidos, cores de `estilo` inválidas, fontes sem nome, pesos inválidos e arquivos locais de fonte ausentes.

## Raiz com templates

Numa raiz, o doctor confere também cada template de `_templates/`, numa seção `Templates (_templates/)` depois das apresentações. Os achados dos templates contam no resultado. Uma raiz só com templates gera aviso, não falha.

## Na TUI

Abrir `slidesfy` sem argumentos dentro da pasta do curso mostra o mesmo diagnóstico na aba Slides: o resumo da coleção, a tabela das apresentações e os achados da apresentação selecionada, slide por slide. A aba atualiza sozinha quando você salva um arquivo. A tecla `r` diagnostica de novo e a tecla `s` sobe ou para o servidor de apresentação, com o endereço no resumo.

## Em scripts

Com `--json`, o doctor devolve o diagnóstico completo. Quando algum slide falha, o comando sai com o exit code 10, o que permite barrar uma publicação com slide quebrado.
