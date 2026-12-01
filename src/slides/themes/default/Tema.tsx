/** Layouts dos temas padrão, escuro e lousa. Cada slide é desenhado em 1920 × 1080. */
import type { ReactNode } from "react";
import { dd, Imagem, Itens, l, Logo, t, Texto, Trilha, type Ctx, type Layout } from "../../../web/app/pecas.tsx";
import "./tema.css";

const escuros = new Set(["capa", "citacao", "numero", "parte", "proximo", "convite"]);
const semCabecalho = new Set(["capa", "proximo", "convite"]);

/** Escolhe o tamanho da fonte pelo número de caracteres e aplica a escala de título do tema. */
function tamanho(valor: string, faixas: [number, number][]) {
  let px = faixas[faixas.length - 1]![1];
  for (const [limite, valorPx] of faixas) if (valor.length <= limite) { px = valorPx; break; }
  return { fontSize: `calc(${px}px * var(--escala-titulo, 1))` };
}

const Titulo = ({ c, faixas }: { c: Record<string, unknown>; faixas: [number, number][] }) => <h2 className="titulo a1" style={tamanho(t(c.titulo), faixas)}>{t(c.titulo)}</h2>;
const Rotulo = ({ ctx, cor }: { ctx: Ctx; cor: string }) => (ctx.slide.rotulo ? <p className={`rotulo ${cor} a1`}>{ctx.slide.rotulo}</p> : null);

/** Envolve o corpo com o cabeçalho, a trilha de partes e o rodapé. */
function moldura(ctx: Ctx, conteudo: ReactNode, rotuloAcessivel: string) {
  const tipo = ctx.slide.layout;
  const comCabecalho = !semCabecalho.has(tipo);
  return (
    <section className={`slide s-${tipo} ${escuros.has(tipo) ? "escuro" : ""}`} aria-label={rotuloAcessivel}>
      {comCabecalho && (
        <header className="topo">
          {ctx.apresentacao.etiqueta && <span className="enc">{ctx.apresentacao.etiqueta}</span>}
          <Trilha ctx={ctx} />
        </header>
      )}
      {conteudo}
      <footer className="rodape">
        <span className="contador">{dd(ctx.posicao)} / {ctx.total}</span>
        <Logo ctx={ctx} />
      </footer>
    </section>
  );
}

const lista = (classe: string, cor: string, ordenada: boolean, faixa: boolean): Layout => ({ c, ctx }) =>
  moldura(ctx, <>
    {faixa && <div className="faixa" />}
    <div className="corpo">
      <Rotulo ctx={ctx} cor={cor} />
      <Titulo c={c} faixas={[[40, 76], [200, 68]]} />
      <Itens itens={l(c.itens)} ctx={ctx} ordenada={ordenada} className={`${classe} a2`} />
    </div>
  </>, t(c.titulo));

const fecho: Layout = ({ c, ctx }) =>
  moldura(ctx, <>
    <div className="forma f-circulo" /><div className="forma f-anel" />
    <div className="corpo">
      <Rotulo ctx={ctx} cor="r-turquesa" />
      <Titulo c={c} faixas={[[40, 104], [200, 88]]} />
      <p className="apoio a2">{t(c.apoio)}</p>
      {t(c.link) && <p className="link a2">{t(c.link)}</p>}
    </div>
  </>, t(c.titulo));

