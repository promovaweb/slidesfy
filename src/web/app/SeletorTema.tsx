/**
 * Theme switch of the presenter bar (spec 0015): a button with the current theme name that opens
 * a popover anchored to it, with one thumbnail per theme of the project's theme family. Each
 * thumbnail draws the slide on air in that theme with the same `Quadro` of the timeline; a
 * universal slide (page, screenshot, video, tweet, audio, whiteboard) uses the first slide of the
 * project as the sample. Shown only when the family has more than one theme.
 *
 * Keyboard: Tab reaches the button, Enter or Space opens, arrows move in the grid, Enter or Space
 * chooses, Esc closes; closing returns the focus to the button. A click outside closes.
 * Presentational: the caller owns the change and saves it.
 */
import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import type { Apresentacao, Slide } from "../../slides/types.ts";
import { themeFamily } from "../../slides/themes/definicoes.ts";
import { Icone } from "./Icone.tsx";
import { Palco } from "./Palco.tsx";
import { dimensoes, Quadro } from "./Quadro.tsx";
import { registro } from "./temas.ts";

/** Layouts that every theme draws the same way: they say nothing about a theme. */
export const LAYOUTS_UNIVERSAIS = new Set(["pagina", "captura", "video", "tweet", "audio", "lousa"]);

/** Slide used as the sample of every theme: the slide on air, or the first one when it is universal. */
export function slideDeAmostra(apresentacao: Apresentacao, indice: number): Slide | undefined {
  const atual = apresentacao.slides[indice];
  if (atual && !LAYOUTS_UNIVERSAIS.has(atual.layout)) return atual;
  return apresentacao.slides[0];
}

/** The sample slide in another theme. A slide with a theme of its own keeps it, as in the saved project. */
export function slideNoTema(slide: Slide, temaDoProjeto: string, tema: string): Slide {
  return slide.tema === temaDoProjeto ? { ...slide, tema } : slide;
}

/** Columns the grid draws now (four on wide screens, two on narrow ones); the vertical arrows move by this step. */
const colunasDa = (grade: HTMLElement) => Math.max(1, getComputedStyle(grade).gridTemplateColumns.split(" ").filter(Boolean).length);

/** Theme button and thumbnail popover for the presenter bar. */
export function SeletorTema({ apresentacao, indice, aoTrocar }: { apresentacao: Apresentacao; indice: number; aoTrocar: (tema: string) => Promise<void> }) {
  const grade = useId();
  const raiz = useRef<HTMLDivElement>(null);
  const botao = useRef<HTMLButtonElement>(null);
  const opcoes = useRef<(HTMLButtonElement | null)[]>([]);
  const [aberto, setAberto] = useState(false);
  const [trocando, setTrocando] = useState(false);
  const temas = themeFamily(apresentacao.tema).filter((id) => registro[id]);
  const atual = Math.max(0, temas.indexOf(apresentacao.tema));
  const [foco, setFoco] = useState(atual);
  const painel = useRef<HTMLDivElement>(null);
  const [esquerda, setEsquerda] = useState(0);

  // Keeps the popover inside the window: it starts under the button and slides back from the edges.
  useLayoutEffect(() => {
    if (!aberto || !painel.current || !raiz.current) return;
    const margem = 12;
    const ancora = raiz.current.getBoundingClientRect();
    const largura = painel.current.offsetWidth;
    const inicio = Math.min(ancora.left, innerWidth - margem - largura);
    setEsquerda(Math.max(margem, inicio) - ancora.left);
  }, [aberto]);

  useEffect(() => {
    if (!aberto) return;
    const fora = (evento: PointerEvent) => { if (!raiz.current?.contains(evento.target as Node)) setAberto(false); };
    document.addEventListener("pointerdown", fora);
    return () => document.removeEventListener("pointerdown", fora);
  }, [aberto]);

  // Opening puts the focus on the current theme.
  useEffect(() => { if (aberto) opcoes.current[foco]?.focus(); }, [aberto, foco]);

  if (temas.length < 2) return null;
  const amostra = slideDeAmostra(apresentacao, indice);
  const nomeDe = (id: string) => registro[id]?.def.nome ?? id;

  const fechar = () => { setAberto(false); botao.current?.focus(); };
  const abrir = () => { setFoco(atual); setAberto(true); };
  const escolher = async (tema: string) => {
    if (trocando) return;
    if (tema === apresentacao.tema) { fechar(); return; }
    setTrocando(true);
    try { await aoTrocar(tema); fechar(); }
    catch (e) { alert((e as Error).message); }
    finally { setTrocando(false); }
  };

  const navegar = (evento: KeyboardEvent<HTMLDivElement>) => {
    const colunas = colunasDa(evento.currentTarget);
    const passo = ({ ArrowRight: 1, ArrowLeft: -1, ArrowDown: colunas, ArrowUp: -colunas } as Record<string, number>)[evento.key];
    if (evento.key === "Home" || evento.key === "End") {
      evento.preventDefault();
      setFoco(evento.key === "Home" ? 0 : temas.length - 1);
    } else if (passo !== undefined) {
      evento.preventDefault();
      setFoco((f) => Math.min(temas.length - 1, Math.max(0, f + passo)));
    }
  };

  return (
    <div className="seletor-tema" ref={raiz}
      onKeyDown={(evento) => {
        if (evento.key === "Escape" && aberto) { evento.preventDefault(); evento.stopPropagation(); fechar(); }
      }}>
      <button type="button" className="botao seletor-tema-botao" ref={botao} aria-haspopup="true" aria-expanded={aberto} aria-controls={grade}
        title="Troca o tema de todos os slides que seguem o tema do projeto, nesta janela e na do público"
        onClick={() => (aberto ? fechar() : abrir())}>
        <Icone nome="slides" tamanho={16} />
        <span>Tema <b>{nomeDe(apresentacao.tema)}</b></span>
      </button>
      {aberto && (
        <div className="seletor-tema-painel" id={grade} ref={painel} style={{ left: esquerda }}>
          <p className="seletor-tema-titulo">Temas da família {registro[apresentacao.tema]?.def.familia ?? temas[0]}</p>
          <div className="seletor-tema-grade" role="radiogroup" aria-label="Tema da apresentação" aria-busy={trocando} onKeyDown={navegar}>
            {temas.map((tema, i) => (
              <button key={tema} type="button" role="radio" className="seletor-tema-opcao" data-tema={tema}
                ref={(el) => { opcoes.current[i] = el; }}
                aria-checked={tema === apresentacao.tema} tabIndex={i === foco ? 0 : -1}
                onFocus={() => setFoco(i)}
                onClick={() => void escolher(tema)}>
                <span className="seletor-tema-mini" aria-hidden="true" style={{ aspectRatio: apresentacao.proporcao === "6:5" ? "6 / 5" : "16 / 9" }}>
                  {amostra && (
                    <Palco {...dimensoes(slideNoTema(amostra, apresentacao.tema, tema))}>
                      <Quadro apresentacao={{ ...apresentacao, tema }} slide={slideNoTema(amostra, apresentacao.tema, tema)} posicao={apresentacao.slides.indexOf(amostra) + 1} />
                    </Palco>
                  )}
                </span>
                <span className="seletor-tema-nome">{nomeDe(tema)}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
