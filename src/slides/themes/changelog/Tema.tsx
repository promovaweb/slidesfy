/**
 * Changelog theme: release cover, changes by type, breaking changes, points of attention,
 * version timeline and update command, in 1920 × 1080 on a dark stage with slow motion.
 * Inner slides carry a band with the logo, system, version and channel of the latest release slide.
 */
import type { ReactNode } from "react";
import type { Ctx, Layout } from "../../../web/app/pecas.tsx";
import { renderSVG } from "uqr";
import { dd, Imagem, o, t } from "../../../web/app/pecas.tsx";
import logoPromovawebEscuro from "../../../../brand/logo/promovaweb-logo-dark.png";
import "../base.css";
import "./tema.css";

const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

/** Reads AAAA-MM-DD without time zones. Anything else is shown as written. */
function partesDaData(valor: string): { dia: number; mes: number; ano: number } | null {
  const m = valor.match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? { ano: Number(m[1]), mes: Number(m[2]) - 1, dia: Number(m[3]) } : null;
}
/** Long date: 1 de dezembro de 2026. */
export const dataLonga = (valor: string) => { const p = partesDaData(valor); return p ? `${p.dia} de ${MESES[p.mes]} de ${p.ano}` : valor; };
/** Short date: 01 dez 2026. */
export const dataCurta = (valor: string) => { const p = partesDaData(valor); return p ? `${dd(p.dia)} ${MESES[p.mes]!.slice(0, 3)} ${p.ano}` : valor; };

const CANAIS: Record<string, string> = { estavel: "Estável", beta: "Beta", "pre-release": "Pré-release", rc: "Release candidate", alpha: "Alpha", lts: "LTS", nightly: "Nightly" };
/** Normalizes the channel id: accents, case and the English names are accepted. */
export function idDoCanal(valor: string): string {
  const v = valor.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim().replace(/[\s_]+/g, "-");
  if (["stable", "estavel", "latest", "release"].includes(v)) return "estavel";
  if (["prerelease", "pre-release", "preview", "pre"].includes(v)) return "pre-release";
  if (["rc", "release-candidate", "candidate"].includes(v)) return "rc";
  return CANAIS[v] ? v : v ? "pre-release" : "estavel";
}
const Canal = ({ valor, compacto }: { valor: string; compacto?: boolean }) => {
  const id = idDoCanal(valor);
  return <span className={`cg-selo canal-${id} ${compacto ? "compacto" : ""}`}>{CANAIS[id]}</span>;
};
const Breaking = ({ n }: { n: number }) =>
  n > 0
    ? <span className="cg-selo cg-selo-breaking"><Icone nome="alerta" />{n === 1 ? "1 breaking change" : `${n} breaking changes`}</span>
    : <span className="cg-selo cg-sem-breaking"><Icone nome="escudo" />Sem breaking changes</span>;

const ICONES: Record<string, ReactNode> = {
  novidades: <path d="M12 5v14M5 12h14" />,
  melhorias: <path d="M12 19V5M6 11l6-6 6 6" />,
  correcoes: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  seguranca: <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z" />,
  desempenho: <path d="M13 3L5 14h6l-1 7 8-11h-6l1-7z" />,
  remocoes: <path d="M5 12h14" />,
  alerta: <path d="M12 4l9 16H3l9-16zM12 10v4M12 17.5v.5" />,
  escudo: <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3zM9 12l2 2 4-4" />,
};
const Icone = ({ nome }: { nome: string }) => <svg className="cg-icone" viewBox="0 0 24 24" aria-hidden="true">{ICONES[nome] ?? ICONES.novidades}</svg>;

const TIPOS: Record<string, string> = { novidades: "Novidades", melhorias: "Melhorias", correcoes: "Correções", seguranca: "Segurança", desempenho: "Desempenho", remocoes: "Remoções" };
/** Normalizes the change type: accents and singular forms are accepted. */
export function idDoTipo(valor: string): string {
  const v = valor.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
  const prefixos: [string, string][] = [["nov", "novidades"], ["new", "novidades"], ["melh", "melhorias"], ["impr", "melhorias"], ["corr", "correcoes"], ["fix", "correcoes"], ["segu", "seguranca"], ["secu", "seguranca"], ["dese", "desempenho"], ["perf", "desempenho"], ["remo", "remocoes"], ["remov", "remocoes"]];
  return prefixos.find(([p]) => v.startsWith(p))?.[1] ?? "novidades";
}

