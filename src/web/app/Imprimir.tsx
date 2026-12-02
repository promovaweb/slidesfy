/** Renders the browser print view and the static source for PNG and PDF exports. */
import { useEffect } from "react";
import { campoDeMidia } from "../../slides/midia.ts";
import { idDoYoutube } from "../../slides/universais.ts";
import { useApresentacao } from "./dados.ts";
import { dimensoes, Quadro } from "./Quadro.tsx";

/** Displays every slide using the same inactive frame as the presenter thumbnails. */
export function Imprimir({ id, exportacao = false }: { id: string; exportacao?: boolean }) {
  const { apresentacao, erro } = useApresentacao(id, !exportacao);
  const comNotas = new URLSearchParams(location.search).has("notas");
  useEffect(() => {
    document.body.classList.add("modo-impressao");
    const estilo = exportacao ? null : document.createElement("style");
    if (estilo) {
      estilo.textContent = `@page{size:1920px ${comNotas ? 1380 : 1080}px;margin:0}`;
      document.head.appendChild(estilo);
    }
    return () => { document.body.classList.remove("modo-impressao"); estilo?.remove(); };
  }, [comNotas, exportacao]);
  useEffect(() => {
    if (exportacao && apresentacao) document.title = apresentacao.titulo;
  }, [apresentacao, exportacao]);
  if (erro) return <p className="aviso">{erro}</p>;
  if (!apresentacao) return <p className="aviso">Carregando a apresentação.</p>;
  if (exportacao) {
    const sizes = new Set(apresentacao.slides.map((slide) => {
      const { largura, altura } = dimensoes(slide);
      return `@page slide-${largura}-${altura} { size: ${largura}px ${altura}px; margin: 0; }`;
    }));
    return (
      <main className="impressao exportacao" data-title={apresentacao.titulo}>
        <style>{[...sizes].join("\n")}</style>
        {apresentacao.slides.map((slide, i) => {
          const { largura, altura } = dimensoes(slide);
          const video = slide.layout === "video" ? campoDeMidia(slide.campos.video) : null;
          const youtube = video ? idDoYoutube(video.src) : null;
          return (
            <div className="pagina" key={i} style={{ width: largura, height: altura, page: `slide-${largura}-${altura}` }}>
              <div className="pagina-slide" data-layout={slide.layout} style={{ width: largura, height: altura }}>
                <Quadro apresentacao={apresentacao} slide={slide} posicao={i + 1} />
                {youtube && <div className="video-exportado"><strong>Vídeo do YouTube</strong><span>{video?.alt || `youtu.be/${youtube}`}</span></div>}
              </div>
              <aside className="fala-impressa fala-exportada">{slide.fala}</aside>
            </div>
          );
        })}
      </main>
    );
  }
  return (
    <main className="impressao">
      {apresentacao.slides.map((slide, i) => (
        <div className="pagina" key={i} style={{ height: comNotas ? 1380 : 1080 }}>
          <div className="pagina-slide" style={{ width: dimensoes(slide).largura }}>
            <Quadro apresentacao={apresentacao} slide={slide} posicao={i + 1} />
          </div>
          {comNotas && <aside className="fala-impressa">{slide.fala}</aside>}
        </div>
      ))}
    </main>
  );
}