export const layouts: Record<string, Layout> = {
  capa: ({ c, ctx }) => moldura(ctx, <>
    <div className="forma f-circulo" /><div className="forma f-anel" />
    <div className="corpo">
      {ctx.apresentacao.etiqueta && <p className="rotulo r-acento a1">{ctx.apresentacao.etiqueta}</p>}
      <Titulo c={c} faixas={[[32, 150], [48, 128], [200, 112]]} />
      <p className="apoio a2">{t(c.apoio)}</p>
    </div>
  </>, t(c.titulo)),
  parte: ({ c, ctx }) => moldura(ctx, <>
    <div className="forma f-circulo" />
    <div className="corpo">
      <p className="rotulo r-turquesa a1">Parte {ctx.slide.parte + 1} de {ctx.apresentacao.partes.length}</p>
      <Titulo c={c} faixas={[[22, 132], [200, 112]]} />
      <p className="apoio a2">{t(c.apoio)}</p>
    </div>
  </>, t(c.titulo)),
  citacao: ({ c, ctx }) => {
    const [obra, ...resto] = t(c.fonte).split(", ");
    return moldura(ctx, <>
      <div className="forma f-circulo" />
      <div className="corpo">
        <div className="aspas a1" aria-hidden="true">“</div>
        <blockquote className="citacao a1" style={tamanho(t(c.citacao), [[140, 68], [190, 62], [400, 56]])}>{t(c.citacao)}</blockquote>
        <p className="rotulo r-turquesa a2">{obra}{resto.length > 0 && <><span className="ponto">·</span>{resto.join(", ")}</>}</p>
      </div>
    </>, "Citação");
  },
  ideia: ({ c, ctx }) => moldura(ctx, <div className="corpo">
    <div className="linha a1" />
    <Titulo c={c} faixas={[[34, 96], [48, 84], [200, 76]]} />
    <p className="apoio a2">{t(c.apoio)}</p>
  </div>, t(c.titulo)),
  historia: ({ c, ctx }) => moldura(ctx, <div className="corpo duas">
    <div>
      <Rotulo ctx={ctx} cor="r-turd" />
      <div className="linha a1" />
      <Titulo c={c} faixas={[[40, 76], [50, 68], [200, 60]]} />
    </div>
    <div className="cartao a2">
      <p className="cena">{t(c.cena)}</p>
      <hr />
      <p className="rotulo r-turd">O que ela mostra</p>
      <p className="licao">{t(c.licao)}</p>
    </div>
  </div>, t(c.titulo)),
  numero: ({ c, ctx }) => moldura(ctx, <>
    <div className="forma f-circulo" />
    <div className="corpo duas base">
      <p className="numero a1" style={tamanho(t(c.numero), [[8, 150], [14, 132], [40, 120]])}>{t(c.numero)}</p>
      <p className="legenda a2">{t(c.legenda)}</p>
    </div>
  </>, t(c.numero)),
  comparacao: ({ c, ctx }) => {
    const lado = (campo: unknown, classe: string) => {
      const [nome, frase] = l(campo);
      return <div className={`cartao ${classe}`}><p className="rotulo">{nome}</p><p className="frase">{frase}</p></div>;
    };
    return moldura(ctx, <div className="corpo">
      <div className="linha a1" />
      <Titulo c={c} faixas={[[40, 76], [200, 68]]} />
      <div className="lados a2">{lado(c.esquerda, "lado-claro")}{lado(c.direita, "lado-escuro")}</div>
    </div>, t(c.titulo));
  },
  pratica: lista("numerados", "r-acento", true, false),
  lista: lista("marcados", "r-turd", false, false),
  aplicativo: lista("marcados", "r-turd", false, true),
  "software-house": lista("marcados", "r-turd", false, true),
  plano: lista("marcados", "r-acento", false, false),
  perguntas: lista("lista-perguntas", "r-turd", true, false),
  caminho: ({ c, ctx }) => moldura(ctx, <div className="corpo">
    <Rotulo ctx={ctx} cor="r-turd" />
    <Titulo c={c} faixas={[[200, 60]]} />
    <ol className="caminho a2">
      {l(c.itens).map((item, i) => <li key={i}><span className="marca">{dd(Number(c.inicio ?? 1) + i)}</span><span>{item}</span></li>)}
    </ol>
  </div>, t(c.titulo)),
  texto: ({ c, ctx }) => moldura(ctx, <div className="corpo">
    <Rotulo ctx={ctx} cor="r-turd" />
    <div className="linha a1" />
    <Titulo c={c} faixas={[[40, 76], [200, 68]]} />
    <Texto md={ctx.slide.corpo} className="a2" />
  </div>, t(c.titulo)),
  imagem: ({ c, ctx }) => moldura(ctx, <div className="corpo duas">
    <div>
      <Rotulo ctx={ctx} cor="r-turd" />
      <div className="linha a1" />
      <Titulo c={c} faixas={[[40, 76], [50, 68], [200, 60]]} />
      {t(c.legenda) && <p className="apoio a2">{t(c.legenda)}</p>}
    </div>
    <Imagem arquivo={t(c.imagem)} ctx={ctx} alt={t(c.legenda)} className="a2" />
  </div>, t(c.titulo)),
  proximo: fecho,
  convite: fecho,
};
