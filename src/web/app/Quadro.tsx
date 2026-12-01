/**
 * Desenha um slide com o tema e o layout que o frontmatter dele informa.
 * Reduz o conteúdo do slide quando o texto não cabe, para nenhum texto ficar cortado.
 */
import { useLayoutEffect, useRef } from "react";
import type { Apresentacao, Slide } from "../../slides/types.ts";
import type { Ctx } from "./pecas.tsx";
import { registro } from "./temas.ts";

interface Propriedades {
  apresentacao: Apresentacao;
  slide: Slide;
  posicao: number;
  /** Quantos itens já apareceram. Sem valor, todos aparecem. */
  passo?: number;
  /** Liga o movimento de entrada. Usado só na janela do público. */
  animado?: boolean;
  /** Desenha o contorno da área da câmera, para o apresentador conferir. */
  marcarCamera?: boolean;
}

/** Tamanho de desenho do tema de um slide. Tema desconhecido usa Full HD. */
export function dimensoes(slide: Slide | undefined) {
  const def = slide ? registro[slide.tema]?.def : undefined;
  return { largura: def?.largura ?? 1920, altura: def?.altura ?? 1080 };
}

export function Quadro({ apresentacao, slide, posicao, passo, animado, marcarCamera }: Propriedades) {
  const caixa = useRef<HTMLDivElement>(null);
  const tema = registro[slide.tema];
  const layout = tema?.layouts[slide.layout];
  const { largura, altura } = dimensoes(slide);
  const ctx: Ctx = { apresentacao, slide, posicao, total: apresentacao.slides.length, visivel: (i) => passo === undefined || i < passo };

  // Ajuste automático: diminui o corpo do slide até o conteúdo caber.
  useLayoutEffect(() => {
    const ajustar = () => {
      const corpo = caixa.current?.querySelector<HTMLElement>(".corpo");
      if (!corpo) return;
      // O zoom vai nos filhos: a caixa do corpo fica parada e continua respeitando margens e área da câmera.
      const filhos = [...corpo.children] as HTMLElement[];
      const aplicar = (z: number) => filhos.forEach((filho) => { filho.style.zoom = z === 1 ? "" : String(z); });
      // Mede com animações e deslocamentos desligados: um cartão entrando de lado não conta como texto fora da área.
      const tema = caixa.current!;
      tema.dataset.medindo = "";
      let zoom = 1;
      aplicar(1);
      // Compara a caixa de cada filho com a do corpo. O scrollHeight não serve: letras com entrelinha menor que 1 sempre passam alguns pixels.
      const cabe = () => {
        const c = corpo.getBoundingClientRect();
        return filhos.every((filho) => {
          const r = filho.getBoundingClientRect();
          return r.top >= c.top - 1 && r.bottom <= c.bottom + 1 && r.left >= c.left - 1 && r.right <= c.right + 1 && filho.scrollWidth <= filho.clientWidth + 2;
        });
      };
      while (zoom > 0.4 && !cabe()) {
        zoom -= 0.05;
        aplicar(zoom);
      }
      delete tema.dataset.medindo;
      corpo.dataset.zoom = String(Math.round(zoom * 100) / 100);
    };
    ajustar();
    // Mede de novo só se as fontes ainda estavam carregando, para não reiniciar a animação à toa.
    if (document.fonts.status !== "loaded") document.fonts.ready.then(ajustar);
  }, [slide]);

  return (
    <div ref={caixa} className={`tema tema-${slide.tema} ${animado ? "animado" : ""} ${apresentacao.camera ? `com-camera camera-${apresentacao.camera}` : ""} ${apresentacao.camera && marcarCamera ? "marca-camera" : ""}`} style={{ width: largura, height: altura }}>
      {layout ? (
        layout({ c: slide.campos, ctx })
      ) : (
        <section className="slide slide-erro">
          <div className="corpo">
            <h2>Este slide não pôde ser desenhado</h2>
            {slide.avisos.map((aviso, i) => <p key={i}>{aviso}</p>)}
          </div>
        </section>
      )}
    </div>
  );
}
