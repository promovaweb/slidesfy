# Changelog

Formato baseado em Keep a Changelog. Versões seguem SemVer.

## [Unreleased]

## [0.12.1] - 2026-12-31

### Alterado

- O README ganha a seção "Apoio", com as empresas que apoiam a Promovaweb:
  StayCloud e Orkesio.

## [0.12.0] - 2026-12-08

### Adicionado

- Quatro temas novos: `gradient` (malha de cor em degradê e cartões translúcidos), `blocks` (blocos geométricos chapados e tipografia pesada), `paper` (página de jornal com fios finos e marca-texto) e `neon` (fundo escuro com grade e linhas acesas). Cada um tem skill, `modelo.json`, template nativo, vitrine e prints em 16:9 e 6:5.
- Família padrão de temas: `default`, `dark`, `chalkboard`, `gradient`, `blocks`, `paper` e `neon` têm os mesmos layouts. Um projeto ou template de um abre em qualquer outro com a troca do campo `tema`.
- `slidesfy init <projeto> --template <nome> --theme <tema>` cria o projeto do template no tema pedido, dentro da família. Fora dela, o command recusa e cita os temas aceitos.
- Seletor de tema no painel do apresentador, com uma miniatura por tema desenhada com o slide que está no ar. A escolha grava `tema` no `slidesfy.json` e atualiza a janela do público na hora.
- Seletor de tema na tela de criar projeto do catálogo, com a amostra de cores de cada tema.
- `slidesfy templates` mostra os temas que cada template aceita (campo `themes` no `--json` e nas tools MCP) e `slidesfy themes` marca a família (campo `family`).
- Fontes Bricolage Grotesque, Archivo Black, Young Serif, Literata e Chakra Petch, com a licença OFL de cada uma.

## [0.11.1] - 2026-12-08

### Corrigido

- A skill `slidesfy-theme-changelog` saiu na 0.11.0 com a descrição sem aspas no frontmatter, o que invalida o YAML por causa dos dois-pontos. O gerador passa a escrever a descrição de todas as skills de tema entre aspas.

## [0.11.0] - 2026-12-08

### Adicionado

- Raiz de projetos: a pasta onde o `slidesfy` roda é a raiz, cada subpasta com `slidesfy.json` é um projeto e `_templates/` guarda os templates próprios. Pastas iniciadas por `_` ficam fora da biblioteca, do `doctor` de projetos e do `export`.
- Templates nativos: os dez modelos por tema vão embutidos no binário e valem em qualquer raiz.
- Command `slidesfy templates [name]`, que lista os templates da raiz e os nativos com a origem, e `slidesfy init <projeto> --template <nome>`, que copia o template inteiro e troca o título. `--root <dir>` escolhe a raiz nos dois commands.
- Pastas padrão em todo projeto novo: `assets/audio`, `assets/pages`, `roteiro/`, `gravacao/` e `export/`.
- Tools MCP `templates_list` e `template_show`, aba Templates na TUI e faixa de templates no catálogo do painel, com a tela de criar projeto a partir de um template.
- Layout universal `pagina`: uma página da web ou um HTML do projeto ocupa o slide inteiro, de borda a borda, em qualquer tema e nas duas proporções. `Esc` devolve o foco às setas.
- Layout universal `captura`: a captura de tela inteira de uma página, uma imagem alta que rola dentro do slide. A rolagem do painel é espelhada na janela do público.
- Campo `captura` no layout `pagina`, mostrado quando o site não aceita ser embutido ou não responde.
- `slidesfy doctor` na raiz mostra os templates num grupo separado e avisa com `page-not-found`, `page-blocks-embedding` e `page-unreachable`. O `--json` traz o campo `code` em cada achado que tem código.

### Alterado

- `slidesfy export` de uma raiz sem `--out` grava em `<projeto>/export/` de cada projeto.
- O catálogo abre sempre em `/` quando o servidor serve uma raiz, mesmo com um projeto só.
- A procura de mídia inclui `assets/audio`.

## [0.10.1] - 2026-12-05

### Adicionado

- Compatibilidade das skills com Claude Code, Codex e Antigravity CLI, com links locais e instalação explícita nos quatro agentes.

## [0.10.0] - 2026-12-04

### Adicionado

