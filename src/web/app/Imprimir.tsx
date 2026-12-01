/** Todos os slides em sequência, um por página, para imprimir ou salvar em PDF. `?notas` acrescenta a fala. */
import { useEffect } from "react";
import { useApresentacao } from "./dados.ts";
import { dimensoes, Quadro } from "./Quadro.tsx";

export function Imprimir({ id }: { id: string }) {
  const { apresentacao, erro } = useApresentacao(id);
  const comNotas = new URLSearchParams(location.search).has("notas");
  useEffect(() => {
    document.body.classList.add("modo-impressao");
    const estilo = document.createElement("style");
    estilo.textContent = `@page{size:1920px ${comNotas ? 1380 : 1080}px;margin:0}`;
    document.head.appendChild(estilo);
    return () => { document.body.classList.remove("modo-impressao"); estilo.remove(); };
  }, [comNotas]);
  if (erro) return <p className="aviso">{erro}</p>;
  if (!apresentacao) return <p className="aviso">Carregando a apresentação.</p>;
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
