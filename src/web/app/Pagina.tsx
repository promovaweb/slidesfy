/**
 * Universal layouts `pagina` and `captura` (spec 0014). Both fill 100% of the slide, edge to
 * edge, in every ratio: no margin, frame, title, footer, logo or cut for the camera corner.
 *
 * `pagina` draws a web page or a project HTML file in an iframe. The page loads only in the
 * audience window and in the export view; the presenter panel and the thumbnails show a card
 * with the address. A remote address is checked first by the server (X-Frame-Options and
 * frame-ancestors): a site that forbids embedding shows its `captura`, or a card with a link.
 *
 * `captura` draws a tall full page screenshot at the slide width and scrolls it vertically by
 * wheel, drag and the keys ↑ ↓ PageUp PageDown Home End. The scroll offset travels through the
 * same WebSocket as the drawings, so the panel and the audience window stay on the same line.
 */
import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { campoDeMidia, type Midia } from "../../slides/midia.ts";
import { campoDePagina, isRemotePage } from "../../slides/pagina.ts";
import { enderecoDaMidia, t, type Ctx } from "./pecas.tsx";
import "./universais.css";

/** Answer of the server page check. */
export type EstadoDaPagina = "embeddable" | "blocked" | "unreachable" | "local" | "missing";

/** Checks already answered in this window, by presentation, slide and address. */
const consultas = new Map<string, Promise<EstadoDaPagina>>();

/** Asks the server whether the page of slide `indice` can be embedded. Cached per window. */
function consultarPagina(id: string, indice: number, src: string): Promise<EstadoDaPagina> {
  const chave = `${id}\n${indice}\n${src}`;
  let consulta = consultas.get(chave);
  if (!consulta) {
    consulta = fetch(`/api/apresentacoes/${encodeURIComponent(id)}/paginas/${indice}`)
      .then((r) => (r.ok ? r.json() : { estado: "unreachable" }))
      .then((r: { estado?: EstadoDaPagina }) => r.estado ?? "unreachable")
      .catch(() => "unreachable" as const);
    consultas.set(chave, consulta);
  }
  return consulta;
}

/** Address of a project page, served with its relative files by the presentation server. */
export const enderecoDaPagina = (ctx: Ctx, src: string) =>
  isRemotePage(src) ? src : `/paginas/${encodeURIComponent(ctx.apresentacao.id)}/${src.replace(/^\.?\//, "").split("/").map(encodeURIComponent).join("/")}`;

/** Sandbox of the iframe: scripts and forms run, the page never navigates the presentation. */
function sandboxDa(endereco: string): string {
  const base = "allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox";
  try {
    // A remote site keeps its own origin (cookies, storage). A page of this server never does,
    // or its scripts would reach the presentation.
    if (new URL(endereco, location.href).origin !== location.origin) return `${base} allow-same-origin`;
  } catch { /* invalid address: keep the strict sandbox */ }
  return base;
}

/** Card with the address, used by the panel, the thumbnails and a site that cannot be embedded. */
function CartaoDaPagina({ endereco, legenda, aviso, link }: { endereco: string; legenda: string; aviso?: string; link?: boolean }) {
  return (
    <div className="pagina-cartao">
      <span className="pagina-icone" aria-hidden="true">⧉</span>
      <p>{aviso || legenda || "Página da web"}</p>
      <small>{endereco}</small>
      {link && (
        <a href={endereco} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>Abrir em nova aba</a>
      )}
    </div>
  );
}