- Paginação automática no lugar do zoom. Cada lista de layout declara quantos itens cabem numa página, e o excesso vira páginas de continuação geradas na hora, com os itens divididos por igual entre elas. As páginas seguem na mesma parte, a fala fica na primeira e a numeração continua.
- Indicador de continuação em todos os temas: uma pílula "Continua" ou "Continuação" com os pontos das páginas, fora do canto da câmera.
- `slidesfy doctor --fit` abre cada página num navegador sem tela e sai com o código 10 quando algum conteúdo não cabe. O painel e a impressão marcam esses slides com o selo "Não cabe", e o `export` avisa.
- Todos os temas desenham 16:9 e 6:5 (1296 × 1080) com os mesmos layouts. Um seletor no topo do painel troca a proporção durante a gravação, grava `proporcao` no `slidesfy.json` e atualiza a janela do público na hora. Em 16:9 o slide reserva o canto da câmera; em 6:5 ele usa a tela inteira, com layouts redesenhados para ocupar o espaço.
- Chave `proporcao` no projeto e no slide, `--ratio` no `doctor` e no `export` e `ratio` nas tools MCP.
- Tema changelog: layout `espera`, tela de abertura com o logo centralizado sobre fundo preto e um gradiente em movimento, e layout `secao`, que abre cada parte do vídeo.
- `slidesfy serve` escuta em todas as interfaces e mostra no terminal os endereços de `localhost`, da rede local e da Tailscale (pelo nome MagicDNS). O `serve --json` traz os endereços ao encerrar.

### Alterado

- A faixa do topo dos slides do changelog não mostra mais a data.
- O encerramento do changelog mostra o link sem `https://`.
- As prévias de cada tema saem nas duas proporções: a padrão em `preview/` e a outra em `preview/16x9/` ou `preview/6x5/`.

### Removido

- A proporção 4:3 e o tema `changelog-4x3`. Use o tema `changelog` com `"proporcao": "6:5"`. O doctor e o schema recusam os valores antigos.

### Corrigido

- Os temas default, dark e chalkboard tinham largura fixa de 1920 px e cortavam o conteúdo fora do 16:9.
- `serve --dev` avisa que o acesso por outros dispositivos exige rodar sem a opção, em vez de deixar o navegador receber "Blocked: Host header does not match the dev server".

## [0.9.1] - 2026-12-02

### Alterado

- Logo novo no padrão dos projetos da Promovaweb: uma tela de projeção num tripé, com a linha de título e uma faixa de marca-texto amarela (`#FACC15`) sobre o slide, em ícone, versões para fundo claro e escuro e logo horizontal. O `bun run brand:logo` gera todos os arquivos.
- O README abre com o símbolo do Slidesfy, e a paleta da marca registra o amarelo marca-texto como cor do projeto.
- A capa e os metadados do ebook descrevem o projeto atual: o arquivo escrito pelo agente, os onze temas, as cores e fontes configuráveis e a exportação.

### Corrigido

- O build do ebook conferia a cor do ícone antigo e falhava com o logo novo.

## [0.9.0] - 2026-12-02

### Adicionado

- Seção `estilo` no `slidesfy.json` para trocar cores e fontes na apresentação inteira (`estilo.cores`, `estilo.fontes`) ou em um tema (`estilo.temas.<tema>`). Os nomes das cores são os mesmos nos onze temas. As fontes vêm do sistema, de arquivos do projeto ou de uma URL, com peso fixo ou intervalo.
- O estilo vale no painel, na janela do público, nas miniaturas, na impressão e na exportação em PNG e PDF.
- Guia de customização no guia do usuário (capítulo 9) e na referência, com a ordem de prioridade e exemplos completos.
- Cada tema traz uma seção "Como customizar este tema" no README da vitrine e na skill, com o valor padrão de cada cor e onde ela aparece.
- O doctor aponta cor desconhecida, valor inválido, família sem nome e arquivo de fonte ausente. O JSON Schema descreve a seção.

### Alterado

- Todas as cores e famílias de fonte dos temas e dos layouts universais passaram a tokens com nomes padrão. A aparência padrão dos temas não muda.
- As skills `slidesfy`, `slidesfy-apply-theme`, `slidesfy-theme` e `slidesfy-layout` ensinam o `estilo` e exigem tokens padrão em temas e layouts novos.

### Corrigido

- A exportação em PNG dos slides depois do primeiro deixava uma faixa clara no alto, por causa de uma margem de rolagem da página.

## [0.8.2] - 2026-12-02

### Corrigido

- O exemplo do encerramento do tema changelog aponta para `promovaweb.com/changelog/`. O endereço anterior, `promovaweb.com/changelogs`, não existe, e o QR code levava a uma página 404.

## [0.8.1] - 2026-12-02

### Documentação

- O README ganha uma galeria em três colunas com a capa de cada tema e o link para a vitrine dos layouts.
- O README do npm usa o endereço bruto do GitHub nas imagens, que antes apareciam quebradas na página do pacote.

