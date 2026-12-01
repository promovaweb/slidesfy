# Changelog

Formato baseado em Keep a Changelog. Versões seguem SemVer.

## [0.1.0] - 2026-12-01

Primeira versão pública do Slidesfy, o framework de slides da Promovaweb.

### Adicionado

- Binário `slidesfy` com CLI, TUI e servidor MCP, criado a partir do Termfy Starter Kit.
- `slidesfy serve`: servidor de apresentação para uma pasta de slides, com biblioteca, janela do público, painel do apresentador e impressão em PDF. Aceita qualquer nome de host, sincroniza as janelas por WebSocket e atualiza ao salvar um Markdown.
- Formato de slides em Markdown com um bloco de frontmatter por slide, cabeçalho por apresentação e `slidesfy.toml` por coleção.
- Nove temas com layouts próprios: `padrao`, `escuro`, `lousa`, `editorial`, `tecnico`, `pitch` e `minimo` em 16:9; `classico` e `cartaz` em 4:3. Uma apresentação pode misturar temas pelo campo `tema`.
- Área reservada para a câmera da gravação no canto inferior direito, configurável por `camera`, e número do slide em todos os slides.
- Ajuste automático do tamanho do texto, sem limite de slides nem de texto.
- Painel do apresentador com fala, cronômetro, régua de ritmo, os dois próximos slides, linha do tempo por partes com marcadores de tempo real e previsto, ícones e tela cheia.
- Janela do público com transições, tela cheia por clique duplo e desenho sobre o slide.
- `slidesfy doctor`: diagnóstico de cada slide da pasta, com exit code 10 quando um slide falha, e a aba Slides da TUI com o mesmo diagnóstico.
- `slidesfy themes`: catálogo de temas, e a aba Themes da TUI.
- Tools MCP `slides_doctor`, `themes_list` e `theme_show`.
- Skills `slidesfy`, `slidesfy-tema`, `slidesfy-layout` e uma `slidesfy-tema-<tema>` por tema, gerada da definição do tema.
- Vitrine em `themes/`, com uma apresentação de exemplo e os prints reais de cada layout de cada tema.
- Documentação embutida com os tópicos `slides` e `themes`.
