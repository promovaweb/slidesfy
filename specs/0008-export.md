# 0008 Exportação de slides em PNG e PDF

Status: done

## Goal

Gerar arquivos de uma apresentação a partir do painel, da CLI ou do MCP.

## Behavior

Cada PNG contém um slide no tamanho do tema, com as anotações salvas. O PDF
reúne os slides na ordem do projeto, com uma página no tamanho de cada tema.
Com `--notes`, a fala ocupa uma faixa na página do próprio slide.

A CLI aceita uma pasta de projeto ou biblioteca. O padrão é `export/` na pasta
informada. Numa biblioteca, cada projeto ganha uma subpasta. O botão **Exportar**
do painel permite escolher PNG ou PDF e mostra os links quando os arquivos
estão prontos. A exportação requer Chrome ou Chromium. Sem navegador capaz de
iniciar, a CLI devolve o exit code 11 e informa como instalar o Chromium.

## Design

- `src/slides/export.ts` abre o Chromium pelo Playwright e captura a rota de
  impressão em modo estático. CLI e MCP usam um servidor temporário em loopback.
  O painel usa seu servidor atual.
- `Imprimir.tsx` reutiliza o quadro das miniaturas para renderizar todos os
  passos, as anotações e uma versão estática das mídias.
- Os downloads são restritos aos arquivos de saída do projeto.

## Surface

- Command `export [dir]` com `--format png|pdf|all`, `--out <folder>`, `--notes`
  e a opção global `--json`. O campo `data` traz `{ dir, out, format, presentations }`.
  Exit codes específicos 2, 6, 7, 10, 11 e 130. Sem credenciais.
- Tool `slides_export` com `dir`, `format`, `out` e `notes`. Efeito `write`.
- `POST /api/apresentacoes/:id/exportar` recebe `{ formato }` e retorna `{ arquivos }`.
  `GET /api/apresentacoes/:id/exportar/arquivos/*` baixa o arquivo.
- Exit code 11, `BROWSER_UNAVAILABLE`.

## Tasks

- [x] Implementar o exportador e o command `export` com `BROWSER_UNAVAILABLE`.
- [x] Registrar a tool `slides_export`.
- [x] Integrar `POST /api/apresentacoes/:id/exportar` e os downloads ao painel.
- [x] Atualizar a documentação embutida e gerar o OpenCLI.

## Tests

- [x] Exportar a amostra changelog em ambos os formatos pela CLI.
- [x] Verificar dimensões, notas, biblioteca e downloads em testes.
- [x] Conferir as duas exportações no painel pelo Playwright.
- [x] Chamar `slides_export` via stdio no binário compilado e conferir o PDF.

## Notes

- 2026-12-01. A saída segue o tamanho de cada tema conforme o pedido do Luiz.