## [0.8.0] - 2026-12-02

### Adicionado

- O encerramento do tema changelog mostra o QR code do endereço, gerado na hora. O campo `qr` troca o endereço; sem ele, o QR code usa o `link`.
- O rodapé do tema changelog mostra o logo da marca do projeto e, sem marca, o logo da Promovaweb.
- Fonte JetBrains Mono embutida, usada nas versões e nos selos de canal do tema changelog.

### Alterado

- Diagramação do tema changelog refeita em 16:9 e 4:3: espaçamento numa escala só, mais respiro na capa e nos slides internos, rótulos em caixa normal, números e pontos de atenção sobre fios em vez de cartões, breaking changes em linhas, comando sem a janela de terminal desenhada e selos sem bolinha.
- No changelog 4:3, a linha do tempo da capa ocupa a largura toda e volta a mostrar até quatro versões anteriores.

## [0.7.1] - 2026-12-02

### Alterado

- Os temas 4:3 (`classic`, `poster` e `changelog-4x3`) usam a tela inteira e deixam de reservar o canto da câmera. A reserva continua nos temas 16:9.

### Corrigido

- O tema changelog usava o mesmo prefixo de classes do classic (`sf-cl`). Desde a 0.6.0, o classic aparecia com fundo escuro e o changelog herdava regras do classic. O changelog passa a usar o prefixo `sf-cg`.

## [0.7.0] - 2026-12-01

### Adicionado

- Exportação dos slides: um PNG por slide e um PDF único por apresentação, pelo botão **Exportar** do painel, pelo command `slidesfy export` (`--format png|pdf|all`, `--out`, `--notes`, `--json`) e pela tool MCP `slides_export`. Sem Chrome ou Chromium na máquina, a CLI sai com o código 11 e mostra como instalar.
- Tema `changelog-4x3`: os mesmos layouts e campos do changelog, desenhados em 1440 × 1080, com a skill `slidesfy-theme-changelog-4x3`.
- Pasta `examples/` com uma apresentação completa em cada um dos onze temas.

### Alterado

- O fundo do tema changelog ganha mais movimento (brilho, grade e uma faixa de luz) e passa a se mexer também no slide ativo do painel. Com `prefers-reduced-motion`, fica parado.
- Os cartões de ponto de atenção do changelog perdem a borda grossa no topo.

### Corrigido

- O JSON Schema exige, num layout com o mesmo nome em temas diferentes, só os campos obrigatórios em todos eles. O `resumo` do technical e o do changelog deixam de ser rejeitados.

## [0.6.0] - 2026-12-01

### Adicionado

- Tema `changelog`, para vídeos de changelog. A capa da release destaca o logo do sistema, a versão, a data, o canal (estável, beta, pré-release, RC, alpha, LTS, nightly) e as breaking changes, com a linha do tempo das versões. Os slides internos levam uma faixa com a release. Layouts: `release`, `resumo`, `mudancas`, `breaking`, `atencao`, `linha-do-tempo`, `atualizar` e `encerramento`.
- Skill `slidesfy-theme-changelog`, com o modelo completo do tema, e a vitrine em `themes/changelog/`.

### Corrigido

- O README e o guia do usuário mostram as rotas curtas de um projeto (`/painel`, `/` e `/imprimir`). As rotas com o nome da pasta ficam só para a biblioteca de vários projetos.
- `slidesfy init` não copia mais as imagens de exemplo do tema para o projeto novo, que acusava arquivo ausente no diagnóstico.

## [0.5.4] - 2026-12-01

### Alterado

- Botões de navegação do painel rediagramados: Voltar, Avançar e Nova lousa na mesma altura, com rótulo em uma linha e a tecla de atalho à direita.
- O Limpar da paleta vira um botão de ícone no fim da paleta, que cabe na mesma linha das ferramentas.
- A legenda do tema e do layout fica logo abaixo do slide, antes da paleta.

## [0.5.3] - 2026-12-01

### Alterado

- O bloco de Tempo do painel ganha três leituras lado a lado, cada uma com o rótulo em cima: decorrido, previsto ou restante, e hora local. O estado do ritmo vai para a linha do título, com um ponto colorido.

### Corrigido

- A linha do tempo do painel volta a rolar junto com o slide atual. O botão de inserir lousa, que passa da borda da miniatura, confundia a rolagem.
- No celular, o painel ficava mais largo que a tela por causa do título longo.

## [0.5.2] - 2026-12-01

### Alterado

- A verificação de design do repositório registra a Inter, fonte de texto da marca, como exceção da regra de fonte comum.

