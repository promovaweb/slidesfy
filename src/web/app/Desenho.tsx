/**
 * Camada de desenho sobre um slide. Arrastar com o botão esquerdo desenha; o botão direito
 * apaga o desenho do slide. Os pontos ficam em coordenadas do slide (a mesma largura e altura
 * do Palco), então o traço acompanha a escala em qualquer janela.
 *
 * Um clique sem arrasto não desenha e segue para o elemento de baixo, como o clique que avança
 * o slide na janela do público. Depois de um traço, o clique que o navegador gera ao soltar o
 * botão é barrado, para o desenho não avançar o slide.
 */
import { useRef, type PointerEvent } from "react";
import type { Traco } from "../../slides/types.ts";

/** Distância em pixels da tela que o mouse precisa andar para o gesto virar traço. */
const LIMIAR = 4;

export function Desenho({
  tracos = [],
  largura = 1920,
  altura = 1080,
  aoRiscar,
  aoLimpar,
}: {
  tracos?: Traco[];
  largura?: number;
  altura?: number;
  /** Recebe o traço a cada movimento do mouse, sempre com o mesmo `id` até soltar o botão. */
  aoRiscar?: (traco: Traco) => void;
  aoLimpar?: () => void;
}) {
  const gesto = useRef<{ id: string; x: number; y: number; pontos: number[]; riscando: boolean; quadro: number } | null>(null);
  const desenhou = useRef(false);
  const interativo = !!aoRiscar;

  /** Converte a posição do mouse na tela para as coordenadas do slide. */
  const noSlide = (e: PointerEvent<SVGSVGElement>) => {
    const caixa = e.currentTarget.getBoundingClientRect();
    return [Math.round(((e.clientX - caixa.left) / caixa.width) * largura), Math.round(((e.clientY - caixa.top) / caixa.height) * altura)];
  };

  const inicio = (e: PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0) return;
    desenhou.current = false;
    gesto.current = { id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`, x: e.clientX, y: e.clientY, pontos: noSlide(e), riscando: false, quadro: 0 };
  };

  const movimento = (e: PointerEvent<SVGSVGElement>) => {
    const g = gesto.current;
    if (!g || !aoRiscar) return;
    if (!g.riscando) {
      if (Math.hypot(e.clientX - g.x, e.clientY - g.y) < LIMIAR) return;
      g.riscando = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    g.pontos.push(...noSlide(e));
    // Envia no máximo um traço por quadro de tela, para não inundar o WebSocket.
    if (!g.quadro) {
      g.quadro = requestAnimationFrame(() => {
        g.quadro = 0;
        aoRiscar({ id: g.id, pontos: [...g.pontos] });
      });
    }
  };

  const fim = () => {
    const g = gesto.current;
    gesto.current = null;
    if (!g?.riscando || !aoRiscar) return;
    cancelAnimationFrame(g.quadro);
    aoRiscar({ id: g.id, pontos: g.pontos });
    desenhou.current = true;
  };

  return (
    <svg
      className={`desenho ${interativo ? "interativo" : ""}`}
      viewBox={`0 0 ${largura} ${altura}`}
      aria-hidden="true"
      onPointerDown={interativo ? inicio : undefined}
      onPointerMove={interativo ? movimento : undefined}
      onPointerUp={interativo ? fim : undefined}
      onPointerCancel={interativo ? fim : undefined}
      onClickCapture={(e) => {
        if (!desenhou.current) return;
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
      {tracos.map((t) => (
        <polyline key={t.id} points={t.pontos.join(" ")} />
      ))}
    </svg>
  );
}
