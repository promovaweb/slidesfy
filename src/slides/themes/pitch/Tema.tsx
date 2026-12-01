/** Tema pitch: painel de título e área de conteúdo, em 1920 × 1080. */
import type { ReactNode } from "react";
import { Imagem, Itens, l, o, Rodape, t, type Ctx, type Layout } from "../../../web/app/pecas.tsx";
import "../base.css";
import "./tema.css";

const dividido = (ctx: Ctx, titulo: string, conteudo: ReactNode) => (
  <section className={`sf sf-pt pt-${ctx.slide.layout}`}>
    <aside className="pt-painel">{ctx.slide.rotulo && <p className="pt-rotulo">{ctx.slide.rotulo}</p>}<h2>{titulo}</h2></aside>
    <div className="corpo">{conteudo}</div>
    <Rodape ctx={ctx} />
  </section>
);
const cheio = (ctx: Ctx, conteudo: ReactNode) => <section className={`sf sf-pt pt-${ctx.slide.layout} escuro`}><div className="pt-circulo cresce" />{conteudo}<Rodape ctx={ctx} /></section>;

export const layouts: Record<string, Layout> = {
  capa: ({ c, ctx }) => cheio(ctx, <div className="corpo"><h2>{t(c.titulo)}</h2><p className="pt-apoio">{t(c.apoio)}</p></div>),
  problema: ({ c, ctx }) => dividido(ctx, t(c.titulo), <Itens itens={l(c.itens)} ctx={ctx} className="pt-dores" />),
  solucao: ({ c, ctx }) => dividido(ctx, t(c.titulo), <><p className="pt-texto">{t(c.apoio)}</p>{t(c.imagem) && <div className="pt-figura"><Imagem arquivo={t(c.imagem)} ctx={ctx} /></div>}</>),
  beneficios: ({ c, ctx }) => <section className="sf sf-pt pt-beneficios"><div className="corpo"><h2>{t(c.titulo)}</h2><div className="pt-grade">{o(c.cartoes).map((cartao, i) => <div key={i} className="pt-cartao"><span>{String(i + 1).padStart(2, "0")}</span><h3>{cartao.titulo}</h3><p>{cartao.texto}</p></div>)}</div></div><Rodape ctx={ctx} /></section>,
  prova: ({ c, ctx }) => <section className="sf sf-pt pt-prova"><div className="corpo"><span className="pt-aspas cresce" aria-hidden="true">“</span><blockquote>{t(c.depoimento)}</blockquote><p className="pt-autor"><strong>{t(c.autor)}</strong>{t(c.cargo) && <span>{t(c.cargo)}</span>}</p></div><Rodape ctx={ctx} /></section>,
  plano: ({ c, ctx }) => dividido(ctx, t(c.titulo), <><Itens itens={l(c.itens)} ctx={ctx} className="pt-inclui" />{t(c.observacao) && <p className="pt-obs">{t(c.observacao)}</p>}</>),
  chamada: ({ c, ctx }) => cheio(ctx, <div className="corpo"><h2>{t(c.titulo)}</h2><p className="pt-apoio">{t(c.apoio)}</p><p className="pt-link">{t(c.link)}</p></div>),
};