/** Web page in the whole slide. */
export function Pagina({ c, ctx }: { c: Record<string, unknown>; ctx: Ctx }) {
  const pagina = campoDePagina(c.pagina);
  const captura = campoDeMidia(c.captura);
  const remota = !!pagina && isRemotePage(pagina.src);
  const carregar = !!pagina && (ctx.publico === true || ctx.exportacao === true);
  const verificar = remota && (ctx.ativo || ctx.exportacao === true);
  const [estado, setEstado] = useState<EstadoDaPagina | "verificando">(remota ? "verificando" : "local");
  const [carregada, setCarregada] = useState(false);
  const quadro = useRef<HTMLIFrameElement>(null);
  const indice = ctx.posicao - 1;

  useEffect(() => {
    if (!pagina || !remota) { setEstado("local"); return; }
    if (!verificar) return;
    let vivo = true;
    setEstado("verificando");
    void consultarPagina(ctx.apresentacao.id, indice, pagina.src).then((r) => vivo && setEstado(r));
    return () => { vivo = false; };
  }, [ctx.apresentacao.id, indice, pagina?.src, remota, verificar]);

  // Esc inside a project page arrives from the script the server adds to it: focus returns to the
  // slide, so the arrows change slides again. Esc on the slide itself does the same.
  useEffect(() => {
    if (!carregar) return;
    const sair = () => {
      quadro.current?.blur();
      (document.activeElement as HTMLElement | null)?.blur?.();
      window.focus();
    };
    const mensagem = (e: MessageEvent) => {
      if (e.source && e.source === quadro.current?.contentWindow && (e.data as { slidesfy?: string })?.slidesfy === "escape") sair();
    };
    const tecla = (e: KeyboardEvent) => { if (e.key === "Escape" && document.activeElement === quadro.current) sair(); };
    addEventListener("message", mensagem);
    addEventListener("keydown", tecla);
    return () => { removeEventListener("message", mensagem); removeEventListener("keydown", tecla); };
  }, [carregar]);

  if (!pagina) {
    return <section data-theme-layout="media" className="universal universal-pagina" aria-label="Página"><div className="universal-vazio">Página</div></section>;
  }
  const endereco = enderecoDaPagina(ctx, pagina.src);
  const naoEmbute = estado === "blocked" || estado === "unreachable";
  let conteudo;
  let marca: string;
  if (naoEmbute && captura) {
    conteudo = <Captura midia={captura} ctx={ctx} />;
    marca = "captura";
  } else if (naoEmbute && (ctx.ativo || ctx.exportacao)) {
    conteudo = <CartaoDaPagina endereco={pagina.src} legenda={pagina.legenda} link={ctx.publico}
      aviso={estado === "blocked" ? "Este site não permite ser mostrado dentro do slide" : "O site não respondeu"} />;
    marca = "bloqueada";
  } else if (carregar && (estado === "local" || estado === "embeddable" || estado === "missing")) {
    const zoom = pagina.zoom;
    conteudo = (
      <iframe
        ref={quadro}
        className="pagina-tela"
        src={endereco}
        title={pagina.legenda || pagina.src}
        sandbox={sandboxDa(endereco)}
        allow="autoplay; fullscreen; clipboard-write"
        referrerPolicy="no-referrer"
        onLoad={() => setCarregada(true)}
        style={zoom === 1 ? undefined : { width: `${100 / zoom}%`, height: `${100 / zoom}%`, transform: `scale(${zoom})` }}
      />
    );
    marca = carregada ? "pronta" : "carregando";
  } else if (carregar) {
    conteudo = <CartaoDaPagina endereco={pagina.src} legenda={pagina.legenda} aviso="Conferindo a página" />;
    marca = "verificando";
  } else {
    conteudo = <CartaoDaPagina endereco={pagina.src} legenda={pagina.legenda} />;
    marca = verificar && estado === "verificando" ? "verificando" : "cartao";
  }
  return (
    <section data-theme-layout="media" className="universal universal-pagina" data-pagina-estado={marca} aria-label={pagina.legenda || "Página"}>
      {conteudo}
    </section>
  );
}

/** Pixels per arrow key press, in slide pixels. */
const PASSO_DA_SETA = 120;

