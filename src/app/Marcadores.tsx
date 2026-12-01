/**
 * Marcadores da linha do tempo do painel: onde a apresentação está agora e onde deveria estar
 * pelo tempo decorrido. As posições saem das miniaturas desenhadas, então acompanham partes de tamanhos diferentes.
 */
import { useLayoutEffect, useState, type RefObject } from "react";

interface Propriedades {
  /** Elemento com rolagem que contém as miniaturas `.mini`. */
  linha: RefObject<HTMLElement | null>;
  /** Slide no ar. */
  real: number;
  /** Posição prevista pelo tempo, em slides, com fração. `null` quando o cronômetro não começou. */
  previsto: number | null;
  /** Texto do marcador previsto, como "Previsto para 12:30". */
  rotuloPrevisto: string;
  /** Muda a cada atualização do cronômetro, para recalcular. */
  versao: unknown;
}

/** Centro horizontal de cada miniatura, em pixels, medido a partir do início da área com rolagem. */
function centros(linha: HTMLElement): number[] {
  const base = linha.getBoundingClientRect().left - linha.scrollLeft;
  return [...linha.querySelectorAll<HTMLElement>(".mini")].map((mini) => {
    const r = mini.getBoundingClientRect();
    return r.left - base + r.width / 2;
  });
}

/** Posição de uma fração de slide entre os centros das miniaturas vizinhas. */
function interpolar(posicoes: number[], indice: number): number {
  const i = Math.max(0, Math.min(posicoes.length - 1, indice));
  const antes = Math.floor(i);
  const depois = Math.min(posicoes.length - 1, antes + 1);
  return posicoes[antes]! + (posicoes[depois]! - posicoes[antes]!) * (i - antes);
}

export function Marcadores({ linha, real, previsto, rotuloPrevisto, versao }: Propriedades) {
  const [x, setX] = useState<{ real: number; previsto: number | null } | null>(null);
  useLayoutEffect(() => {
    const el = linha.current;
    if (!el) return;
    const medir = () => {
      const posicoes = centros(el);
      if (posicoes.length === 0) return;
      setX({ real: interpolar(posicoes, real), previsto: previsto === null ? null : interpolar(posicoes, previsto) });
    };
    medir();
    const observador = new ResizeObserver(medir);
    observador.observe(el);
    return () => observador.disconnect();
  }, [linha, real, previsto, versao]);
  if (!x) return null;
  const atrasado = x.previsto !== null && x.previsto > x.real + 1;
  return (
    <div className="marcadores" aria-hidden="true">
      {x.previsto !== null && (
        <span className={`marcador previsto ${atrasado ? "atrasado" : ""}`} style={{ transform: `translateX(${x.previsto}px)` }}>
          <span className="marcador-rotulo">{rotuloPrevisto}</span>
        </span>
      )}
      <span className="marcador real" style={{ transform: `translateX(${x.real}px)` }}>
        <span className="marcador-rotulo">Agora</span>
      </span>
    </div>
  );
}
