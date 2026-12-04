/** Tema cartaz: uma frase por slide, em 1296 × 1080 (6:5) e 1920 × 1080 (16:9). */
import type { ReactNode } from "react";
import { Imagem, Itens, l, Rodape, t, type Ctx, type Layout } from "../../../web/app/pecas.tsx";
import "../base.css";
import "./tema.css";

const fundos = new Set(["petroleo", "turquesa", "claro"]);
const cartaz = (ctx: Ctx, fundoPedido: unknown, padrao: string, conteudo: ReactNode) => {
  const fundo = fundos.has(t(fundoPedido)) ? t(fundoPedido) : padrao;
  return <section className={`sf sf-cz cz-${ctx.slide.layout} cz-${fundo} ${fundo === "petroleo" ? "escuro" : ""}`}>{conteudo}<Rodape ctx={ctx} /></section>;
};

export const layouts: Record<string, Layout> = {
  capa: ({ c, ctx }) => cartaz(ctx, "petroleo", "petroleo", <><div className="cz-circulo cresce" /><div className="corpo"><h2>{t(c.titulo)}</h2><p className="cz-apoio">{t(c.apoio)}</p></div></>),
  frase: ({ c, ctx }) => cartaz(ctx, c.fundo, "petroleo", <div className="corpo"><h2>{t(c.frase)}</h2></div>),
  numero: ({ c, ctx }) => cartaz(ctx, c.fundo, "claro", <div className="corpo"><p className="cz-num cresce">{t(c.numero)}</p><p className="cz-apoio">{t(c.legenda)}</p></div>),
  lista: ({ c, ctx }) => cartaz(ctx, c.fundo, "claro", <div className="corpo"><h2>{t(c.titulo)}</h2><Itens itens={l(c.itens)} ctx={ctx} ordenada /></div>),
  pergunta: ({ c, ctx }) => cartaz(ctx, c.fundo, "turquesa", <><span className="cz-interrogacao cresce" aria-hidden="true">?</span><div className="corpo"><h2>{t(c.pergunta)}</h2><p className="cz-apoio">{t(c.apoio)}</p></div></>),
  imagem: ({ c, ctx }) => cartaz(ctx, "petroleo", "petroleo", <><div className="cz-foto"><Imagem arquivo={c.imagem} ctx={ctx} alt={t(c.frase)} /></div>{t(c.frase) && <div className="corpo"><h2>{t(c.frase)}</h2></div>}</>),
  fim: ({ c, ctx }) => cartaz(ctx, "petroleo", "petroleo", <><div className="cz-circulo cresce" /><div className="corpo"><h2>{t(c.titulo)}</h2>{t(c.link) && <p className="cz-link">{t(c.link)}</p>}</div></>),
};
