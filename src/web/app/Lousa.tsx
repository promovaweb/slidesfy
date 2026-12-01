/**
 * Whiteboard slide (`layout: lousa`), valid in every theme. The board is blank: the drawing
 * comes from the annotation layer and is saved by the server in the SVG file named in the
 * `lousa` field. Where there is no annotation layer (thumbnails, print, magnifier), the saved
 * SVG is shown as an image, with the file version so it refreshes after each save.
 */
import type { Ctx } from "./pecas.tsx";
import { dd, Logo, t } from "./pecas.tsx";
import "./lousa.css";

export function Lousa({ c, ctx }: { c: Record<string, unknown>; ctx: Ctx }) {
  const fundo = ["preto", "branco", "quadro", "escuro"].includes(t(c.fundo)) ? t(c.fundo) : "preto";
  const arquivo = t(c.lousa);
  const src = arquivo ? `/arquivos/${encodeURIComponent(ctx.apresentacao.id)}/${arquivo.split("/").map(encodeURIComponent).join("/")}?v=${t(c.versao)}` : "";
  return (
    <section className={`sf slide-lousa lousa-${fundo} ${fundo === "branco" ? "" : "escuro"}`} aria-label={t(c.titulo) || "Lousa"}>
      <div className="lousa-brilho" aria-hidden="true" />
      {src && !ctx.ativo && <img className="lousa-desenho" src={src} alt="" />}
      {t(c.titulo) && <h2 className="lousa-titulo">{t(c.titulo)}</h2>}
      <footer className="rodape lousa-rodape">
        <span className="contador">{dd(ctx.posicao)} / {ctx.total}</span>
        <Logo ctx={ctx} />
      </footer>
    </section>
  );
}
