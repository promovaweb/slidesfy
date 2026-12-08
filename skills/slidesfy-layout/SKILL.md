---
name: slidesfy-layout
description: Cria ou altera um layout de slide em um tema do Slidesfy, o framework de slides da Promovaweb. Use quando o conteúdo de uma apresentação não cabe nos layouts do tema escolhido e a pessoa pedir um layout novo (imagem, código, tabela, gráfico, vídeo, linha do tempo, citação com foto), ou quando pedir mudança na composição de um layout existente. Não use para escrever slides (skill slidesfy) nem para criar um tema inteiro (skill slidesfy-theme).
---

# Slidesfy: criar ou alterar um layout

Um layout é a composição de um tipo de slide dentro de um tema, com um conjunto de campos no objeto do slide. Cada tema tem os próprios layouts. Um layout novo entra no tema que precisa dele; quando vários temas precisam, ele entra em cada um, com a mesma lista de campos.

## Leitura prévia

- `docs/themes.md`, seção "Como criar um layout em um tema existente".
- A definição, os componentes e os estilos do tema: `src/slides/themes/<tema>/definicao.ts`, `Tema.tsx` e `tema.css`.
- `src/web/app/pecas.tsx`, com as peças compartilhadas.
- `src/slides/content.ts`, quando o layout exigir uma forma de campo nova.

## Regras

1. **Nome pela função.** O layout recebe um nome de função, como `linha-do-tempo` ou `tabela`, e serve a qualquer curso.
2. **Campos simples e coerentes.** Reaproveite os nomes já usados no tema (`titulo`, `apoio`, `itens`, `imagem`, `legenda`). As formas disponíveis são `texto`, `numero`, `lista`, `objetos` (com `chaves`), `markdown`, `codigo` e `imagem`.
3. **Corpo do slide.** Um layout de texto livre declara `corpo: true` e desenha `ctx.slide.corpo` com a peça `Texto`.
4. **Avanço por itens.** Um campo de lista que entra item por item recebe `passos: true` e é desenhado com a peça `Itens`.
5. **Área da câmera e rodapé.** O texto fica dentro de `.corpo`; a seção leva `<Rodape ctx={ctx} />`.
6. **Compatibilidade.** Um layout existente não muda de nome nem perde campo. Para substituir, mantenha o antigo funcionando.
7. **Mídia.** Imagem e vídeo entram pelo nome do arquivo, com a peça `Imagem`, que desenha `<video>` para arquivos de vídeo. O arquivo vem da pasta da apresentação ou de `assets/images`, `assets/videos` e `assets/audio`. Antes de criar um layout de vídeo, post, áudio, página da web ou captura de tela, confira os universais `video`, `tweet`, `audio`, `pagina` e `captura`, que já valem em todos os temas.

## Passos

1. **Descrever o layout.** Nome, função, quando usar, campos obrigatórios e opcionais, e um exemplo do objeto do slide em JSON. Mostre à pessoa antes de programar quando o layout for novo.
2. **Definição.** Acrescente o `LayoutDef` à lista de layouts do tema, com `exemplo` completo.
3. **Componente.** Acrescente a entrada ao objeto `layouts` de `Tema.tsx`.
4. **Estilo.** Acrescente as regras a `tema.css`, sob a classe do tema e do layout. Use os papéis de cor do vocabulário compartilhado e as fontes `--f-titulo`, `--f-texto` e `--f-mono`. Declare valores padrão no bloco de tokens do tema e use `var()` nas regras do layout. Preserve os overrides de `estilo` no JSON.
5. **Leitor.** Só quando surgir uma forma de campo nova: ajuste `content.ts` e o doctor em `src/slides/doctor.ts`, com teste em `tests/`.
6. **Gerar e conferir.** `bun run themes:generate`, `bun run themes:previews` e `bun run src/main.ts doctor themes`. Olhe o print do layout novo, com o texto no tamanho mais longo previsto.
7. **Validar.** `bun run validate`.
8. **Documentar.** Registre o layout no `CHANGELOG.md`. A skill do tema e a vitrine já saem atualizadas da geração.

## Saída

Informe o tema, o nome do layout, os campos, o exemplo em JSON pronto para copiar, o resultado do doctor, o print conferido e os arquivos alterados.
