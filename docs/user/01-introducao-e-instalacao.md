# Introdução e instalação

Uma aula costuma nascer como texto: um capítulo, um roteiro, a transcrição de um encontro. O Slidesfy deixa esse texto virar apresentação sem passar por um editor de slides. Cada slide é um bloco de frontmatter em um arquivo Markdown, com o layout e os campos do tema escolhido. O visual, as cores da marca e o movimento vêm do tema.

![Capa do tema Default](imagens/padrao-01-capa.png)

## O que o Slidesfy entrega

- **Servidor de apresentação.** `slidesfy serve` abre a coleção no navegador, com a biblioteca de apresentações, a janela do público, o painel do apresentador e a versão para imprimir em PDF.
- **Nove temas.** Cada tema tem layouts próprios, em 16:9 ou 4:3, e uma apresentação pode misturar temas.
- **Área da câmera.** Todo tema deixa o canto inferior direito sem texto, para a imagem da câmera entrar na edição da aula gravada.
- **Diagnóstico.** `slidesfy doctor` confere cada slide contra a estrutura do tema dele.
- **Agentes.** Skills e um servidor MCP ensinam um agente a escrever e converter slides em cada tema.

## Instalação

Baixe o binário da sua plataforma na página de releases do projeto, em `https://github.com/promovaweb/slidesfy/releases/latest`. Há versões para Linux (x64 e arm64), macOS (Intel e Apple Silicon) e Windows.

```bash
chmod +x slidesfy-linux-x64
sudo mv slidesfy-linux-x64 /usr/local/bin/slidesfy
slidesfy --version
```

Quem prefere rodar a partir do código precisa do Bun 1.4.4 ou mais novo:

```bash
git clone https://github.com/promovaweb/slidesfy.git
cd slidesfy && bun install
bun run src/main.ts --help
```

Para atualizar, troque o binário pelo da release nova. As apresentações não mudam, porque o Slidesfy só lê a pasta de slides.

## Os modos do binário

| Comando | O que abre |
| --- | --- |
| `slidesfy` | A TUI, com o diagnóstico dos slides da pasta atual. |
| `slidesfy serve` | O servidor de apresentação. |
| `slidesfy doctor` | O diagnóstico em texto ou `--json`. |
| `slidesfy themes` | O catálogo de temas. |
| `slidesfy mcp` | O servidor MCP para agentes. |
| `slidesfy --skill` | A documentação completa, embutida no binário. |
