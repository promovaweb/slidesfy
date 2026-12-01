/**
 * Whiteboard slide (`layout: lousa`), valid in every theme. The board is blank: the drawing is
 * the annotations of the slide, live in the annotation layer and saved in slidesfy.json. Where
 * there is no live layer (thumbnails, print, magnifier), the Quadro draws the saved strokes.
 */
import type { Ctx } from "./pecas.tsx";
import { dd, Logo, t } from "./pecas.tsx";
import "./lousa.css";

export function Lousa({ c, ctx }: { c: Record<string, unknown>; ctx: Ctx }) {
  const fundo = ["preto", "branco", "quadro", "escuro"].includes(t(c.fundo)) ? t(c.fundo) : "preto";
  return (
    <section className={`sf slide-lousa lousa-${fundo} ${fundo === "branco" ? "" : "escuro"}`} aria-label={t(c.titulo) || "Lousa"}>
      <div className="lousa-brilho" aria-hidden="true" />
      {t(c.titulo) && <h2 className="lousa-titulo">{t(c.titulo)}</h2>}
      <footer className="rodape lousa-rodape">
        <span className="contador">{dd(ctx.posicao)} / {ctx.total}</span>
        <Logo ctx={ctx} />
      </footer>
    </section>
  );
}