/** Logo of the system in a light tile; without a logo, the initials of the name. */
function LogoDoSistema({ c, ctx, className = "" }: { c: Record<string, unknown>; ctx: Ctx; className?: string }) {
  const sistema = t(c.sistema);
  return (
    <div className={`cg-logo ${className}`}>
      {c.logo ? <Imagem arquivo={c.logo} ctx={ctx} alt={sistema} /> : <span>{sistema.split(/\s+/).map((p) => p[0]).join("").slice(0, 2).toUpperCase()}</span>}
    </div>
  );
}

/** The release slide that rules this slide: the nearest release slide at or before it. */
function releaseDe(ctx: Ctx): Record<string, unknown> | null {
  for (let i = ctx.posicao - 1; i >= 0; i--) {
    const s = ctx.apresentacao.slides[i];
    if (s?.layout === "release") return s.campos;
  }
  return null;
}

/** Footer logo: the project brand (marca in slidesfy.json) or, by default, the Promovaweb logo. */
function RodapeChangelog({ ctx }: { ctx: Ctx }) {
  const { logo, logoEscuro, nome } = ctx.apresentacao.marca;
  const src = logoEscuro || logo || logoPromovawebEscuro;
  return <footer className="cg-rodape"><img src={src} alt={logo || logoEscuro ? nome : "Promovaweb"} /></footer>;
}

