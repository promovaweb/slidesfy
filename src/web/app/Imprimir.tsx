/** Renders the browser print view and the static source for PNG and PDF exports. */
import { useEffect } from "react";
import { useApresentacao } from "./dados.ts";
import { dimensoes, Quadro } from "./Quadro.tsx";
import { speakerNote } from "./pecas.tsx";

/** Displays every slide using the same inactive frame as the presenter thumbnails. */
export function Imprimir({ id, exportacao = false }: { id: string; exportacao?: boolean }) {
  const { apresentacao, erro } = useApresentacao(id, !exportacao);
  const comNotas = new URLSearchParams(location.search).has("notas");
  useEffect(() => {
    document.body.classList.add("modo-impressao");
    return () => { document.body.classList.remove("modo-impressao"); };
  }, []);
  useEffect(() => {
    if (exportacao && apresentacao) document.title = apresentacao.titulo;
  }, [apresentacao, exportacao]);
  if (erro) return <p className="aviso">{erro}</p>;
  if (!apresentacao) return <p className="aviso">Carregando a apresentação.</p>;
  const alturaNotas = !exportacao && comNotas ? 300 : 0;
  const sizes = new Set(apresentacao.slides.map((slide) => {
    const { largura, altura } = dimensoes(slide);
    const alturaDaPagina = altura + alturaNotas;
    return `@page slide-${largura}-${alturaDaPagina} { size: ${largura}px ${alturaDaPagina}px; margin: 0; }`;
  }));
  return (
    <main className={exportacao ? "impressao exportacao" : "impressao"} data-title={apresentacao.titulo}>
      <style>{[...sizes].join("\n")}</style>
      {apresentacao.slides.map((slide, i) => {
        const { largura, altura } = dimensoes(slide);
        const alturaDaPagina = altura + alturaNotas;
        return (
          <div className="pagina" key={i} style={{ width: largura, height: alturaDaPagina, page: `slide-${largura}-${alturaDaPagina}` }}>
            <div className="pagina-slide" data-layout={slide.layout} data-source-slide={(slide.continuacao?.origem ?? i) + 1} data-page={slide.continuacao?.pagina ?? 1} style={{ width: largura, height: altura }}>
              <Quadro apresentacao={apresentacao} slide={slide} posicao={i + 1} marcarEstouro exportacao={exportacao} />
            </div>
            {(exportacao || comNotas) && <aside className={exportacao ? "fala-impressa fala-exportada" : "fala-impressa"} style={{ width: largura }}>{speakerNote(slide)}</aside>}
          </div>
        );
      })}
    </main>
  );
}
