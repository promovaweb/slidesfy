/**
 * Servidor do Slidesfy. Roda dentro de uma pasta de slides, lê o `slidesfy.toml` dela
 * e serve a biblioteca, a janela do público e o painel do apresentador.
 *
 * Uso: `slidesfy [pasta] [--porta 4321] [--dev]`. Sem pasta, usa a pasta atual.
 * O servidor aceita qualquer nome de host, para abrir por IP, nome da máquina ou Tailscale.
 * `--dev` liga a recarga de código do Bun, que só aceita `localhost`, e serve a quem altera o framework.
 */
import { existsSync, watch } from "node:fs";
import { join, resolve } from "node:path";
import type { ServerWebSocket } from "bun";
import pagina from "./app/index.html";
import { carregarApresentacao, carregarColecao, lerConfiguracao, listarPastas, pastaDaApresentacao } from "./conteudo.ts";
import type { Desenhos, Estado, Traco } from "./tipos.ts";

const argumentos = process.argv.slice(2);
const indicePorta = argumentos.findIndex((a) => a === "--porta" || a === "--port");
const portaPedida = indicePorta >= 0 ? Number(argumentos[indicePorta + 1]) : undefined;
const pastaPedida = argumentos.find((a, i) => !a.startsWith("--") && i !== indicePorta + 1);
const pasta = resolve(pastaPedida ?? process.cwd());

if (!existsSync(pasta) || listarPastas(pasta).length === 0) {
  console.error(`Nenhuma apresentação em ${pasta}. O Slidesfy procura arquivos Markdown com frontmatter na pasta ou nas subpastas dela.`);
  process.exit(1);
}

/** Arquivos da marca, lidos da pasta `brand/` do Hub. */
const marca: Record<string, string> = {
  "manrope.woff2": "pdf/fonts/manrope-latin.woff2",
  "inter.woff2": "pdf/fonts/inter-latin.woff2",
  "logo-claro.png": "promovaweb-logo-light.png",
  "logo-escuro.png": "promovaweb-logo-dark.png",
};
const pastaDaMarca = resolve(import.meta.dir, "../../brand");

/** Posição de cada apresentação, guardada para a janela que abre depois já entrar no slide certo. */
const estados = new Map<string, Estado>();
/** Desenhos de cada apresentação, por slide, guardados enquanto o servidor roda. */
const desenhos = new Map<string, Desenhos>();
type Conexao = ServerWebSocket<{ id: string }>;

/** Confere se a mensagem traz um traço válido: identificador curto e pontos numéricos em pares. */
function tracoValido(traco: unknown): traco is Traco {
  const t = traco as Traco;
  return !!t && typeof t.id === "string" && t.id.length <= 64 && Array.isArray(t.pontos) && t.pontos.length % 2 === 0
    && t.pontos.length <= 20_000 && t.pontos.every((n) => typeof n === "number" && Number.isFinite(n));
}

const servidor = Bun.serve<{ id: string }, never>({
  port: portaPedida ?? lerConfiguracao(pasta).porta ?? 4321,
  hostname: "0.0.0.0",
  development: argumentos.includes("--dev"),
  routes: {
    "/": pagina,
    "/a/*": pagina,
    "/api/colecao": () => Response.json(carregarColecao(pasta)),
    "/api/apresentacoes/:id": (pedido: Bun.BunRequest<"/api/apresentacoes/:id">) => {
      const apresentacao = carregarApresentacao(pasta, pedido.params.id);
      return apresentacao ? Response.json(apresentacao) : Response.json({ erro: "Apresentação não encontrada" }, { status: 404 });
    },
    "/arquivos/:id/*": (pedido: Bun.BunRequest<"/arquivos/:id/*">) => {
      const base = pastaDaApresentacao(pasta, pedido.params.id);
      const relativo = decodeURIComponent(new URL(pedido.url).pathname.split("/").slice(3).join("/"));
      const arquivo = base ? resolve(base, relativo) : "";
      if (!base || !arquivo.startsWith(base + "/") || !existsSync(arquivo)) return new Response("Não encontrado", { status: 404 });
      return new Response(Bun.file(arquivo));
    },
    "/marca/:arquivo": (pedido: Bun.BunRequest<"/marca/:arquivo">) => {
      const caminho = marca[pedido.params.arquivo];
      return caminho ? new Response(Bun.file(join(pastaDaMarca, caminho))) : new Response("Não encontrado", { status: 404 });
    },
  },
  fetch(pedido, srv) {
    const url = new URL(pedido.url);
    if (url.pathname === "/ws") {
      const id = url.searchParams.get("a") ?? "";
      if (srv.upgrade(pedido, { data: { id } })) return undefined;
      return new Response("Conexão recusada", { status: 400 });
    }
    return new Response("Não encontrado", { status: 404 });
  },
  websocket: {
    open(ws: Conexao) {
      ws.subscribe(ws.data.id);
      ws.send(JSON.stringify({ tipo: "vai", ...(estados.get(ws.data.id) ?? { i: 0, p: 0 }) }));
      ws.send(JSON.stringify({ tipo: "desenhos", desenhos: desenhos.get(ws.data.id) ?? {} }));
    },
    message(ws: Conexao, mensagem) {
      try {
        const dados = JSON.parse(String(mensagem));
        if (dados.tipo === "vai" && Number.isInteger(dados.i) && Number.isInteger(dados.p)) {
          estados.set(ws.data.id, { i: dados.i, p: dados.p });
          ws.publish(ws.data.id, JSON.stringify({ tipo: "vai", i: dados.i, p: dados.p }));
          return;
        }
        if (!Number.isInteger(dados.s) || dados.s < 0) return;
        const daApresentacao = desenhos.get(ws.data.id) ?? {};
        desenhos.set(ws.data.id, daApresentacao);
        if (dados.tipo === "traco" && tracoValido(dados.traco)) {
          // Atualiza o traço que já existe (o mouse ainda está se movendo) ou acrescenta um novo.
          const tracos = (daApresentacao[dados.s] ??= []);
          const k = tracos.findIndex((t) => t.id === dados.traco.id);
          const traco = { id: dados.traco.id, pontos: dados.traco.pontos };
          if (k >= 0) tracos[k] = traco;
          else tracos.push(traco);
          ws.publish(ws.data.id, JSON.stringify({ tipo: "traco", s: dados.s, traco }));
        } else if (dados.tipo === "limpa") {
          delete daApresentacao[dados.s];
          ws.publish(ws.data.id, JSON.stringify({ tipo: "limpa", s: dados.s }));
        }
      } catch {
        // Mensagem fora do formato é ignorada.
      }
    },
  },
});

/** Avisa as janelas abertas quando um conteudo.md ou o slidesfy.toml muda, para lerem o conteúdo de novo. */
let aviso: ReturnType<typeof setTimeout> | undefined;
watch(pasta, { recursive: true }, (_evento, arquivo) => {
  if (!arquivo || !/\.(md|toml)$/.test(String(arquivo))) return;
  clearTimeout(aviso);
  aviso = setTimeout(() => {
    for (const { id } of listarPastas(pasta)) servidor.publish(id, JSON.stringify({ tipo: "conteudo" }));
  }, 120);
});

const colecao = carregarColecao(pasta);
console.log(`Slidesfy · ${colecao.titulo} · ${colecao.apresentacoes.length} apresentações`);
console.log(`Pasta:  ${pasta}`);
console.log(`Abra:   http://localhost:${servidor.port}/`);
