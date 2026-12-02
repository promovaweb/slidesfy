# 0007 Tema changelog

Status: done

## Goal

Gravar os vídeos de changelog da Promovaweb num tema próprio, com as informações que os changelogs do site já trazem: sistema, versão, data, canal, breaking changes, novidades, melhorias, correções, pontos de atenção e a linha do tempo das versões.

## Behavior

O tema `changelog` (16:9) tem oito layouts. `release` abre cada versão com o logo do sistema num bloco claro, o nome, a versão em letras enormes, a data por extenso, o selo do canal (`estavel`, `beta`, `pre-release`, `rc`, `alpha`, `lts`, `nightly`), o selo de breaking changes e a linha do tempo das versões anteriores, com a atual marcada. Os slides seguintes trazem uma faixa no topo com o logo, o sistema, a versão, o canal e a data da release mais recente, o que permite um vídeo com várias releases. `resumo` mostra o texto e os números da versão; `mudancas` lista as mudanças de um tipo (novidades, melhorias, correções, segurança, desempenho, remoções) numa linha do tempo vertical, com cor e ícone do tipo; `breaking` mostra o antes e o depois de cada mudança; `atencao` traz o teste sugerido de cada ponto; `linha-do-tempo` mostra até seis versões; `atualizar` mostra o comando num terminal; `encerramento` leva ao changelog completo. O fundo é grafite com um brilho que se move devagar, parado em `prefers-reduced-motion`.

## Design

- `src/slides/themes/changelog/`: `definicao.ts`, `Tema.tsx` e `tema.css`, registrados em `definicoes.ts` e `web/app/temas.ts`.
- A faixa lê os campos do slide `release` mais próximo antes do slide atual.
- A skill `slidesfy-theme-changelog`, o `modelo.json` e a vitrine `themes/changelog/` saem do gerador; a vitrine usa um logo genérico de exemplo.

## Surface

- Sem command novo: tema `changelog` no `slidesfy.json`, em `slidesfy themes` e na tool `theme_show`.

## Tasks

- [x] Definição com os oito layouts
- [x] Componente e CSS, com movimento e versão parada
- [x] Skill, modelo e vitrine gerados
- [x] Documentação das tabelas de temas

## Tests

- [x] Tema listado no teste do doctor e da tool MCP
- [x] Prints de todos os layouts e diagnóstico sem achados no exemplo

## Notes

- 2026-12-01: pedido do Luiz para os vídeos de changelog; campos tirados dos changelogs de release do site (`website/src/content/changelogs/releases/`). Entregue na 0.6.0.
