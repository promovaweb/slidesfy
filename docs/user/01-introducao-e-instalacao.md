# Introdução e instalação

Uma aula costuma começar como texto: um capítulo, um roteiro, a transcrição de um encontro. Com o Slidesfy, esse texto vira apresentação sem passar por um editor de slides. O projeto inteiro fica num arquivo, o `slidesfy.json`, escrito por um agente com o layout e os campos do tema escolhido. O visual, as cores da marca e o movimento vêm do tema.

![Capa do tema Default](imagens/padrao-01-capa.png)

## O que o Slidesfy entrega

- **Servidor de apresentação.** `slidesfy serve` abre a coleção no navegador, com a biblioteca de apresentações, a janela do público, o painel do apresentador e a versão para imprimir em PDF.
- **Nove temas.** Cada tema tem layouts próprios, em 16:9 ou 4:3. Uma apresentação pode misturar temas.
- **Área da câmera.** Os temas 16:9 deixam o canto inferior direito sem texto, para a imagem da câmera entrar na edição da aula gravada. Os temas 4:3 usam a tela inteira.
- **Diagnóstico.** `slidesfy doctor` confere cada slide contra a estrutura do tema dele.
- **Agentes.** Skills e um servidor MCP ensinam um agente a escrever o projeto em cada tema.

## Instalação

Com o Node.js 18 ou mais novo, instale pelo npm:

```bash
npm install -g @promovaweb/slidesfy
slidesfy --version
```

O pacote baixa o binário da sua plataforma na primeira execução e o guarda em `~/.slidesfy/bin/`. Para usar sem instalar, rode `npx @promovaweb/slidesfy`.

Sem Node.js, baixe o binário na página de releases do projeto, em `https://github.com/promovaweb/slidesfy/releases/latest`. Há versões para Linux (x64 e arm64), macOS (Intel e Apple Silicon) e Windows.

```bash
chmod +x slidesfy-linux-x64
sudo mv slidesfy-linux-x64 /usr/local/bin/slidesfy
slidesfy --version
```

Para rodar a partir do código, instale o Bun 1.4.4 ou mais novo:

```bash
git clone https://github.com/promovaweb/slidesfy.git
cd slidesfy && bun install
bun run src/main.ts --help
```

Para atualizar, rode `npm install -g @promovaweb/slidesfy@latest` ou troque o binário pelo da release nova. As apresentações não mudam com a atualização.

## Os modos do binário

| Comando | O que abre |
| --- | --- |
| `slidesfy` | A TUI, com o diagnóstico dos slides da pasta atual. |
| `slidesfy init` | Um projeto novo, com a primeira apresentação. |
| `slidesfy serve` | O servidor de apresentação. |
| `slidesfy doctor` | O diagnóstico em texto ou `--json`. |
| `slidesfy themes` | O catálogo de temas. |
| `slidesfy mcp` | O servidor MCP para agentes. |
| `slidesfy --skill` | A documentação completa, embutida no binário. |
