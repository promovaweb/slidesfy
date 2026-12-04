---
name: slidesfy-theme
description: Cria ou altera um tema do Slidesfy, o framework de slides da Promovaweb. Use quando a pessoa pedir um tema novo de slides, uma variação de um tema existente, um visual diferente para um curso, um tema em outra proporção (16:9 ou 6:5) ou uma mudança na aparência de um tema. Um tema traz layouts, campos, aparência, prints e a própria skill. Não use para escrever o conteúdo de uma apresentação (skill slidesfy) nem para acrescentar um layout a um tema (skill slidesfy-layout).
---

# Slidesfy: criar ou alterar um tema

Um tema do Slidesfy é um pacote: proporção, layouts com os campos, componentes React, estilos, um projeto de exemplo (`themes/<tema>/slidesfy.json`), um modelo completo (`modelo.json`), prints reais e uma skill `slidesfy-theme-<tema>` gerada da definição. Todos os temas seguem o design system da Promovaweb.

## Leitura prévia

- `docs/themes.md`, também em `slidesfy --skill themes`: elementos comuns, área da câmera e o passo a passo.
- `src/slides/themes/tipos.ts`: o contrato `TemaDef`, `LayoutDef` e `CampoDef`.
- Um tema próximo do pedido, por inteiro: `definicao.ts`, `Tema.tsx` e `tema.css`. O `editorial` e o `technical` são bons modelos de tema com layouts próprios.
- `src/web/app/pecas.tsx`: as peças compartilhadas (campos, texto em Markdown, listas com avanço, imagem, trilha, rodapé).
- `brand/`: cores, fontes e logos da marca.

## Regras

1. **Design system da Promovaweb.** Manrope e Inter, cores da marca, logo da Promovaweb. Um tema fora da marca precisa de pedido explícito e diz isso na `aparencia`.
2. **Área da câmera livre.** O conteúdo de texto fica dentro de `.corpo`, que já termina acima da área reservada. Nenhum texto fora de `.corpo` pode cair no canto da câmera. Formas e fundos podem.
3. **Rodapé em todo slide.** Toda seção leva `<Rodape ctx={ctx} />`, com o logo do projeto no canto oposto ao da câmera. O número do slide não aparece na tela: ele fica no painel.
4. **Estilos sob a classe do tema.** Use os nomes semânticos compartilhados definidos em `base.css`. Cada tema herda ou substitui o padrão do vocabulário. Coloque os valores literais no bloco de tokens e consuma as variáveis com `var()`. Use `--f-titulo`, `--f-texto` e `--f-mono` para as famílias. Registre os defaults do tema em `palette.ts` para aparecerem na skill e na vitrine.
5. **Movimento com versão parada.** Entrada com `transform` e `opacity`, e nada se move com `prefers-reduced-motion`.
6. **Campos com nomes simples.** Minúsculas, sem acento, iguais entre layouts quando significam a mesma coisa (`titulo`, `apoio`, `itens`).
7. **Exemplo completo.** Todo layout tem `exemplo` com todos os campos, porque ele vira a apresentação de exemplo, os prints e o exemplo da skill.
8. **Código em inglês, texto em português.** Identificadores novos e comentários em inglês; descrições, quando usar e cuidados em português, porque viram a skill.

## Passos

1. **Definir o uso.** Levante onde o tema será usado (sala, palco, vídeo, impressão, rede social), a proporção e o tom. Escreva em uma frase.
2. **Desenhar os layouts.** Liste os layouts com a função de cada um e os campos. Mostre a lista à pessoa antes de programar quando o tema for novo.
3. **Escrever a definição.** Em `src/slides/themes/<tema>/definicao.ts`, declare `proporcoes` com a proporção padrão primeiro e `tamanhos` com 1920 × 1080 em 16:9 e 1296 × 1080 em 6:5. Inclua a aparência, o uso, os cuidados, o roteiro e os layouts.
4. **Escrever os componentes.** `Tema.tsx` com um componente por layout, usando as peças de `pecas.tsx`.
5. **Escrever os estilos.** `tema.css`, importando `../base.css` em `Tema.tsx`.
6. **Registrar.** Acrescente o tema a `src/slides/themes/definicoes.ts` e a `src/web/app/temas.ts`.
7. **Gerar.** `bun run themes:generate` cria a skill, a apresentação de exemplo e o README da vitrine. `bun run themes:previews` tira os prints.
8. **Conferir.** Rode `bun run src/main.ts doctor themes/<tema> --fit --ratio 16:9` e repita com `--ratio 6:5`. Confira o encaixe, a área da câmera e o contraste nos prints das duas proporções.
9. **Testar e validar.** `bun run validate`.
10. **Documentar.** Acrescente o tema ao catálogo de `docs/themes.md`, à tabela de escolha da skill `slidesfy` e ao `CHANGELOG.md`.

## Saída

Informe o nome e o id do tema, a proporção padrão, os layouts, as escolhas de cor e fonte, o resultado do doctor nas duas proporções, os prints conferidos e os arquivos alterados.