## [0.5.1] - 2026-12-01

### Alterado

- O número do slide sai da tela do público, em todos os temas e nos layouts universais. Ele continua no painel do apresentador.
- A descrição do pacote fala do projeto em JSON.

### Adicionado

- `CLISPEC.md` com a visão do binário e as specs 0001 a 0006 em `specs/`, das entregas 0.1.0 a 0.5.0.

## [0.5.0] - 2026-12-01

O projeto inteiro passa a ser um arquivo JSON, escrito por agentes.

### Adicionado

- `slidesfy.json`: configurações, marca, slides, falas, lousas e anotações num arquivo só, na pasta do projeto. Imagens, vídeos e áudios ficam em `assets/`, citados pelo nome.
- Campos de mídia aceitam arquivo do projeto, URL ou objeto com `src`, `alt`, `legenda` e `credito`. O crédito aparece sobre a mídia.
- Layouts universais, válidos em todos os temas: `video` (tela cheia, arquivo ou YouTube), `tweet` (post do X no centro, sobre fundo preto com movimento discreto) e `audio` (título sobre fundo escuro, com o som na janela do público). O campo geral `audio` toca um áudio em qualquer slide.
- As anotações do painel ficam salvas no próprio slide, em `anotacoes`, e voltam ao abrir o projeto. Miniaturas e impressão mostram os desenhos salvos.
- Lixeira na miniatura de uma lousa, na linha do tempo, para remover a lousa com o desenho.
- `slidesfy schema` e a tool MCP `slides_schema`: JSON Schema do `slidesfy.json`, gerado dos temas, também em `schema/slidesfy.schema.json`.
- A skill de cada tema traz um `modelo.json` com o projeto completo no tema: todos os layouts, todas as opções e os layouts universais.
- Uma pasta cujas subpastas são projetos abre como biblioteca, com uma apresentação por subpasta.

### Alterado

- `slidesfy init` grava o `slidesfy.json`.
- A vitrine `themes/` tem um projeto JSON por tema.
- Skills, guia e documentação descrevem o formato JSON.

### Removido

- Os projetos em Markdown com `slidesfy.toml` e as lousas em SVG. O formato antigo não abre mais.

## [0.4.0] - 2026-12-01

### Adicionado

- Ferramenta de texto na paleta de anotação (tecla `0`): um clique abre uma caixa no ponto, Enter grava e Esc desiste. A espessura escolhe o tamanho da letra. O texto aparece na janela do público e fica salvo nas lousas.

### Alterado

- Projeto com uma apresentação só usa os endereços curtos `/`, `/painel` e `/imprimir`, sem o nome da pasta. O `serve` mostra os dois endereços.
- O `slidesfy init` grava os slides em `slides.md`, na raiz do projeto, sem subpasta nem etiqueta de aula. Várias apresentações no mesmo projeto continuam possíveis, uma por subpasta.

## [0.3.1] - 2026-12-01

### Alterado

- A lousa nova é preta por padrão (`fundo: preto`). Nos fundos escuros, um brilho discreto se move devagar na janela do público e fica parado quando o sistema pede menos movimento. O fundo `branco` continua disponível.

## [0.3.0] - 2026-12-01

### Adicionado

- Lousa entre os slides: na linha do tempo do painel, o botão + entre duas miniaturas insere uma lousa em branco naquele ponto. O botão Nova lousa e a tecla `L` inserem depois do slide atual.
- Layout `lousa`, válido em todos os temas, com os campos `lousa`, `fundo` (`branco`, `quadro` ou `escuro`) e `titulo`.
- O desenho da lousa fica salvo em `lousas/lousa-NN.svg`, na pasta da apresentação, a cada traço. O SVG traz as marcas como formas vetoriais e os traços em JSON, que o Slidesfy carrega de volta.
- O doctor avisa quando o arquivo de uma lousa ainda não existe.

### Removido

- Os botões e as teclas de parte anterior e próxima parte do painel.

## [0.2.2] - 2026-12-01

### Corrigido

- No celular, cada toque em Avançar no painel descia a página até a linha do tempo. Agora só a faixa da linha do tempo rola.
- O logo em `brand/logo/` mostrava o nome do Termfy Starter Kit. O script `bun run brand:logo` gera o logo do Slidesfy para fundo claro e escuro.

## [0.2.1] - 2026-12-01

Primeira versão no npm, como `@promovaweb/slidesfy`. Traz tudo da 0.2.0, que ficou sem binários.

### Corrigido

- O teste de layout da TUI deixou de depender da posição inicial da lista de settings. Ele falhava no runner do GitHub e impediu a release da 0.2.0.

