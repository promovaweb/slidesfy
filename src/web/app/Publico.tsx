/**
 * Janela do público: um slide por vez, em tela cheia, com transição entre slides.
 * Arrastar o mouse desenha sobre o slide; o botão direito apaga o desenho dele.
 * Cada slide guarda o próprio desenho, então trocar de slide troca o desenho.
 */
import { useEffect, useRef, useState } from "react";
import { useApresentacao } from "./dados.ts";
import { avancar, voltar } from "./navegacao.ts";
import { Palco } from "./Palco.tsx";
import { Desenho, Lupa } from "./Desenho.tsx";
import { dimensoes, Quadro } from "./Quadro.tsx";

export function Publico({ id, base = `/${encodeURIComponent(id)}` }: { id: string; base?: string }) {
  const { apresentacao, erro, estado, ir, desenhos, riscar, limpar, ponteiro, rolagens, rolar } = useApresentacao(id);
  const anterior = useRef(estado.i);
  const proporcaoAnterior = useRef(apresentacao?.proporcao);
  const [saida, setSaida] = useState<{ i: number; sentido: "frente" | "tras" } | null>(null);
  const [sentido, setSentido] = useState<"inicio" | "frente" | "tras">("inicio");
  const clique = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  /** Alterna a tela cheia da janela. */
  const telaCheia = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.();
  };

  // Guarda o slide que está saindo pelo tempo da transição.
  useEffect(() => {
    if (proporcaoAnterior.current !== apresentacao?.proporcao) {
      proporcaoAnterior.current = apresentacao?.proporcao;
      anterior.current = estado.i;
      setSaida(null);
      return;
    }
    if (anterior.current === estado.i) return;
    const novoSentido = estado.i > anterior.current ? "frente" : "tras";
    setSaida({ i: anterior.current, sentido: novoSentido });
    setSentido(novoSentido);
    anterior.current = estado.i;
    const fim = setTimeout(() => setSaida(null), 620);
    return () => clearTimeout(fim);
  }, [apresentacao?.proporcao, estado.i]);

  useEffect(() => {
    if (!apresentacao) return;
    document.title = "Slidesfy";
    const tecla = (e: KeyboardEvent) => {
      // Typing in a text box never triggers the presenter keys.
      if ((e.target as HTMLElement).closest?.("input, textarea, [contenteditable]")) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") { e.preventDefault(); ir(avancar(apresentacao, estado)); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); ir(voltar(apresentacao, estado)); }
      else if (e.key === "Home") ir({ i: 0, p: 0 });
      else if (e.key === "End") ir({ i: apresentacao.slides.length - 1, p: 0 });
      else if (e.key === "f" || e.key === "F") telaCheia();
      else if (e.key === "p" || e.key === "P") window.open(`${base}/painel`, "slidesfy-painel");
    };
    addEventListener("keydown", tecla);
    return () => removeEventListener("keydown", tecla);
  }, [apresentacao, estado, ir, id]);

  if (erro) return <p className="aviso">{erro}</p>;
  if (!apresentacao) return <p className="aviso">Carregando a apresentação.</p>;
  const slide = apresentacao.slides[estado.i];
  if (!slide) return <p className="aviso">Esta apresentação ainda não tem slides.</p>;
  const saindo = saida ? apresentacao.slides[saida.i] : undefined;
  // A web page takes clicks and keys, and a screenshot scrolls by drag: the drawing layer lets the mouse through.
  const livre = slide.layout === "pagina" || slide.layout === "captura";

  return (
    <main
      className="publico"
      title="Um clique avança. Arrastar desenha, o botão direito apaga o desenho. Dois cliques alternam a tela cheia."
      onClick={() => {
        // Espera um instante para distinguir o clique simples do clique duplo.
        clearTimeout(clique.current);
        clique.current = setTimeout(() => ir(avancar(apresentacao, estado)), 240);
      }}
      onDoubleClick={() => {
        clearTimeout(clique.current);
        telaCheia();
      }}
    >
      {saindo && saida && (
        <div key={`sai-${saida.i}`} className={`camada sai-${saida.sentido}`} aria-hidden="true">
          <Palco {...dimensoes(saindo)}>
            <Quadro apresentacao={apresentacao} slide={saindo} posicao={saida.i + 1} rolagem={rolagens[saida.i]} />
            <Desenho {...dimensoes(saindo)} tracos={desenhos[saida.i]} />
          </Palco>
        </div>
      )}
      <div key={`entra-${estado.i}`} className={`camada entra-${sentido}`}>
        <Palco {...dimensoes(slide)}>
          <Quadro apresentacao={apresentacao} slide={slide} posicao={estado.i + 1} passo={estado.p} animado rolagem={rolagens[estado.i]} aoRolar={(y) => rolar(estado.i, y)} />
          <Lupa ponteiro={ponteiro}>
            <Quadro apresentacao={apresentacao} slide={slide} posicao={estado.i + 1} passo={estado.p} rolagem={rolagens[estado.i]} />
          </Lupa>
          <Desenho {...dimensoes(slide)} tracos={desenhos[estado.i]} ponteiro={ponteiro} ferramenta={livre ? "mao" : "caneta"} aoRiscar={(t) => riscar(estado.i, t)} aoLimpar={() => limpar(estado.i)} />
        </Palco>
      </div>
    </main>
  );
}
