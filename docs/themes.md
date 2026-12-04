# Temas

Um tema do `{{bin}}` reúne os layouts, seus campos e a aparência dos slides.
Todos os temas oferecem 16:9 (1920 × 1080) e 6:5 (1296 × 1080). Você pode
trocar a proporção do projeto no painel ou usar `proporcao` no `slidesfy.json`.

## Catálogo

| Tema | Proporção padrão | Layouts | Para que serve |
| --- | --- | --- | --- |
| `default` | 16:9 | 18 | Aula da Promovaweb, clara, com capa e aberturas escuras. |
| `dark` | 16:9 | 18 | Os layouts do padrão com todos os slides em fundo escuro, para palco e vídeo. |
| `chalkboard` | 16:9 | 18 | Os layouts do padrão desenhados como quadro de giz. |
| `editorial` | 16:9 | 9 | Revista: manchetes enormes, fios, colunas e números. |
| `technical` | 16:9 | 9 | Aula técnica escura, com blocos de código e de terminal. |
| `pitch` | 16:9 | 7 | Apresentação comercial, do problema à chamada para ação. |
| `minimal` | 16:9 | 6 | Uma ideia por slide, com muito espaço vazio. |
| `classic` | 6:5 | 7 | Título e conteúdo para aulas e treinamentos. |
| `poster` | 6:5 | 7 | Tipografia enorme e blocos de cor, uma frase por slide. |
| `changelog` | 16:9 | 10 | Vídeo de changelog com capa da release, mudanças por tipo e linha do tempo das versões. |

`{{bin}} themes` lista os temas e `{{bin}} themes <tema>` mostra os layouts e campos de um deles. A tool MCP `theme_show` devolve a mesma definição a um agente. A pasta `themes/` do repositório é a vitrine. Cada tema tem ali uma apresentação de exemplo, com um slide por layout. Os prints reais ficam em `themes/<tema>/preview/`.

## Skills por tema

Cada tema tem uma skill `slidesfy-theme-<tema>`, gerada da definição do tema por `bun run themes:generate`. A skill traz o quando usar, cada layout com os campos e um exemplo pronto, os layouts universais, um guia para customizar cores e fontes e um `modelo.json` com o projeto completo no tema, todas as opções preenchidas. Para pedir slides a um agente, cite o tema; ele carrega a skill correspondente.

## Elementos comuns

Todos os temas seguem o design system da Promovaweb e compartilham estas regras:

- **Marca:** Manrope nos títulos e Inter no texto, com a paleta padrão em petróleo `#003E51`, fundo profundo `#00161E`, turquesa `#01E3C4` e turquesa escuro `#15626A`. A chave `marca` aplica as cores por papel e põe o logo no rodapé. O chalkboard usa Caveat Brush e Patrick Hand. Os temas changelog usam o logo da Promovaweb como reserva. Nos demais, a área do logo fica vazia quando o projeto não fornece um arquivo.
- Em 16:9, o slide reserva para a câmera um retângulo de 448 × 252 px, a 40 px das bordas, no canto inferior direito por padrão. Em 6:5, o slide usa a tela inteira. A chave `camera` troca o lado ou desliga a reserva.
- **Rodapé:** o logo do projeto, quando ele existe, fica no canto oposto ao da câmera. O número do slide aparece só no painel do apresentador, nunca na tela do público.
- **Trilha:** os temas com cabeçalho mostram as partes da apresentação, com a parte atual destacada.
- O conteúdo das listas que passa do limite de itens segue em páginas de continuação. Rode `{{bin}} doctor --fit` para detectar páginas que excedem a área do layout.
- **Movimento:** na janela do público, a troca de slide desliza na direção do avanço e os elementos entram em sequência. Com `prefers-reduced-motion`, nada se move. O painel e as miniaturas ficam parados.

## Customização

Use o mesmo vocabulário de `estilo.cores` em todos os temas. O padrão de `fundo`, por exemplo, é grafite no changelog e claro no default. Cada vitrine em `themes/<tema>/` e cada skill de tema traz a tabela de valores e um exemplo de `estilo.temas.<tema>`. Em `estilo.fontes`, os papéis são `titulo`, `texto` e `mono`. Consulte a [referência de estilo](slides.md#cores-e-fontes-em-estilo) para arquivos de fonte e prioridade.

## Como os arquivos se organizam

```text
src/slides/themes/
├── tipos.ts              contrato de um tema: TemaDef, LayoutDef e CampoDef
├── definicoes.ts         registro das definições
├── palette.ts            inventário público de cores e fontes
├── base.css              vocabulário da paleta, fontes e estilos compartilhados
└── <tema>/
    ├── definicao.ts      proporção, aparência, uso, roteiro e layouts com campos e exemplos
    ├── Tema.tsx          um componente React por layout
    └── tema.css          estilos, todos sob a classe do tema
```

Os componentes usam as peças de `src/web/app/pecas.tsx`: leitura de campos, texto em Markdown, listas com avanço, imagem, trilha, logo e rodapé. O registro `src/web/app/temas.ts` liga cada definição aos componentes.

## Como criar um tema

1. Crie `src/slides/themes/<tema>/definicao.ts` com `proporcoes` (a padrão primeiro), `tamanhos`, aparência, uso e layouts. Cada layout traz descrição, uso, campos e um exemplo completo. `porPagina` pode fixar um limite único ou um limite para cada proporção.
2. Crie `Tema.tsx` com um componente por layout. Toda seção leva a classe `sf` e um `<Rodape>`. O conteúdo fica dentro de um elemento `.corpo`, que respeita a área da câmera.
3. Crie `tema.css` com seletores iniciados pela classe do tema e importe `../base.css`. No bloco de tokens, herde ou substitua os valores padrão do vocabulário. Ligue os papéis com `var()` e derive tons com `color-mix()`. Registre o seletor de overrides em `palette.ts`.
4. Registre o tema em `definicoes.ts` e em `src/web/app/temas.ts`.
5. Rode `bun run themes:generate` para criar a skill e a apresentação de exemplo. `bun run themes:previews` escreve os prints da proporção padrão em `preview/` e os da outra em `preview/16x9/` ou `preview/6x5/`.
6. Rode `{{bin}} doctor themes/<tema> --fit --ratio 16:9` e repita com `--ratio 6:5`. Confira nos prints o encaixe do texto e a área da câmera.
7. Acrescente o tema ao catálogo deste arquivo.

## Como criar um layout em um tema existente

Acrescente o layout à definição do tema, com campos e exemplo. Em `Tema.tsx`, crie o componente correspondente. Um campo de lista que entra item por item recebe `passos: true`. Depois, gere a skill, o exemplo e os prints, como num tema novo.

## O que não fazer

- Não coloque cor, tamanho de fonte ou HTML nos campos dos slides.
- Não copie um tema para dentro da pasta de um curso.
- Para fontes externas do projeto, declare a URL em `estilo.fontes.arquivos`.
- Não ponha texto na área da câmera.
- Não mostre a `fala` na janela do público.
