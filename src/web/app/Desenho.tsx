/**
 * Annotation layer over a slide. The presenter picks a tool in the palette: pen, highlighter,
 * arrow, circle, rectangle, check and cross leave marks that every window sees; the laser and
 * the magnifier follow the mouse and vanish when it leaves the slide; the eraser removes the
 * marks it touches. The right button clears the slide. Points are in slide coordinates (the
 * width and height of the Palco), so marks follow the scale in any window.
 *
 * A click without drag does not draw and reaches the element below, like the click that
 * advances the slide in the audience window. After a mark, the click the browser fires on
 * release is stopped, so drawing never advances the slide.
 */
import { useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { tamanhoDoTexto } from "../../slides/lousa.ts";
import type { FerramentaDeTraco, Ponteiro, Traco } from "../../slides/types.ts";

/** Every tool of the palette. `mao` leaves the mouse free for clicks on the slide. */
export type Ferramenta = FerramentaDeTraco | "laser" | "lupa" | "borracha" | "mao";

/** Screen pixels the mouse must travel for a press to become a drag. */
const LIMIAR = 4;

/** Pen color when a stroke has none, as in the drawings of version 0.1.0. */
export const COR_PADRAO = "#FF2D55";

const novoId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
const formas = new Set<Ferramenta>(["seta", "circulo", "retangulo"]);
const carimbos = new Set<Ferramenta>(["check", "xis"]);

/** Approximate width of a text mark, for the eraser. */
const larguraDoTexto = (t: Traco) => (t.texto ?? "").length * tamanhoDoTexto(t.espessura ?? 7) * 0.56;

/** Points along a mark, used by the eraser to find what the mouse touched. */
function amostras(t: Traco): number[][] {
  const p = t.pontos;
  const [x0 = 0, y0 = 0, x1 = x0, y1 = y0] = p;
  switch (t.ferramenta) {
    case "seta":
      return Array.from({ length: 21 }, (_, k) => [x0 + ((x1 - x0) * k) / 20, y0 + ((y1 - y0) * k) / 20]);
    case "circulo": {
      const [cx, cy, rx, ry] = [(x0 + x1) / 2, (y0 + y1) / 2, Math.abs(x1 - x0) / 2, Math.abs(y1 - y0) / 2];
      return Array.from({ length: 36 }, (_, k) => [cx + rx * Math.cos((k * Math.PI) / 18), cy + ry * Math.sin((k * Math.PI) / 18)]);
    }
    case "retangulo":
      return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].flatMap(([ax, ay], k, cantos) => {
        const [bx, by] = cantos[(k + 1) % 4]!;
        return Array.from({ length: 10 }, (_, j) => [ax! + ((bx! - ax!) * j) / 10, ay! + ((by! - ay!) * j) / 10]);
      });
    case "check":
    case "xis":
      return [[x0, y0]];
    case "texto":
      return Array.from({ length: 11 }, (_, k) => [x0 + (larguraDoTexto(t) * k) / 10, y0]);
    default: {
      const pares: number[][] = [];
      for (let k = 0; k < p.length; k += 2) pares.push([p[k]!, p[k + 1]!]);
      return pares;
    }
  }
}

