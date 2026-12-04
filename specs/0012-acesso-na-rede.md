# 0012 Endereços de acesso na rede

Status: done

## Goal

Ao rodar `slidesfy serve`, encontre no terminal o endereço para abrir os
slides em outro dispositivo que tenha acesso à máquina.

## Behavior

- O terminal mostra em stderr os links do painel e do público para
  `localhost` e para um IPv4 por interface externa. Pontes e interfaces
  virtuais do Docker ficam fora da lista.
- A interface `tailscale0` ou com endereço em `100.64.0.0/10` aparece como
  `Tailscale`. Se `tailscale status --json` informar `Self.DNSName`, o link
  usa esse nome sem o ponto final. O IPv4 serve de alternativa.
- Em uma biblioteca, os dois links levam ao catálogo, onde você escolhe
  a apresentação e abre a tela que precisa.
- `--dev` lista apenas `localhost` e avisa que o acesso de outros
  dispositivos exige executar o comando sem essa opção.

## Design

Uma função pura recebe as interfaces de `os.networkInterfaces()` e o nome
MagicDNS, quando disponível. O comando consulta o Tailscale com limite de
tempo, monta as URLs com a porta em uso e alinha os links da saída de início.

## Surface

- `serve --json` inclui `urls: [{ label, presenter, audience }]` em `data`
  quando o servidor encerra com Ctrl+C.
- `serve --help` explica o limite de `--dev`.

## Tasks

- [x] Listar endereços em stderr e no resultado JSON. `#termfy-cli`
- [x] Atualizar o guia, a referência do CLI e o OpenCLI. `#termfy-docs`

## Tests

- [x] Selecionar interfaces com fixtures de `networkInterfaces()`. `#termfy-test`
- [x] Conferir a inicialização nos dois modos e o JSON ao encerrar. `#termfy-test`

## Notes

- 2026-12-04. A saída JSON ficou disponível ao encerrar com Ctrl+C. O
  processo conserva o código 130 de interrupção.
