/** Tema editorial: manchetes, fios e colunas, em 1920 × 1080. */
import type { ReactNode } from "react";
import { dd, Imagem, Itens, l, o, Rodape, t, Texto, Trilha, type Ctx, type Layout } from "../../../web/app/pecas.tsx";
import "../base.css";
import "./tema.css";

const pagina = (ctx: Ctx, classe: string, conteudo: ReactNode, edicao = "") => (
  <section className={`sf sf-ed ed-${ctx.slide.layout} ${classe}`}>
    <header className="ed-fio"><span>{ctx.apresentacao.etiqueta || ctx.apresentacao.titulo}</span><Trilha ctx={ctx} /><span>{edicao}</span></header>
    {conteudo}
    <Rodape ctx={ctx} />
  </section>
);

export const layouts: Record<string, Layout> = {
  capa: ({ c, ctx }) => pagina(ctx, "", <div className="corpo"><h2>{t(c.titulo)}</h2><div className="ed-barra risca" /><p className="ed-fina">{t(c.apoio)}</p></div>, t(c.edicao)),
  abertura: ({ c, ctx }) => pagina(ctx, "escuro", <div className="corpo"><span className="ed-numeral cresce" aria-hidden="true">{dd(ctx.slide.parte + 1)}</span><div><h2>{t(c.titulo)}</h2><p className="ed-fina">{t(c.apoio)}</p></div></div>),
  manchete: ({ c, ctx }) => pagina(ctx, "", <div className="corpo"><h2>{t(c.titulo)}</h2><p className="ed-fina">{t(c.apoio)}</p></div>),
  texto: ({ c, ctx }) => pagina(ctx, "", <div className="corpo"><h2>{t(c.titulo)}</h2><Texto md={ctx.slide.corpo} className="ed-colunas" /></div>),
  destaque: ({ c, ctx }) => pagina(ctx, "", <div className="corpo"><blockquote>{t(c.frase)}</blockquote>{t(c.autor) && <p className="ed-autor">{t(c.autor)}</p>}</div>),
  dados: ({ c, ctx }) => pagina(ctx, "", <div className="corpo"><h2>{t(c.titulo)}</h2><div className="ed-dados">{o(c.dados).map((d, i) => <div key={i}><strong>{d.valor}</strong><span>{d.legenda}</span></div>)}</div></div>),
  lista: ({ c, ctx }) => pagina(ctx, "", <div className="corpo"><h2>{t(c.titulo)}</h2><Itens itens={l(c.itens)} ctx={ctx} ordenada /></div>),
  imagem: ({ c, ctx }) => pagina(ctx, "", <><div className="corpo"><h2>{t(c.titulo)}</h2><p className="ed-fina">{t(c.legenda)}</p></div><div className="ed-foto"><Imagem arquivo={t(c.imagem)} ctx={ctx} alt={t(c.legenda)} /></div></>),
  encerramento: ({ c, ctx }) => pagina(ctx, "escuro", <div className="corpo"><h2>{t(c.titulo)}</h2><p className="ed-fina">{t(c.apoio)}</p>{t(c.link) && <p className="ed-link">{t(c.link)}</p>}</div>),
};
