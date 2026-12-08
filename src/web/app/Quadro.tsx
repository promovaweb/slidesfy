/**
 * Renders a slide at its theme's native size and marks any overflow in its content area.
 */
import { useLayoutEffect, useRef, useState } from "react";
import type { Apresentacao, Continuacao, Slide } from "../../slides/types.ts";
import type { Ctx } from "./pecas.tsx";
import { registro } from "./temas.ts";
import { Lousa } from "./Lousa.tsx";
import { Audio, Tweet, Video } from "./Universais.tsx";
import { CapturaDoSlide, Pagina } from "./Pagina.tsx";
import { Marca } from "./Desenho.tsx";
import { campoDeMidia } from "../../slides/midia.ts";
import { enderecoDaMidia } from "./pecas.tsx";
import { slideStyle } from "./project-style.ts";
import { tamanhos } from "../../slides/themes/tipos.ts";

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
  /** Shows the overflow warning on presenter and print surfaces. */
  marcarEstouro?: boolean;
  /** Slide no ar: os vídeos tocam. Por padrão, só na janela do público. */
  ativo?: boolean;
  /** Static export view: a web page loads so PNG and PDF show its first screen. */
  exportacao?: boolean;
  /** Scroll offset of the full page screenshot of this slide, in slide pixels. */
  rolagem?: number;
  /** Scrolls the screenshot of this slide in every window. */
  aoRolar?: (y: number) => void;
}

/** Tamanho de desenho na proporção ativa do slide. */
export function dimensoes(slide: Slide | undefined) {
  const proporcao = slide?.proporcao ?? "16:9";
  return (slide && registro[slide.tema]?.def.tamanhos[proporcao]) ?? tamanhos[proporcao];
}

/** Shared page progress for any slide that has more than one rendered page. */
function ContinuationIndicator({ pagina, total }: Continuacao) {
  const next = pagina < total;
  return (
    <div className="sf-continua" data-pagina={pagina} data-total={total} data-segue={next ? "sim" : "nao"} role="group" aria-label={`Página ${pagina} de ${total}`}>
      <span className="sf-continua-rotulo">{next ? "Continua" : "Continuação"}</span>
      <ol className="sf-continua-pontos" aria-hidden="true">
        {Array.from({ length: total }, (_, index) => <li key={index} className={index + 1 === pagina ? "atual" : undefined} />)}
      </ol>
    </div>
  );
}

/** Renders the slide shared by the audience, presenter and print views. */
export function Quadro({ apresentacao, slide, posicao, passo, animado, marcarCamera, marcarEstouro, ativo = animado ?? false, exportacao, rolagem, aoRolar }: Propriedades) {
  const caixa = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState(false);
  const tema = registro[slide.tema];
  const layout = tema?.layouts[slide.layout];
  const { largura, altura } = dimensoes(slide);
  // The camera corner is reserved only in 16:9.
  const camera = slide.proporcao === "16:9" ? apresentacao.camera : "";
  const ctx: Ctx = { apresentacao, slide, proporcao: slide.proporcao, continuacao: slide.continuacao, posicao, total: apresentacao.slides.length, visivel: (i) => passo === undefined || i < passo, ativo, publico: animado === true, exportacao, rolagem, aoRolar };

  useLayoutEffect(() => {
    const root = caixa.current!;
    const body = root.querySelector<HTMLElement>(".corpo");
    if (!body) { setOverflow(false); return; }
    const children = [...body.children];
    let active = true;
    const measure = () => {
      if (!active) return;
      root.dataset.medindo = "";
      const bounds = body.getBoundingClientRect();
      const tolerance = root.getBoundingClientRect().width / largura;
      const exceeds = children.some((child) => {
        if (child.hasAttribute("hidden")) return false;
        const box = child.getBoundingClientRect();
        // Children without a rendered box can report coordinates at the page origin.
        if (box.width === 0 && box.height === 0) return false;
        // Element boxes avoid treating glyphs with short line height as vertical overflow.
        return box.top < bounds.top - tolerance || box.bottom > bounds.bottom + tolerance
          || box.left < bounds.left - tolerance || box.right > bounds.right + tolerance
          || child.scrollWidth > child.clientWidth + 2;
      });
      delete root.dataset.medindo;
      setOverflow(exceeds);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(body);
    for (const child of children) observer.observe(child);
    root.addEventListener("load", measure, true);
    root.addEventListener("error", measure, true);
    if (document.fonts.status === "loading") void document.fonts.ready.then(measure);
    return () => {
      active = false;
      observer.disconnect();
      root.removeEventListener("load", measure, true);
      root.removeEventListener("error", measure, true);
    };
  }, [slide, apresentacao, largura]);

  return (
    <div ref={caixa} data-theme-slide={slide.tema} data-proporcao={slide.proporcao} data-estouro={overflow ? "sim" : undefined} className={`tema tema-${slide.tema} ${animado ? "animado" : ""} ${camera ? `com-camera camera-${camera}` : ""} ${camera && marcarCamera ? "marca-camera" : ""} ${overflow && marcarEstouro ? "sf-estouro" : ""}`} style={{ ...slideStyle(apresentacao, slide.tema), width: largura, height: altura }}>
      {/* Audio of the slide plays only where the slide is live: the audience window and the presenter current slide. */}
      {ativo && campoDeMidia(slide.campos["audio"]) ? <audio key={campoDeMidia(slide.campos["audio"])!.src} src={enderecoDaMidia(ctx, campoDeMidia(slide.campos["audio"])!.src)} autoPlay muted={!animado} /> : null}
      {/* Drawings saved in slidesfy.json, where there is no live annotation layer: thumbnails, print and the magnifier. */}
      {!ativo && slide.anotacoes?.length ? (
        <svg className="desenho anotacoes-salvas" viewBox={`0 0 ${largura} ${altura}`} aria-hidden="true">
          {slide.anotacoes.map((t) => <Marca key={t.id} t={t} />)}
        </svg>
      ) : null}
      {slide.layout === "lousa" ? (
        <Lousa c={slide.campos} ctx={ctx} />
      ) : slide.layout === "video" ? (
        <Video c={slide.campos} ctx={ctx} />
      ) : slide.layout === "tweet" ? (
        <Tweet c={slide.campos} ctx={ctx} />
      ) : slide.layout === "audio" ? (
        <Audio c={slide.campos} ctx={ctx} />
      ) : slide.layout === "pagina" ? (
        <Pagina c={slide.campos} ctx={ctx} />
      ) : slide.layout === "captura" ? (
        <CapturaDoSlide c={slide.campos} ctx={ctx} />
      ) : layout ? (
        layout({ c: slide.campos, ctx })
      ) : (
        <section className="slide slide-erro" data-theme-layout="error">
          <div className="corpo">
            <h2>Este slide não pôde ser desenhado</h2>
            {slide.avisos.map((aviso, i) => <p key={i}>{aviso}</p>)}
          </div>
        </section>
      )}
      {slide.continuacao && slide.continuacao.total > 1 ? <ContinuationIndicator {...slide.continuacao} /> : null}
      {overflow && marcarEstouro ? <span className="sf-nao-cabe">Não cabe</span> : null}
    </div>
  );
}
