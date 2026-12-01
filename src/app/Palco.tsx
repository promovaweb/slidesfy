/** Escala um slide para caber na largura e na altura do elemento que o contém, na proporção do tema dele. */
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

export function Palco({ children, className = "", largura = 1920, altura = 1080 }: { children: ReactNode; className?: string; largura?: number; altura?: number }) {
  const caixa = useRef<HTMLDivElement>(null);
  const [escala, setEscala] = useState(0);
  useLayoutEffect(() => {
    const el = caixa.current;
    if (!el) return;
    const medir = () => setEscala(Math.min(el.clientWidth / largura, el.clientHeight / altura));
    medir();
    const observador = new ResizeObserver(medir);
    observador.observe(el);
    return () => observador.disconnect();
  }, [largura, altura]);
  return (
    <div ref={caixa} className={`palco ${className}`}>
      <div className="palco-quadro" style={{ width: largura * escala, height: altura * escala }}>
        <div className="palco-escala" style={{ width: largura, height: altura, transform: `scale(${escala})`, visibility: escala ? "visible" : "hidden" }}>
          {children}
        </div>
      </div>
    </div>
  );
}
