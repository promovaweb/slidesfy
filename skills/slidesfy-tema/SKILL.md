---
name: slidesfy-tema
description: Cria ou altera um tema visual do Slidesfy, o framework de slides da Promovaweb. Use quando a pessoa pedir um tema novo para os slides, uma variação de cores ou de fontes para um curso, um visual diferente para as apresentações, ou um ajuste nos temas padrao, escuro e lousa. Não use para escrever o conteúdo de uma apresentação: isso é da skill slidesfy.
---

# Slidesfy: temas

Um tema do Slidesfy troca cores, fontes, superfícies e a escala dos títulos. Ele não muda o layout dos tipos de slide nem o conteúdo. Todos os temas vivem em `slidesfy/src/app/tema.css`.

## Leitura prévia

- `slidesfy/GUIA.md`, seções "Sistema visual" e "Temas".
- O bloco `.tema` no começo de `slidesfy/src/app/tema.css`, que lista as variáveis de um tema.
- Os blocos `.tema-escuro` e `.tema-lousa` do mesmo arquivo, como exemplos.
- As referências de tema da skill `slidesfy`, em `slidesfy/skills/slidesfy/references/tema-*.md`.

## Regras

1. **Tema é um bloco de variáveis.** Comece redefinindo as variáveis do bloco `.tema`. Regras extras só entram quando a variável não alcança o efeito, como o traço de giz da lousa.
2. **O layout não muda.** Não altere posição, grade nem tamanho de área em um tema. Mudança de layout é da skill `slidesfy-tipo`.
3. **Contraste primeiro.** Texto com contraste de 4,5 para 1 sobre o fundo e títulos com 7 para 1.
4. **Fontes locais.** Fonte nova entra como arquivo em `slidesfy/src/app/fontes/`, com a licença ao lado. Nada de endereço externo.
5. **Marca.** Em tema para material oficial da Promovaweb, as cores e as fontes saem de `brand/`. Um tema fora da marca precisa dizer isso na referência dele.
6. **Movimento.** O tema não remove a versão sem animação de `prefers-reduced-motion`.

## Variáveis de um tema

| Variável | Função |
| --- | --- |
| `--bg`, `--sur`, `--perg` | Fundo dos slides claros, dos cartões e do slide de perguntas |
| `--pet`, `--deep` | Fundo de capa e fecho, e fundo de citação, número e abertura de parte |
| `--tit`, `--txt2`, `--sobre`, `--apoio-esc` | Título e texto sobre fundo claro, texto sobre fundo escuro e apoio sobre fundo escuro |
| `--tur`, `--turd`, `--ac` | Destaque, etiqueta sobre fundo claro e cor de destaque da coleção |
| `--bor`, `--trilha`, `--trilha-esc` | Bordas e cores da trilha de partes |
| `--forma`, `--forma2`, `--anel`, `--marca2` | Formas decorativas e marcador secundário |
| `--link-fundo`, `--link-txt` | Pílula do endereço no slide de convite |
| `--f-titulo`, `--f-texto`, `--peso-titulo`, `--escala-titulo` | Fontes, peso e escala dos títulos |

## Passos

1. **Definir o uso.** Levante onde o tema será usado (sala, palco, vídeo, impressão) e o tom desejado. Escreva isso em uma frase.
2. **Escolher a paleta e as fontes.** Parta de uma cor de fundo e derive as demais. Confira o contraste de cada par de texto e fundo.
3. **Criar o bloco.** Acrescente `.tema-nome{...}` em `tema.css` com as variáveis. Fonte nova recebe um `@font-face` ao lado do bloco.
4. **Registrar o tema.** Acrescente o nome à lista `temas` em `slidesfy/src/conteudo.ts`, ao seletor do painel em `slidesfy/src/app/Painel.tsx` e à regra do logo em `tema.css`, que define se o tema usa o logo para fundo claro ou escuro.
5. **Conferir.** Com o Slidesfy no ar, abra `/a/<pasta>/imprimir?tema=nome` em todas as apresentações de uma coleção real e confira que nenhum texto sai da área. Fonte mais larga ou mais estreita pede ajuste em `--escala-titulo`.
6. **Testar.** Rode `npm run slidesfy:test` pela raiz do Hub.
7. **Documentar.** Acrescente o tema à seção "Temas" de `slidesfy/README.md` e de `slidesfy/GUIA.md`, e crie `slidesfy/skills/slidesfy/references/tema-nome.md` com as mesmas seções das referências existentes: aparência, quando usar, como o tema lê o conteúdo e cuidados.

## Saída

Informe o nome do tema, o uso previsto, as cores e as fontes escolhidas, os pares de contraste conferidos, as apresentações verificadas e os arquivos alterados.
