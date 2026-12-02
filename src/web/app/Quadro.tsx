/**
 * Desenha um slide com o tema e o layout que o slide informa no slidesfy.json.
 * Reduz o conteúdo do slide quando o texto não cabe, para nenhum texto ficar cortado.
 */
import { useLayoutEffect, useRef } from "react";
import type { Apresentacao, Slide } from "../../slides/types.ts";
import type { Ctx } from "./pecas.tsx";
import { registro } from "./temas.ts";
import { Lousa } from "./Lousa.tsx";
import { Audio, Tweet, Video } from "./Universais.tsx";
import { Marca } from "./Desenho.tsx";
import { campoDeMidia } from "../../slides/midia.ts";
import { enderecoDaMidia } from "./pecas.tsx";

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
  /** Slide no ar: os vídeos tocam. Por padrão, só na janela do público. */
  ativo?: boolean;
}

/**
 * Brand colors of the project as CSS variables over the theme tokens. Each role maps to the
 * variables of the base (.sf themes) and of the default family. Dark and chalkboard keep
 * their own backgrounds and text: only the highlight color reaches them.
 */
const papeis: Record<string, { sf: string[]; claro: string[]; escuro: string[] }> = {
  primaria: { sf: ["--petroleo", "--texto"], claro: ["--pet", "--tit", "--forma2", "--marca2"], escuro: [] },
  profunda: { sf: ["--profundo"], claro: ["--deep"], escuro: [] },
  destaque: { sf: ["--turquesa", "--borda", "--menta"], claro: ["--tur", "--forma", "--link-fundo"], escuro: ["--tur", "--forma", "--link-fundo"] },
  destaque_escuro: { sf: ["--turquesa-escuro"], claro: ["--turd", "--ac"], escuro: [] },
  fundo: { sf: ["--claro"], claro: ["--bg"], escuro: [] },
};

/** Builds the style rules of the project brand. Empty when the project sets no colors. */
export function estiloDaMarca(cores: Record<string, string>): string {
  const regra = (grupo: "sf" | "claro" | "escuro") =>
    Object.entries(cores).flatMap(([papel, cor]) => (papeis[papel]?.[grupo] ?? []).map((v) => `${v}:${cor}`)).join(";");
  const [sf, claro, escuro] = [regra("sf"), regra("claro"), regra("escuro")];
  return [
    sf && `.tema.com-marca .sf{${sf}}`,
    claro && `.tema.com-marca:not(.tema-dark):not(.tema-chalkboard){${claro}}`,
    escuro && `.tema.com-marca.tema-dark{${escuro}}`,
  ].filter(Boolean).join("\n");
}

/** Tamanho de desenho do tema de um slide. Tema desconhecido usa Full HD. */
export function dimensoes(slide: Slide | undefined) {
  const def = slide ? registro[slide.tema]?.def : undefined;
  return { largura: def?.largura ?? 1920, altura: def?.altura ?? 1080 };
}

export function Quadro({ apresentacao, slide, posicao, passo, animado, marcarCamera, ativo = animado ?? false }: Propriedades) {
  const caixa = useRef<HTMLDivElement>(null);
  const tema = registro[slide.tema];
  const layout = tema?.layouts[slide.layout];
  const { largura, altura } = dimensoes(slide);
  // 4:3 themes use the whole screen: the camera corner is reserved only in 16:9.
  const camera = tema?.def?.proporcao === "4:3" ? "" : apresentacao.camera;
  const ctx: Ctx = { apresentacao, slide, posicao, total: apresentacao.slides.length, visivel: (i) => passo === undefined || i < passo, ativo };
  const marca = estiloDaMarca(apresentacao.marca?.cores ?? {});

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
    <div ref={caixa} className={`tema tema-${slide.tema} ${animado ? "animado" : ""} ${camera ? `com-camera camera-${camera}` : ""} ${camera && marcarCamera ? "marca-camera" : ""} ${marca ? "com-marca" : ""}`} style={{ width: largura, height: altura }}>
      {marca && <style>{marca}</style>}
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
      ) : layout ? (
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