/** Draws one mark with its tool, color and width. */
export function Marca({ t }: { t: Traco }) {
  const cor = t.cor ?? COR_PADRAO;
  const e = t.espessura ?? 7;
  const [x0 = 0, y0 = 0, x1 = x0, y1 = y0] = t.pontos;
  const traco = { stroke: cor, strokeWidth: e, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (t.ferramenta) {
    case "marcador":
      return <polyline className="marca-marcador" points={t.pontos.join(" ")} {...traco} strokeWidth={e * 4} strokeOpacity={0.38} />;
    case "seta": {
      const angulo = Math.atan2(y1 - y0, x1 - x0);
      const ponta = Math.max(26, e * 4.5);
      const lado = (desvio: number) => `${x1 - ponta * Math.cos(angulo + desvio)},${y1 - ponta * Math.sin(angulo + desvio)}`;
      return (
        <g>
          <line x1={x0} y1={y0} x2={x1} y2={y1} {...traco} />
          <polyline points={`${lado(0.45)} ${x1},${y1} ${lado(-0.45)}`} {...traco} />
        </g>
      );
    }
    case "circulo":
      return <ellipse cx={(x0 + x1) / 2} cy={(y0 + y1) / 2} rx={Math.abs(x1 - x0) / 2} ry={Math.abs(y1 - y0) / 2} {...traco} />;
    case "retangulo":
      return <rect x={Math.min(x0, x1)} y={Math.min(y0, y1)} width={Math.abs(x1 - x0)} height={Math.abs(y1 - y0)} rx={10} {...traco} />;
    case "check": {
      const s = 30 + e * 4;
      return <polyline points={`${x0 - s},${y0} ${x0 - s * 0.35},${y0 + s * 0.65} ${x0 + s},${y0 - s * 0.8}`} {...traco} strokeWidth={e * 1.6} />;
    }
    case "xis": {
      const s = 24 + e * 3;
      return <path d={`M${x0 - s} ${y0 - s}L${x0 + s} ${y0 + s}M${x0 + s} ${y0 - s}L${x0 - s} ${y0 + s}`} {...traco} strokeWidth={e * 1.6} />;
    }
    case "texto":
      return <text className="marca-texto" x={x0} y={y0} fill={cor} fontSize={tamanhoDoTexto(e)} dominantBaseline="middle">{t.texto}</text>;
    default:
      return <polyline points={t.pontos.join(" ")} {...traco} />;
  }
}

export function Desenho({
  tracos = [],
  largura = 1920,
  altura = 1080,
  ferramenta = "caneta",
  cor = COR_PADRAO,
  espessura = 7,
  ponteiro,
  aoRiscar,
  aoApagar,
  aoLimpar,
  aoApontar,
}: {
  tracos?: Traco[];
  largura?: number;
  altura?: number;
  /** Active tool. Without callbacks, the layer only shows the marks. */
  ferramenta?: Ferramenta;
  cor?: string;
  espessura?: number;
  /** Laser or magnifier to draw, from this window or from another one. */
  ponteiro?: Ponteiro | null;
  /** Receives the mark on every mouse move, always with the same `id` until the button is released. */
  aoRiscar?: (traco: Traco) => void;
  aoApagar?: (id: string) => void;
  aoLimpar?: () => void;
  aoApontar?: (ponteiro: Ponteiro | null) => void;
}) {
  const gesto = useRef<{ id: string; x: number; y: number; pontos: number[]; riscando: boolean; quadro: number } | null>(null);
  const desenhou = useRef(false);
  const quadroDoPonteiro = useRef(0);
  /** Text being typed: where it starts on the slide, until Enter or a click elsewhere. */
  const [escrevendo, setEscrevendo] = useState<{ x: number; y: number } | null>(null);
  const caixa = useRef<HTMLInputElement>(null);
  const interativo = !!aoRiscar && ferramenta !== "mao";
  const apontando = ferramenta === "laser" || ferramenta === "lupa";

  /** Converts the mouse position on screen to slide coordinates. */
  const noSlide = (e: PointerEvent<SVGSVGElement>) => {
    const caixa = e.currentTarget.getBoundingClientRect();
    return [Math.round(((e.clientX - caixa.left) / caixa.width) * largura), Math.round(((e.clientY - caixa.top) / caixa.height) * altura)];
  };

  const enviar = (g: NonNullable<typeof gesto.current>) => aoRiscar?.({ id: g.id, pontos: [...g.pontos], ferramenta: ferramenta as FerramentaDeTraco, cor, espessura });

  /** Eraser: removes every mark within reach of the point. */
  const apagarEm = ([x, y]: number[]) => {
    const alcance = 18 + espessura * 2;
    for (const t of tracos) {
      const perto = amostras(t).some(([px, py]) => Math.hypot(px! - x!, py! - y!) <= alcance + (t.espessura ?? 7) * (t.ferramenta === "marcador" ? 2 : 0.5));
      if (perto) aoApagar?.(t.id);
    }
  };

  const apontar = (e: PointerEvent<SVGSVGElement>) => {
    const [x, y] = noSlide(e);
    if (quadroDoPonteiro.current) return;
    quadroDoPonteiro.current = requestAnimationFrame(() => {
      quadroDoPonteiro.current = 0;
      aoApontar?.({ modo: ferramenta as "laser" | "lupa", x: x!, y: y! });
    });
  };

  /** Saves the typed text as a mark, or drops it when empty. */
  const concluirTexto = (valor: string) => {
    const ponto = escrevendo;
    // Only closes this box: a click elsewhere may have opened the next one already.
    setEscrevendo((atual) => (atual === ponto ? null : atual));
    if (!ponto || !valor.trim()) return;
    aoRiscar?.({ id: novoId(), pontos: [ponto.x, ponto.y], ferramenta: "texto", cor, espessura, texto: valor.trim().slice(0, 500) });
  };

  const inicio = (e: PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0 || apontando) return;
    if (ferramenta === "texto") {
      // A click opens the text box at the point; the click itself must not advance the slide.
      if ((e.target as Element).closest("foreignObject")) return;
      e.preventDefault();
      // A click elsewhere saves the open text first, then opens a new box.
      if (escrevendo && caixa.current) concluirTexto(caixa.current.value);
      const [x, y] = noSlide(e);
      setEscrevendo({ x: x!, y: y! });
      desenhou.current = true;
      return;
    }
    desenhou.current = false;
    gesto.current = { id: novoId(), x: e.clientX, y: e.clientY, pontos: noSlide(e), riscando: false, quadro: 0 };
    if (ferramenta === "borracha") {
      e.currentTarget.setPointerCapture(e.pointerId);
      gesto.current.riscando = true;
      apagarEm(gesto.current.pontos);
    }
  };

  const movimento = (e: PointerEvent<SVGSVGElement>) => {
    if (apontando) return apontar(e);
    const g = gesto.current;
    if (!g || !aoRiscar) return;
    if (ferramenta === "borracha") return apagarEm(noSlide(e));
    if (carimbos.has(ferramenta) || ferramenta === "texto") return;
    if (!g.riscando) {
      if (Math.hypot(e.clientX - g.x, e.clientY - g.y) < LIMIAR) return;
      g.riscando = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (formas.has(ferramenta)) g.pontos = [g.pontos[0]!, g.pontos[1]!, ...noSlide(e)];
    else g.pontos.push(...noSlide(e));
    // At most one message per screen frame, so the WebSocket is not flooded.
    if (!g.quadro) {
      g.quadro = requestAnimationFrame(() => {
        g.quadro = 0;
        enviar(g);
      });
    }
  };

  const fim = () => {
    const g = gesto.current;
    gesto.current = null;
    if (!g || !aoRiscar) return;
    if (carimbos.has(ferramenta)) {
      enviar(g);
      desenhou.current = true;
      return;
    }
    if (!g.riscando) return;
    cancelAnimationFrame(g.quadro);
    if (ferramenta !== "borracha") enviar(g);
    desenhou.current = true;
  };

  const sair = () => {
    if (!apontando) return;
    cancelAnimationFrame(quadroDoPonteiro.current);
    quadroDoPonteiro.current = 0;
    aoApontar?.(null);
  };

  return (
    <svg
      className={`desenho ${interativo ? `interativo ferramenta-${ferramenta}` : ""}`}
      viewBox={`0 0 ${largura} ${altura}`}
      aria-hidden="true"
      onPointerDown={interativo ? inicio : undefined}
      onPointerMove={interativo ? movimento : undefined}
      onPointerUp={interativo ? fim : undefined}
      onPointerCancel={interativo ? fim : undefined}
      onPointerLeave={interativo ? sair : undefined}
      onClickCapture={(e) => {
        // The laser and the magnifier never advance the slide; a mark stops the click that follows it.
        if (!desenhou.current && !apontando) return;
        desenhou.current = false;
        e.stopPropagation();
      }}
      onContextMenu={(e) => {
        if (!aoLimpar) return;
        e.preventDefault();
        e.stopPropagation();
        aoLimpar();
      }}
    >
      {tracos.map((t) => <Marca key={t.id} t={t} />)}
      {escrevendo && (
        <foreignObject key={`${escrevendo.x}-${escrevendo.y}`} x={escrevendo.x} y={escrevendo.y - tamanhoDoTexto(espessura) * 0.75} width={Math.max(200, largura - escrevendo.x - 40)} height={tamanhoDoTexto(espessura) * 1.5}>
          <input
            ref={caixa}
            className="caixa-de-texto"
            autoFocus
            aria-label="Texto da anotação"
            placeholder="Digite e tecle Enter"
            style={{ color: cor, fontSize: tamanhoDoTexto(espessura) }}
            onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
              e.stopPropagation();
              if (e.key === "Enter") concluirTexto(e.currentTarget.value);
              else if (e.key === "Escape") setEscrevendo(null);
            }}
            onBlur={(e) => concluirTexto(e.currentTarget.value)}
          />
        </foreignObject>
      )}
      {ponteiro?.modo === "laser" && (
        <g className="laser">
          <circle cx={ponteiro.x} cy={ponteiro.y} r={34} className="laser-brilho" />
          <circle cx={ponteiro.x} cy={ponteiro.y} r={12} className="laser-ponto" />
        </g>
      )}
      {ponteiro?.modo === "lupa" && <circle className="lupa-aro" cx={ponteiro.x} cy={ponteiro.y} r={RAIO_DA_LUPA} />}
    </svg>
  );
}

/** Radius of the magnifier, in slide pixels. */
export const RAIO_DA_LUPA = 230;
/** Zoom of the magnifier. */
const AUMENTO = 2.2;

/**
 * Magnifier: draws the slide again, enlarged, inside a circle around the pointer. The clip
 * circle is set in the element's own coordinates, so after the scale it has the full radius.
 */
export function Lupa({ ponteiro, children }: { ponteiro?: Ponteiro | null; children: ReactNode }) {
  if (ponteiro?.modo !== "lupa") return null;
  const { x, y } = ponteiro;
  return (
    <div className="lupa" aria-hidden="true">
      <div className="lupa-conteudo" style={{ clipPath: `circle(${RAIO_DA_LUPA / AUMENTO}px at ${x}px ${y}px)`, transformOrigin: `${x}px ${y}px`, transform: `scale(${AUMENTO})` }}>
        {children}
      </div>
    </div>
  );
}
