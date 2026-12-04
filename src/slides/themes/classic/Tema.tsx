/** Tema clássico: título e conteúdo, em 1296 × 1080 (6:5) e 1920 × 1080 (16:9). */
import type { ReactNode } from "react";
import { Imagem, Itens, l, Rodape, t, Texto, type Ctx, type Layout } from "../../../web/app/pecas.tsx";
import "../base.css";
import "./tema.css";

const comTitulo = (ctx: Ctx, titulo: string, conteudo: ReactNode) => (
  <section className={`sf sf-cl cl-${ctx.slide.layout}`}>
    <header className="cl-titulo"><h2>{titulo}</h2><div className="cl-fio risca" /></header>
    <div className="corpo">{conteudo}</div>
    <Rodape ctx={ctx} />
  </section>
);
const coluna = (campo: unknown, ctx: Ctx) => { const [cabeca, ...itens] = l(campo); return <div><h3>{cabeca}</h3><Itens itens={itens} ctx={{ ...ctx, visivel: () => true }} /></div>; };

export const layouts: Record<string, Layout> = {
  capa: ({ c, ctx }) => <section className="sf sf-cl cl-capa escuro"><div className="cl-lado" /><div className="corpo"><h2>{t(c.titulo)}</h2><div className="cl-fio risca" /><p className="cl-apoio">{t(c.apoio)}</p>{t(c.autor) && <p className="cl-autor">{t(c.autor)}</p>}</div><Rodape ctx={ctx} /></section>,
  texto: ({ c, ctx }) => comTitulo(ctx, t(c.titulo), <Texto md={ctx.slide.corpo} />),
  lista: ({ c, ctx }) => comTitulo(ctx, t(c.titulo), <Itens itens={l(c.itens)} ctx={ctx} />),
  "duas-colunas": ({ c, ctx }) => comTitulo(ctx, t(c.titulo), <div className="cl-colunas">{coluna(c.esquerda, ctx)}{coluna(c.direita, ctx)}</div>),
  imagem: ({ c, ctx }) => comTitulo(ctx, t(c.titulo), <><div className="cl-figura"><Imagem arquivo={c.imagem} ctx={ctx} alt={t(c.legenda)} /></div>{t(c.legenda) && <p className="cl-legenda">{t(c.legenda)}</p>}</>),
  citacao: ({ c, ctx }) => <section className="sf sf-cl cl-citacao"><div className="corpo"><span className="cl-aspas cresce" aria-hidden="true">“</span><blockquote>{t(c.citacao)}</blockquote>{t(c.fonte) && <p className="cl-autor">{t(c.fonte)}</p>}</div><Rodape ctx={ctx} /></section>,
  encerramento: ({ c, ctx }) => <section className="sf sf-cl cl-encerramento escuro"><div className="corpo"><h2>{t(c.titulo)}</h2><div className="cl-fio risca" /><p className="cl-apoio">{t(c.apoio)}</p>{t(c.link) && <p className="cl-link">{t(c.link)}</p>}</div><Rodape ctx={ctx} /></section>,
};