/** Full page screenshot at the slide width, scrolled vertically. */
export function Captura({ midia, ctx }: { midia: Midia | null; ctx: Ctx }) {
  const janela = useRef<HTMLDivElement>(null);
  const imagem = useRef<HTMLImageElement>(null);
  const [limite, setLimite] = useState(0);
  const y = Math.max(0, Math.min(limite, ctx.rolagem ?? 0));
  const atual = useRef({ y, limite, aoRolar: ctx.aoRolar });
  atual.current = { y, limite, aoRolar: ctx.aoRolar };
  const arrasto = useRef<{ inicio: number; y: number; moveu: boolean } | null>(null);
  const moveu = useRef(false);

  /** Measures how far the image can scroll, in slide pixels (offset sizes ignore the Palco scale). */
  const medir = () => {
    const j = janela.current, img = imagem.current;
    if (j && img) setLimite(Math.max(0, img.offsetHeight - j.offsetHeight));
  };
  useLayoutEffect(() => {
    medir();
    const j = janela.current;
    if (!j) return;
    const observador = new ResizeObserver(medir);
    observador.observe(j);
    if (imagem.current) observador.observe(imagem.current);
    return () => observador.disconnect();
  }, [midia?.src]);

  /** Screen pixels per slide pixel, from the Palco scale. */
  const escala = () => {
    const j = janela.current;
    return j && j.offsetHeight ? j.getBoundingClientRect().height / j.offsetHeight : 1;
  };
  const rolarPara = (novo: number) => {
    const { limite: max, aoRolar } = atual.current;
    aoRolar?.(Math.round(Math.max(0, Math.min(max, novo))));
  };

  const controlado = !!ctx.aoRolar && ctx.ativo;
  useEffect(() => {
    if (!controlado) return;
    const tecla = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest?.("input, textarea, select, [contenteditable]")) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const { y: agora, limite: max } = atual.current;
      const tela = (janela.current?.offsetHeight ?? 1080) * 0.9;
      const destino = { ArrowDown: agora + PASSO_DA_SETA, ArrowUp: agora - PASSO_DA_SETA, PageDown: agora + tela, PageUp: agora - tela, Home: 0, End: max }[e.key];
      if (destino === undefined) return;
      // Runs before the window handlers that change slides with PageUp, PageDown, Home and End.
      e.preventDefault();
      e.stopImmediatePropagation();
      rolarPara(destino);
    };
    // The annotation layer covers the slide, so the wheel is read on the whole stage.
    const palco = janela.current?.closest<HTMLElement>(".palco") ?? janela.current;
    const roda = (e: WheelEvent) => {
      e.preventDefault();
      rolarPara(atual.current.y + e.deltaY / escala());
    };
    addEventListener("keydown", tecla, true);
    palco?.addEventListener("wheel", roda, { passive: false });
    return () => {
      removeEventListener("keydown", tecla, true);
      palco?.removeEventListener("wheel", roda);
    };
  }, [controlado]);

  const inicio = (e: PointerEvent<HTMLDivElement>) => {
    if (!controlado || e.button !== 0) return;
    arrasto.current = { inicio: e.clientY, y: atual.current.y, moveu: false };
    moveu.current = false;
  };
  const movimento = (e: PointerEvent<HTMLDivElement>) => {
    const a = arrasto.current;
    if (!a) return;
    const dy = e.clientY - a.inicio;
    if (!a.moveu && Math.abs(dy) < 4) return;
    if (!a.moveu) { a.moveu = true; e.currentTarget.setPointerCapture(e.pointerId); }
    rolarPara(a.y - dy / escala());
  };
  const fim = () => {
    moveu.current = arrasto.current?.moveu ?? false;
    arrasto.current = null;
  };

  if (!midia) return <div className="universal-vazio">Captura</div>;
  return (
    <div
      ref={janela}
      className={`captura-janela ${controlado ? "controlada" : ""}`}
      data-rolagem={y}
      data-limite={limite}
      onPointerDown={inicio}
      onPointerMove={movimento}
      onPointerUp={fim}
      onPointerCancel={fim}
      onClickCapture={(e) => {
        // A drag scrolls; it never advances the slide in the audience window.
        if (!moveu.current) return;
        moveu.current = false;
        e.stopPropagation();
      }}
    >
      <img
        ref={imagem}
        className="captura-imagem"
        src={enderecoDaMidia(ctx, midia.src)}
        alt={midia.alt || midia.legenda}
        draggable={false}
        onLoad={medir}
        style={{ transform: `translate3d(0, ${-y}px, 0)` }}
      />
    </div>
  );
}

/** Universal layout `captura`: the screenshot alone, in the whole slide. */
export function CapturaDoSlide({ c, ctx }: { c: Record<string, unknown>; ctx: Ctx }) {
  const midia = campoDeMidia(c.captura);
  return (
    <section data-theme-layout="media" className="universal universal-captura" aria-label={midia?.alt || midia?.legenda || t(c.fonte) || "Captura de tela"}>
      <Captura midia={midia} ctx={ctx} />
    </section>
  );
}