## [0.2.0] - 2026-12-01

Pacote no npm, projeto criado pelo `init`, marca de cada projeto, vídeos nos slides e anotação durante a aula.

### Adicionado

- Pacote `@promovaweb/slidesfy` no npm. O invólucro baixa o binário da plataforma na primeira execução e o guarda em `~/.slidesfy/bin/`.
- `slidesfy init [pasta] [--theme] [--title]`: cria o `slidesfy.toml`, as pastas `assets/brand`, `assets/images` e `assets/videos` e a primeira apresentação com os layouts do tema. Uma pasta que já é projeto não é sobrescrita.
- `[marca]` no `slidesfy.toml`: nome, logo para fundo claro, logo para fundo escuro e cores por papel (`primaria`, `profunda`, `destaque`, `destaque_escuro`, `fundo`), aplicadas sobre os temas.
- Vídeo em todo campo de imagem (`.mp4`, `.webm`, `.mov`, `.m4v`, `.ogv`). O vídeo roda mudo e em repetição na janela do público. O campo geral `som: true` liga o som.
- Layout `imagem` no tema `poster`.
- Paleta de anotação no painel: caneta, marca-texto, seta, círculo, retângulo, check, xis, laser, lupa e borracha, com seis cores e três espessuras. As marcas aparecem na hora na janela do público.
- Skill `slidesfy-apply-theme`, que transforma um texto enviado em slides no tema do projeto.
- O doctor confere os logos e as cores da marca e procura a mídia nas pastas de `assets/`.

### Alterado

- Os temas passam a ter ids em inglês: `default`, `dark`, `chalkboard`, `technical`, `minimal`, `classic` e `poster`. As skills viram `slidesfy-theme-<tema>` e `slidesfy-theme`. Os ids antigos continuam aceitos. O doctor pede a troca.
- O servidor roda um projeto por vez, na porta 4321 por padrão. A key `porta` sai do `slidesfy.toml`; a option `--port` continua.
- Os endereços perdem o prefixo `/a/`: `/<aula>`, `/<aula>/painel` e `/<aula>/imprimir`. Os endereços antigos redirecionam com HTTP 301.
- A mídia citada num slide é procurada na pasta da apresentação, na raiz do projeto, em `assets/images` e em `assets/videos`.
- README, guia do usuário e documentação revisados pelas regras de escrita da Promovaweb.

### Removido

- O logo da Promovaweb embutido no binário. Sem `[marca]`, os slides mostram só o número do slide no rodapé.

## [0.1.0] - 2026-12-01

Primeira versão pública do Slidesfy, o framework de slides da Promovaweb.

### Adicionado

- Binário `slidesfy` com CLI, TUI e servidor MCP, criado a partir do Termfy Starter Kit.
- `slidesfy serve`: servidor de apresentação para uma pasta de slides, com biblioteca, janela do público, painel do apresentador e impressão em PDF. Aceita qualquer nome de host, sincroniza as janelas por WebSocket e atualiza ao salvar um Markdown.
- Formato de slides em Markdown com um bloco de frontmatter por slide, cabeçalho por apresentação e `slidesfy.toml` por coleção.
- Nove temas com layouts próprios: `padrao`, `escuro`, `lousa`, `editorial`, `tecnico`, `pitch` e `minimo` em 16:9; `classico` e `cartaz` em 4:3. Uma apresentação pode misturar temas pelo campo `tema`.
- Área reservada para a câmera da gravação no canto inferior direito, configurável por `camera`.
- Número do slide em todos os slides.
- Ajuste automático do tamanho do texto, sem limite de slides nem de texto.
- Painel do apresentador com fala, cronômetro, régua de ritmo, os dois próximos slides, linha do tempo por partes com marcadores de tempo real e previsto, ícones e tela cheia.
- Janela do público com transições, tela cheia por clique duplo e desenho sobre o slide.
- `slidesfy doctor`: diagnóstico de cada slide da pasta, com exit code 10 quando um slide falha. A aba Slides da TUI mostra o mesmo diagnóstico.
- `slidesfy themes`: catálogo de temas, também na aba Themes da TUI.
- Tools MCP `slides_doctor`, `themes_list` e `theme_show`.
- Skills `slidesfy`, `slidesfy-tema`, `slidesfy-layout` e uma `slidesfy-tema-<tema>` por tema, gerada da definição do tema.
- Vitrine em `themes/`, com uma apresentação de exemplo e os prints reais de cada layout de cada tema.
- Documentação embutida com os tópicos `slides` e `themes`.
