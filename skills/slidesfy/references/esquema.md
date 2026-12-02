# Esquema resumido

O formato completo está em `slidesfy --skill slides`. O JSON Schema sai de `slidesfy schema` (ou da tool MCP `slides_schema`), e a skill de cada tema traz um `modelo.json` com todas as opções do tema.

## Pasta e arquivo

```text
meu-curso/
├── slidesfy.json    o projeto inteiro
└── assets/
    ├── brand/       logos do projeto
    ├── images/      imagens
    └── videos/      vídeos
```

`slidesfy init <pasta> --theme <tema>` cria essa estrutura. Um projeto é uma apresentação. Uma pasta cujas subpastas são projetos abre como biblioteca, com uma apresentação por subpasta, como os encontros de um curso.

```json
{
  "$schema": "https://raw.githubusercontent.com/promovaweb/slidesfy/main/schema/slidesfy.schema.json",
  "versao": 1,
  "titulo": "Nome da apresentação",
  "descricao": "Uma frase sobre ela.",
  "etiqueta": "Encontro 01",
  "tema": "default",
  "acento": "#FF4A1C",
  "duracao_minutos": 50,
  "camera": "direita",
  "marca": { "nome": "Minha escola", "logo": "assets/brand/logo.png", "logo_escuro": "assets/brand/logo-dark.png", "cores": { "primaria": "#3B1F6B", "destaque": "#FF7A59" } },
  "rotulos": { "pratica": "Prática da turma" },
  "slides": []
}
```

Para usar a marca da empresa, copie os logos para `assets/brand/` e declare `marca`. Escreva os papéis de `marca.cores` em hexadecimal. O doctor confere arquivos e cores.

Use `estilo.cores` para sobrescrever papéis do vocabulário compartilhado. Em `estilo.fontes`, indique `titulo`, `texto` e `mono`. Use `estilo.temas.<tema>` para aplicar uma configuração somente em um tema. Consulte o tópico `slidesfy --skill slides` e a tabela de cores da skill do tema.

## Slides

`slides` é a lista dos slides, na ordem da apresentação. Cada slide é um objeto:

```json
{
  "layout": "historia",
  "parte": "Como eu comecei",
  "titulo": "Montei a empresa sozinho",
  "cena": "Fiquei um ano inteiro sozinho na empresa.",
  "licao": "Quis saber primeiro se o negócio daria certo.",
  "fala": "Conte o tempo nos grupos, respondendo dúvidas."
}
```

## Chaves gerais

| Chave | Obrigatória | Função |
| --- | --- | --- |
| `layout` | sim | Layout do tema do slide, ou universal: `lousa`, `video`, `tweet`, `audio`. |
| `tema` | não | Tema do slide, quando foge do tema do projeto. |
| `fala` | não, mas use sempre | Nota do apresentador, vista só no painel. |
| `parte` | não | Abre uma parte com este nome. |
| `rotulo` | não | Troca a etiqueta do layout neste slide. |
| `corpo` | não | Texto em Markdown, nos layouts que leem o corpo. |
| `som` | não | Com `true`, o vídeo do slide sai com som. |
| `audio` | não | Áudio reproduzido quando o slide entra. |
| `anotacoes` | não | Escrita pelo Slidesfy quando o apresentador desenha. Preserve como está. |

## Mídia

Campos de imagem, vídeo e áudio aceitam o nome de um arquivo (procurado na raiz, em `assets/images` e em `assets/videos`), uma URL, ou um objeto com metadados:

```json
{ "imagem": { "src": "assets/images/tela.png", "alt": "Painel do sistema", "legenda": "A primeira versão", "credito": "Promovaweb" } }
```

Vídeo em tela cheia, post do X e áudio entram pelos layouts universais:

```json
{ "layout": "video", "video": "https://www.youtube.com/watch?v=dQw4w9WgXcQ", "legenda": "Demonstração", "fala": "Deixe rodar." }
{ "layout": "tweet", "tweet": "https://x.com/usuario/status/123", "fala": "Leia o post em voz alta." }
{ "layout": "audio", "audio": "depoimento.mp3", "titulo": "O primeiro cliente", "apoio": "Depoimento gravado", "fala": "Ouça com a turma." }
{ "layout": "lousa", "fundo": "preto", "titulo": "Esboço", "fala": "Desenhe ao vivo." }
```

## Cuidados com o JSON

- Aspas duplas em todas as chaves e textos; uma aspa dentro do texto vira `\"`.
- Vírgula entre os itens e nenhuma vírgula depois do último item.
- Quebra de linha dentro de um texto vira `\n`, como nos campos de código.
- Depois de escrever, rode `slidesfy doctor <pasta>`: JSON inválido aparece como falha, com a posição do erro.
