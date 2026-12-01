---
name: slidesfy-tipo
description: Cria ou altera um tipo de slide do Slidesfy, o framework de slides da Promovaweb em React. Use quando o conteúdo de uma apresentação não cabe nos tipos existentes e a pessoa pedir um layout novo, como slide de imagem, bloco de código, tabela, vídeo ou texto livre, ou quando pedir mudança na composição de um tipo existente. Não use para escrever o conteúdo de uma apresentação nem para mudar cores e fontes: isso é das skills slidesfy e slidesfy-tema.
---

# Slidesfy: tipos de slide

Um tipo de slide é um layout do Slidesfy com um conjunto de campos. O tipo vale para todas as coleções e todos os temas. O código fica em `slidesfy/src/`.

## Leitura prévia

- `slidesfy/ESQUEMA.md`, para os campos e os limites dos tipos existentes.
- `slidesfy/GUIA.md`, seções "Tipos de slide", "Sistema visual" e "Como alterar o layout".
- `slidesfy/src/app/Slide.tsx`, que desenha cada tipo.
- `slidesfy/src/app/tema.css`, com os estilos e as variáveis dos temas.
- `slidesfy/src/conteudo.ts`, que lê o Markdown, define etiquetas e conta os itens por avanço.

## Regras

1. **Genérico por construção.** O tipo novo recebe um nome de função, como `imagem` ou `codigo`, e serve a qualquer curso. Nome de curso ou de produto não entra no nome do tipo.
2. **Campos em Markdown simples.** O tipo usa campos de texto e de lista do esquema. Formato novo de campo só entra com mudança no leitor, com teste.
3. **Tema por variável.** O estilo usa as variáveis do bloco `.tema`. Cor fixa e nome de fonte fixo ficam fora da regra do tipo.
4. **Área do slide.** O layout cabe em 1920 × 1080, com margens de 120 px nas laterais, e funciona com o texto no limite que o esquema vai registrar.
5. **Movimento com versão parada.** Animação de entrada usa `transform` e `opacity` e respeita `prefers-reduced-motion`.
6. **Compatibilidade.** Um tipo existente não muda de nome nem perde campo. Para substituir tipos, mantenha os nomes antigos funcionando.
7. **Arquivos de mídia.** Imagem e vídeo ficam na pasta da apresentação e são servidos pelo servidor do Slidesfy. Nada de endereço externo.

## Passos

1. **Descrever o tipo.** Escreva o nome, a função, os campos obrigatórios e opcionais, os limites de texto e um exemplo de Markdown. Mostre à pessoa antes de programar quando o tipo for novo.
2. **Leitor.** Em `slidesfy/src/conteudo.ts`, acrescente a etiqueta padrão em `rotulosPadrao`, quando houver, e o tipo em `tiposComPassos`, quando os itens entrarem um por avanço. Tipo com arquivo de mídia pede uma rota nova em `slidesfy/src/servidor.ts`.
3. **Componente.** Acrescente o caso ao `switch` de `slidesfy/src/app/Slide.tsx`, reutilizando `Titulo`, `Rotulo` e `Itens`. Slide de fundo escuro entra no conjunto `escuros`.
4. **Estilo.** Acrescente as regras em `slidesfy/src/app/tema.css`, com seletor iniciado por `.slide`, e a entrada de cada elemento na seção de movimento.
5. **Teste.** Acrescente um caso em `slidesfy/src/conteudo.test.ts` para o que mudou no leitor e rode `npm run slidesfy:test` pela raiz do Hub.
6. **Conferir nos três temas.** Crie um slide de exemplo com o texto no limite, abra `/a/<pasta>/imprimir` com `?tema=padrao`, `?tema=escuro` e `?tema=lousa`, e confira que nada sai da área. Olhe a janela do público para ver a entrada do slide.
7. **Documentar.** Registre o tipo em `slidesfy/ESQUEMA.md` (campos e limites), em `slidesfy/GUIA.md` (composição) e nas referências `esquema.md` e `tipos-de-slide.md` da skill `slidesfy`. Retire o item da seção "O que o formato ainda não cobre" do esquema.

## Tipos previstos

Estes tipos ainda não existem e são os próximos candidatos:

| Tipo | Função | Campos sugeridos |
| --- | --- | --- |
| `imagem` | Foto, captura de tela ou diagrama, cheio ou ao lado do título | Título, Imagem, Legenda, Posição |
| `codigo` | Trecho de código com realce | Título, Linguagem, Código |
| `lista` | Lista genérica, no lugar de `aplicativo`, `software-house` e `plano` | Título, Itens, Marcador |
| `tabela` | Tabela pequena | Título, Colunas, Linhas |
| `livre` | Markdown comum dentro do slide | Título, Texto |

## Saída

Informe o nome do tipo, os campos, os limites conferidos, o resultado nos três temas, os testes rodados e os arquivos alterados, com um exemplo de Markdown pronto para copiar.