/** Address with a scheme, ready for the QR code. */
const comProtocolo = (endereco: string) => (/^[a-z]+:\/\//i.test(endereco) ? endereco : `https://${endereco}`);

/** QR code of an address, drawn live as SVG in the current text colour. */
function QrCode({ endereco }: { endereco: string }) {
  const svg = renderSVG(comProtocolo(endereco), { border: 0, blackColor: "currentColor", whiteColor: "transparent" });
  return <div className="cg-qr" role="img" aria-label={`QR code de ${endereco}`}><div dangerouslySetInnerHTML={{ __html: svg }} /><p>{endereco.replace(/^https?:\/\//i, "")}</p></div>;
}

/** Band on top of inner slides: logo, system, version, channel and date of the release. */
function Faixa({ ctx }: { ctx: Ctx }) {
  const r = releaseDe(ctx);
  if (!r) return null;
  return (
    <header className="cg-faixa">
      <LogoDoSistema c={r} ctx={ctx} className="mini" />
      <strong>{t(r.sistema)}</strong>
      <span className="cg-faixa-versao">v{t(r.versao).replace(/^v/i, "")}</span>
      <Canal valor={t(r.canal)} compacto />
      {ctx.slide.continuacao && ctx.slide.continuacao.total > 1 && <span className="cg-faixa-pagina" aria-label={`Página ${ctx.slide.continuacao.pagina} de ${ctx.slide.continuacao.total}`}>{ctx.slide.continuacao.pagina}/{ctx.slide.continuacao.total}</span>}
    </header>
  );
}

const palco = (ctx: Ctx, conteudo: ReactNode, extra = "") => (
  <section className={`sf sf-cg escuro cg-${ctx.slide.layout} ${ctx.proporcao === "6:5" ? "cg-65" : ""} ${ctx.ativo ? "cg-vivo" : ""} ${extra}`}>
    <div className="cg-brilho" aria-hidden="true" />
    <div className="cg-grade" aria-hidden="true" />
    <div className="cg-varredura" aria-hidden="true" />
    {!["release", "encerramento", "espera"].includes(ctx.slide.layout) && <Faixa ctx={ctx} />}
    {conteudo}
    {ctx.slide.layout !== "espera" && <RodapeChangelog ctx={ctx} />}
  </section>
);
/** Where a paged list sits: "segue" when it goes on to the next page, "continua" when it picks up from the previous one. */
const emPaginas = (ctx: Ctx) => {
  const p = ctx.slide.continuacao;
  return p ? `${p.pagina < p.total ? "segue" : ""} ${p.pagina > 1 ? "continua" : ""}` : "";
};
/** Items already shown in earlier pages of the same slide, so numbering carries on. */
const deslocamento = (ctx: Ctx, campo = "itens") => ctx.slide.itemOffsets?.[campo] ?? 0;
const Rotulo = ({ ctx }: { ctx: Ctx }) => (ctx.slide.rotulo ? <p className="cg-rotulo">{ctx.slide.rotulo}</p> : null);

/** Size class of the version on the cover, so long versions (2.4.0-beta.1) still fit. */
const tamanhoDaVersao = (v: string) => (v.length <= 6 ? "v-g" : v.length <= 9 ? "v-m" : "v-p");

export const layouts: Record<string, Layout> = {
  espera: ({ c, ctx }) => {
    const { logo, logoEscuro, nome } = ctx.apresentacao.marca;
    return palco(ctx, <div className="cg-espera-palco">
      <div className="cg-espera-luz" aria-hidden="true"><i /><i /><i /></div>
      <div className="cg-espera-logo">
        {c.logo ? <Imagem arquivo={c.logo} ctx={ctx} alt={nome || "Logo"} /> : <img src={logoEscuro || logo || logoPromovawebEscuro} alt={logo || logoEscuro ? nome : "Promovaweb"} />}
      </div>
      {t(c.texto) && <p className="cg-espera-texto">{t(c.texto)}</p>}
    </div>);
  },

  release: ({ c, ctx }) => {
    const versao = t(c.versao).replace(/^v/i, "");
    const anteriores = o(c.linha).filter((v) => v.versao && v.versao.replace(/^v/i, "") !== versao).slice(-4);
    const linha = [...anteriores.map((v) => ({ versao: v.versao ?? "", data: v.data ?? "", canal: v.canal ?? "", atual: "" })), { versao, data: t(c.data), canal: t(c.canal), atual: "sim" }];
    return palco(ctx, <>
      <div className="corpo">
        <div className="cg-topo">
          <LogoDoSistema c={c} ctx={ctx} className="cresce" />
          <div>
            <p className="cg-sistema">{t(c.sistema)}</p>
            <div className="cg-selos"><Canal valor={t(c.canal)} /><Breaking n={Number(c.breaking) || 0} /></div>
          </div>
        </div>
        <p className={`cg-versao ${tamanhoDaVersao(versao)}`}><span>v</span>{versao}</p>
        <p className="cg-data">{dataLonga(t(c.data))}</p>
        {t(c.resumo) && <p className="cg-resumo">{t(c.resumo)}</p>}
      </div>
      <ol className="cg-linha" aria-label="Linha do tempo das versões">
        {linha.map((v, i) => (
          <li key={i} className={v.atual ? "atual" : ""}>
            <i aria-hidden="true" />
            <strong>v{v.versao.replace(/^v/i, "")}</strong>
            <span>{dataCurta(v.data)}</span>
            {idDoCanal(v.canal) !== "estavel" && <em>{CANAIS[idDoCanal(v.canal)]}</em>}
          </li>
        ))}
      </ol>
    </>);
  },

  resumo: ({ c, ctx }) => palco(ctx, <div className="corpo">
    <Rotulo ctx={ctx} />
    {t(c.titulo) && <h2>{t(c.titulo)}</h2>}
    <p className="cg-texto">{t(c.texto)}</p>
    {o(c.numeros).length > 0 && (
      <div className="cg-numeros">
        {o(c.numeros).map((n, i) => (
          <div key={i} className={`cg-numero ${/breaking/i.test(n.rotulo ?? "") && Number(n.valor) > 0 ? "perigo" : ""}`}><strong>{n.valor}</strong><span>{n.rotulo}</span></div>
        ))}
      </div>
    )}
  </div>),

  mudancas: ({ c, ctx }) => {
    const tipo = idDoTipo(t(c.tipo));
    return palco(ctx, <div className="corpo">
      <div className="cg-tipo"><span className="cg-tipo-icone"><Icone nome={tipo} /></span><h2>{t(c.titulo) || TIPOS[tipo]}</h2></div>
      <ol className={`cg-itens ${emPaginas(ctx)}`}>
        {o(c.itens).map((item, i) => (
          <li key={i} className={`passo ${ctx.visivel(i) ? "" : "oculto"}`}>
            <i aria-hidden="true" />
            <div><strong>{item.titulo}</strong>{item.texto && <span>{item.texto}</span>}</div>
          </li>
        ))}
      </ol>
    </div>, `tipo-${tipo}`);
  },

  breaking: ({ c, ctx }) => palco(ctx, <>
    <div className="cg-listras" aria-hidden="true" />
    <div className="corpo">
      <div className="cg-tipo"><span className="cg-tipo-icone"><Icone nome="alerta" /></span><h2>{t(c.titulo) || ctx.slide.rotulo || "Breaking changes"}</h2></div>
      <div className="cg-quebras">
        {o(c.itens).map((item, i) => (
          <div key={i} className={`cg-quebra passo ${ctx.visivel(i) ? "" : "oculto"}`}>
            <strong><span className="cg-quebra-n">{dd(deslocamento(ctx) + i + 1)}</span>{item.titulo}</strong>
            <div className="cg-antes-depois">
              <div className="antes"><small>Antes</small><code>{item.antes}</code></div>
              <span className="cg-seta" aria-hidden="true">→</span>
              <div className="depois"><small>Depois</small><code>{item.depois}</code></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </>),

  atencao: ({ c, ctx }) => palco(ctx, <div className="corpo">
    <Rotulo ctx={ctx} />
    {t(c.titulo) && <h2>{t(c.titulo)}</h2>}
    <div className="cg-cartoes">
      {o(c.itens).map((item, i) => (
        <div key={i} className={`cg-cartao passo ${ctx.visivel(i) ? "" : "oculto"}`}>
          <span className="cg-cartao-n">{dd(deslocamento(ctx) + i + 1)}</span>
          <strong>{item.titulo}</strong>
          {item.texto && <p>{item.texto}</p>}
          {item.teste && <p className="cg-teste"><small>Teste</small>{item.teste}</p>}
        </div>
      ))}
    </div>
  </div>),

  "linha-do-tempo": ({ c, ctx }) => {
    const versoes = o(c.versoes);
    const atual = versoes.findIndex((v) => /^(sim|true|1|yes)$/i.test(v.atual ?? ""));
    const marcada = atual >= 0 ? atual : versoes.length - 1;
    return palco(ctx, <div className="corpo">
      <Rotulo ctx={ctx} />
      {t(c.titulo) && <h2>{t(c.titulo)}</h2>}
      <ol className="cg-trilho" style={{ gridTemplateColumns: `repeat(${Math.max(versoes.length, 1)}, minmax(0, 1fr))` }}>
        {versoes.map((v, i) => (
          <li key={i} className={`passo ${ctx.visivel(i) ? "" : "oculto"} ${i === marcada ? "atual" : ""}`}>
            <span className="cg-trilho-data">{dataCurta(v.data ?? "")}</span>
            <i aria-hidden="true" />
            <strong>v{(v.versao ?? "").replace(/^v/i, "")}</strong>
            <Canal valor={v.canal ?? ""} compacto />
            {v.destaque && <p>{v.destaque}</p>}
          </li>
        ))}
      </ol>
    </div>);
  },

  atualizar: ({ c, ctx }) => palco(ctx, <div className="corpo">
    <Rotulo ctx={ctx} />
    {t(c.titulo) && <h2>{t(c.titulo)}</h2>}
    <div className="cg-comando">
      <pre>{t(c.comando).split("\n").filter(Boolean).map((linha, i) => <code key={i}><span aria-hidden="true">$ </span>{linha}{"\n"}</code>)}</pre>
    </div>
    {t(c.observacao) && <p className="cg-obs">{t(c.observacao)}</p>}
  </div>),

  secao: ({ c, ctx }) => {
    const partes = ctx.apresentacao.partes;
    const atual = ctx.slide.parte;
    const numero = t(c.numero) || (atual >= 0 ? dd(atual + 1) : "");
    return palco(ctx, <>
      <div className="corpo">
        <div className="cg-abertura">
          {numero && <p className="cg-secao-n cresce" aria-hidden="true">{/^\d$/.test(numero) ? dd(Number(numero)) : numero}</p>}
          <div className="cg-secao-texto">
            <Rotulo ctx={ctx} />
            <h2>{t(c.titulo)}</h2>
            {t(c.apoio) && <p className="cg-texto">{t(c.apoio)}</p>}
          </div>
        </div>
      </div>
      {partes.length > 1 && (
        <ol className="cg-partes" aria-label="Partes da apresentação" style={{ gridTemplateColumns: `repeat(${partes.length}, minmax(0, 1fr))`, ["--progresso" as string]: String(atual >= 0 ? (atual + 0.5) / partes.length : 0) }}>
          {partes.map((nome, i) => (
            <li key={i} className={i === atual ? "atual" : i < atual ? "feita" : ""} aria-current={i === atual ? "step" : undefined}>
              <i aria-hidden="true" />
              <span>{dd(i + 1)}</span>
              <strong>{nome}</strong>
            </li>
          ))}
        </ol>
      )}
    </>);
  },

  encerramento: ({ c, ctx }) => palco(ctx, <div className="corpo">
    <div className="cg-fecho">
      <h2>{t(c.titulo)}</h2>
      {t(c.apoio) && <p className="cg-texto">{t(c.apoio)}</p>}
      <p className="cg-link">{t(c.link).replace(/^https?:\/\//i, "")}</p>
    </div>
    {(t(c.qr) || t(c.link)) && <QrCode endereco={t(c.qr) || t(c.link)} />}
  </div>),
};
