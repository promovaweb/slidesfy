/** Tema técnico: código, terminal e passos, em 1920 × 1080. */
import type { ReactNode } from "react";
import { dd, Imagem, Itens, l, Rodape, t, Trilha, type Ctx, type Layout } from "../../../web/app/pecas.tsx";
import "../base.css";
import "./tema.css";

const tela = (ctx: Ctx, conteudo: ReactNode) => (
  <section className={`sf sf-tc escuro tc-${ctx.slide.layout}`}>
    <header className="tc-topo"><span>{ctx.apresentacao.etiqueta || ctx.apresentacao.titulo}</span><Trilha ctx={ctx} /></header>
    {conteudo}
    <Rodape ctx={ctx} />
  </section>
);
/** Bloco de código com as linhas de comentário esmaecidas. */
const Codigo = ({ texto, linguagem }: { texto: string; linguagem?: string }) => (
  <pre className="tc-codigo">{linguagem && <span className="tc-ling">{linguagem}</span>}<code>{texto.replace(/\n$/, "").split("\n").map((linha, i) => <span key={i} className={/^\s*(#|\/\/)/.test(linha) ? "tc-com" : ""}>{linha || " "}{"\n"}</span>)}</code></pre>
);

export const layouts: Record<string, Layout> = {
  capa: ({ c, ctx }) => tela(ctx, <div className="corpo">{t(c.modulo) && <p className="tc-mono">{t(c.modulo)}</p>}<h2>{t(c.titulo)}</h2><p className="tc-apoio">{t(c.apoio)}</p></div>),
  topico: ({ c, ctx }) => tela(ctx, <div className="corpo"><p className="tc-mono">{"// "}{dd(ctx.slide.parte + 1)}</p><h2>{t(c.titulo)}</h2><p className="tc-apoio">{t(c.apoio)}</p></div>),
  codigo: ({ c, ctx }) => tela(ctx, <div className="corpo"><h2>{t(c.titulo)}</h2><div className="tc-duas"><Codigo texto={t(c.codigo)} linguagem={t(c.linguagem)} />{l(c.notas).length > 0 && <Itens itens={l(c.notas)} ctx={ctx} className="tc-notas" />}</div></div>),
  terminal: ({ c, ctx }) => tela(ctx, <div className="corpo"><h2>{t(c.titulo)}</h2><ol className="tc-codigo tc-sessao">{l(c.linhas).map((linha, i) => <li key={i} className={`passo ${ctx.visivel(i) ? "" : "oculto"} ${linha.startsWith("$ ") ? "tc-cmd" : ""}`}>{linha}</li>)}</ol></div>),
  passos: ({ c, ctx }) => tela(ctx, <div className="corpo"><h2>{t(c.titulo)}</h2><Itens itens={l(c.itens)} ctx={ctx} ordenada className="tc-passos" /></div>),
  "antes-depois": ({ c, ctx }) => tela(ctx, <div className="corpo"><h2>{t(c.titulo)}</h2><div className="tc-duas iguais"><div><p className="tc-mono">antes</p><Codigo texto={t(c.antes)} /></div><div className="tc-depois"><p className="tc-mono">depois</p><Codigo texto={t(c.depois)} /></div></div></div>),
  diagrama: ({ c, ctx }) => tela(ctx, <div className="corpo"><h2>{t(c.titulo)}</h2><div className="tc-figura"><Imagem arquivo={t(c.imagem)} ctx={ctx} alt={t(c.legenda)} /></div>{t(c.legenda) && <p className="tc-mono">{t(c.legenda)}</p>}</div>),
  resumo: ({ c, ctx }) => tela(ctx, <div className="corpo"><p className="tc-mono">{"// resumo"}</p><h2>{t(c.titulo)}</h2><Itens itens={l(c.itens)} ctx={ctx} className="tc-resumo" /></div>),
  fim: ({ c, ctx }) => tela(ctx, <div className="corpo"><h2>{t(c.titulo)}</h2><p className="tc-apoio">{t(c.apoio)}</p>{t(c.link) && <p className="tc-link">{t(c.link)}</p>}</div>),
};
