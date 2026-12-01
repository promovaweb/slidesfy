# Marca do Slidesfy

Esta pasta guarda a identidade visual do Slidesfy e as fontes que o binário embute. O logo que aparece nos slides é o de cada projeto, declarado em `[marca]` do `slidesfy.toml`.

| Arquivo | Uso |
| --- | --- |
| `logo/icon.svg` | Ícone do Slidesfy: um slide sobre um suporte, com o canto da câmera destacado. |
| `logo/logo-light.svg` e `logo/logo-dark.svg` | Logo do Slidesfy, com o ícone e o nome em Manrope, para fundo claro e escuro, com PNG ao lado. Gerados por `bun run brand:logo`. |
| `logo/icon-*w.png` e `logo/icon.png` | O ícone em PNG, para o README, o ebook e os favicons. |
| `logo/promovaweb-logo-light.png` e `logo/promovaweb-logo-dark.png` | Logo da Promovaweb, mantenedora do projeto. O binário não os usa. |
| `fonts/` | Manrope e Inter, com as licenças OFL, usadas pelos temas e pelo ebook. |
| `colors/`, `tokens.json`, `typography/` | Paleta e tipografia herdadas do Termfy Starter Kit para a TUI. |

As cores do ícone são as da Promovaweb: fundo profundo `#00161E`, turquesa `#01E3C4` e menta `#C6F4ED`. Os temas dos slides usam a mesma paleta, descrita em `docs/themes.md`.
