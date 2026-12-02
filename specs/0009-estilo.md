# 0009 Cores e fontes do projeto

Status: done

## Goal

Aplicar cores e fontes definidas no `slidesfy.json` à apresentação e às exportações.

## Behavior

Cada tema usa o mesmo conjunto de papéis de cor e os papéis de fonte
`titulo`, `texto` e `mono`. O estilo geral vale em todos os slides.
`estilo.temas.<tema>` troca os papéis declarados para slides daquele tema.
Os valores de estilo têm prioridade sobre `acento` e os papéis de `marca.cores`.
Os padrões do tema preenchem os papéis sem configuração.

Os arquivos de fonte ficam na pasta do projeto ou em um endereço HTTP(S).
A declaração de arquivo recebe uma família, um endereço e um peso opcional.
O navegador usa uma família de reserva se o arquivo não carregar.

## Design

- Os blocos CSS de tema declaram os valores padrão com o vocabulário
  compartilhado de `base.css`. `palette.ts` extrai os valores e os usos desses
  blocos para o schema e o gerador de skills.
- `style.ts` valida a configuração e resolve os arquivos de fonte do
  projeto. O servidor entrega os endereços junto com a apresentação.
- O quadro compartilhado aplica as variáveis por slide. A apresentação
  registra as fontes antes de medir o texto no navegador.

## Surface

- Chave opcional `estilo` em `slidesfy.json`, com `cores`, `fontes` e
  `temas`. O formato está na referência `slidesfy --skill slides`.
- `slidesfy schema` descreve as chaves aceitas. `slidesfy doctor` avisa
  sobre tokens, cores, famílias, pesos, temas e arquivos inválidos.
- O estilo é compartilhado pela janela do público, pelo painel, pelas
  miniaturas, pela impressão e pela exportação PNG e PDF.

## Tasks

- [x] Extrair o inventário dos blocos de tokens e aplicar os overrides no quadro.
- [x] Validar o estilo do projeto e descrever o formato no JSON Schema.
- [x] Gerar tabelas e exemplos de customização em todas as skills e vitrines.
- [x] Documentar o formato e a prioridade no guia e na referência.

## Tests

- [x] Conferir que o schema e os 11 temas têm o mesmo vocabulário.
- [x] Validar mensagens do doctor para valores de estilo inválidos.
- [x] Conferir cores, fontes locais e precedência no público, no painel, nas miniaturas e na impressão.
- [x] Exportar slides com e sem estilo em PNG e confirmar a incorporação da fonte no PDF.
- [x] Comparar as prévias dos temas antes e depois da mudança.

## Notes

- 2026-12-02. Os papéis de cor são iguais entre os temas por orientação do Luiz.
