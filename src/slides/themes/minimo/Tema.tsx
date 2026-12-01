/** Tema mínimo: um elemento por slide, em 1920 × 1080. */
import type { ReactNode } from "react";
import { Imagem, Itens, l, Rodape, t, type Ctx, type Layout } from "../../../web/app/pecas.tsx";
import "../base.css";
import "./tema.css";

const folha = (ctx: Ctx, conteudo: ReactNode) => <section className={`sf sf-mn mn-${ctx.slide.layout}`}><span className="mn-ponto cresce" />{conteudo}<Rodape ctx={ctx} /></section>;

export const layouts: Record<string, Layout> = {
  capa: ({ c, ctx }) => folha(ctx, <div className="corpo"><h2>{t(c.titulo)}</h2><p className="mn-apoio">{t(c.apoio)}</p></div>),
  frase: ({ c, ctx }) => folha(ctx, <div className="corpo"><h2>{t(c.frase)}</h2></div>),
  palavra: ({ c, ctx }) => folha(ctx, <div className="corpo"><h2>{t(c.palavra)}</h2><p className="mn-apoio">{t(c.apoio)}</p></div>),
  lista: ({ c, ctx }) => folha(ctx, <div className="corpo">{t(c.titulo) && <p className="mn-titulo">{t(c.titulo)}</p>}<Itens itens={l(c.itens)} ctx={ctx} /></div>),
  "imagem-cheia": ({ c, ctx }) => <section className="sf sf-mn mn-imagem-cheia escuro"><div className="mn-foto"><Imagem arquivo={t(c.imagem)} ctx={ctx} alt={t(c.legenda)} /></div>{t(c.legenda) && <div className="corpo"><p className="mn-legenda">{t(c.legenda)}</p></div>}<Rodape ctx={ctx} /></section>,
  fim: ({ c, ctx }) => folha(ctx, <div className="corpo"><h2>{t(c.titulo)}</h2>{t(c.link) && <p className="mn-link">{t(c.link)}</p>}</div>),
};
