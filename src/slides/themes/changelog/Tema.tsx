/**
 * Changelog theme: release cover, changes by type, breaking changes, points of attention,
 * version timeline and update command, in 1920 × 1080 on a dark stage with slow motion.
 * Inner slides carry a band with the logo, system, version and channel of the latest release slide.
 */
import type { ReactNode } from "react";
import type { Ctx, Layout } from "../../../web/app/pecas.tsx";
import { dd, Imagem, o, Rodape, t } from "../../../web/app/pecas.tsx";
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
  return <span className={`cl-selo canal-${id} ${compacto ? "compacto" : ""}`}><i aria-hidden="true" />{CANAIS[id]}</span>;
};
const Breaking = ({ n }: { n: number }) =>
  n > 0
    ? <span className="cl-selo cl-selo-breaking"><Icone nome="alerta" />{n === 1 ? "1 breaking change" : `${n} breaking changes`}</span>
    : <span className="cl-selo cl-sem-breaking"><Icone nome="escudo" />Sem breaking changes</span>;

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
const Icone = ({ nome }: { nome: string }) => <svg className="cl-icone" viewBox="0 0 24 24" aria-hidden="true">{ICONES[nome] ?? ICONES.novidades}</svg>;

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
    <div className={`cl-logo ${className}`}>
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

/** Band on top of inner slides: logo, system, version, channel and date of the release. */
function Faixa({ ctx }: { ctx: Ctx }) {
  const r = releaseDe(ctx);
  if (!r) return null;
  return (
    <header className="cl-faixa">
      <LogoDoSistema c={r} ctx={ctx} className="mini" />
      <strong>{t(r.sistema)}</strong>
      <span className="cl-faixa-versao">v{t(r.versao).replace(/^v/i, "")}</span>
      <Canal valor={t(r.canal)} compacto />
      <span className="cl-faixa-data">{dataCurta(t(r.data))}</span>
    </header>
  );
}

const palco = (ctx: Ctx, conteudo: ReactNode, extra = "") => (
  <section className={`sf sf-cl escuro cl-${ctx.slide.layout} ${ctx.slide.tema === "changelog-4x3" ? "cl-43" : ""} ${ctx.ativo ? "cl-vivo" : ""} ${extra}`}>
    <div className="cl-brilho" aria-hidden="true" />
    <div className="cl-grade" aria-hidden="true" />
    <div className="cl-varredura" aria-hidden="true" />
    {ctx.slide.layout !== "release" && ctx.slide.layout !== "encerramento" && <Faixa ctx={ctx} />}
    {conteudo}
    <Rodape ctx={ctx} />
  </section>
);
const Rotulo = ({ ctx }: { ctx: Ctx }) => (ctx.slide.rotulo ? <p className="cl-rotulo">{ctx.slide.rotulo}</p> : null);

/** Size class of the version on the cover, so long versions (2.4.0-beta.1) still fit. */
const tamanhoDaVersao = (v: string) => (v.length <= 6 ? "v-g" : v.length <= 9 ? "v-m" : "v-p");

export const layouts: Record<string, Layout> = {
  release: ({ c, ctx }) => {
    const versao = t(c.versao).replace(/^v/i, "");
    const anteriores = o(c.linha).filter((v) => v.versao && v.versao.replace(/^v/i, "") !== versao).slice(ctx.slide.tema === "changelog-4x3" ? -3 : -4);
    const linha = [...anteriores.map((v) => ({ versao: v.versao ?? "", data: v.data ?? "", canal: v.canal ?? "", atual: "" })), { versao, data: t(c.data), canal: t(c.canal), atual: "sim" }];
    return palco(ctx, <>
      <div className="corpo">
        <div className="cl-topo">
          <LogoDoSistema c={c} ctx={ctx} className="cresce" />
          <div>
            <p className="cl-sistema">{t(c.sistema)}</p>
            <div className="cl-selos"><Canal valor={t(c.canal)} /><Breaking n={Number(c.breaking) || 0} /></div>
          </div>
        </div>
        <p className={`cl-versao ${tamanhoDaVersao(versao)}`}><span>v</span>{versao}</p>
        <p className="cl-data">{dataLonga(t(c.data))}</p>
        {t(c.resumo) && <p className="cl-resumo">{t(c.resumo)}</p>}
      </div>
      <ol className="cl-linha" aria-label="Linha do tempo das versões">
        {linha.map((v, i) => (
          <li key={i} className={v.atual ? "atual" : ""}>
            <i aria-hidden="true" />
            <strong>v{v.versao.replace(/^v/i, "")}</strong>
            <span>{dataCurta(v.data)}{idDoCanal(v.canal) !== "estavel" ? ` · ${CANAIS[idDoCanal(v.canal)]}` : ""}</span>
          </li>
        ))}
      </ol>
    </>);
  },

  resumo: ({ c, ctx }) => palco(ctx, <div className="corpo">
    <Rotulo ctx={ctx} />
    {t(c.titulo) && <h2>{t(c.titulo)}</h2>}
    <p className="cl-texto">{t(c.texto)}</p>
    {o(c.numeros).length > 0 && (
      <div className="cl-numeros">
        {o(c.numeros).map((n, i) => (
          <div key={i} className={`cl-numero ${/breaking/i.test(n.rotulo ?? "") && Number(n.valor) > 0 ? "perigo" : ""}`}><strong>{n.valor}</strong><span>{n.rotulo}</span></div>
        ))}
      </div>
    )}
  </div>),

  mudancas: ({ c, ctx }) => {
    const tipo = idDoTipo(t(c.tipo));
    return palco(ctx, <div className="corpo">
      <div className="cl-tipo"><span className="cl-tipo-icone"><Icone nome={tipo} /></span><h2>{t(c.titulo) || TIPOS[tipo]}</h2></div>
      <ol className="cl-itens">
        {o(c.itens).slice(0, 5).map((item, i) => (
          <li key={i} className={`passo ${ctx.visivel(i) ? "" : "oculto"}`}>
            <i aria-hidden="true" />
            <div><strong>{item.titulo}</strong>{item.texto && <span>{item.texto}</span>}</div>
          </li>
        ))}
      </ol>
    </div>, `tipo-${tipo}`);
  },

  breaking: ({ c, ctx }) => palco(ctx, <>
    <div className="cl-listras" aria-hidden="true" />
    <div className="corpo">
      <div className="cl-tipo"><span className="cl-tipo-icone"><Icone nome="alerta" /></span><h2>{t(c.titulo) || ctx.slide.rotulo || "Breaking changes"}</h2></div>
      <div className="cl-quebras">
        {o(c.itens).slice(0, 3).map((item, i) => (
          <div key={i} className={`cl-quebra passo ${ctx.visivel(i) ? "" : "oculto"}`}>
            <strong>{item.titulo}</strong>
            <div className="cl-antes-depois">
              <div className="antes"><small>Antes</small><code>{item.antes}</code></div>
              <span className="cl-seta" aria-hidden="true">→</span>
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
    <div className="cl-cartoes">
      {o(c.itens).slice(0, 3).map((item, i) => (
        <div key={i} className={`cl-cartao passo ${ctx.visivel(i) ? "" : "oculto"}`}>
          <span className="cl-cartao-n">{dd(i + 1)}</span>
          <strong>{item.titulo}</strong>
          {item.texto && <p>{item.texto}</p>}
          {item.teste && <p className="cl-teste"><small>Teste</small>{item.teste}</p>}
        </div>
      ))}
    </div>
  </div>),

  "linha-do-tempo": ({ c, ctx }) => {
    const versoes = o(c.versoes).slice(0, 6);
    const atual = versoes.findIndex((v) => /^(sim|true|1|yes)$/i.test(v.atual ?? ""));
    const marcada = atual >= 0 ? atual : versoes.length - 1;
    return palco(ctx, <div className="corpo">
      <Rotulo ctx={ctx} />
      {t(c.titulo) && <h2>{t(c.titulo)}</h2>}
      <ol className="cl-trilho" style={{ gridTemplateColumns: `repeat(${Math.max(versoes.length, 1)}, minmax(0, 1fr))` }}>
        {versoes.map((v, i) => (
          <li key={i} className={`passo ${ctx.visivel(i) ? "" : "oculto"} ${i === marcada ? "atual" : ""}`}>
            <span className="cl-trilho-data">{dataCurta(v.data ?? "")}</span>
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
    <div className="cl-terminal">
      <div className="cl-terminal-barra" aria-hidden="true"><i /><i /><i /></div>
      <pre>{t(c.comando).split("\n").filter(Boolean).map((linha, i) => <code key={i}><span aria-hidden="true">$ </span>{linha}{"\n"}</code>)}</pre>
    </div>
    {t(c.observacao) && <p className="cl-obs">{t(c.observacao)}</p>}
  </div>),

  encerramento: ({ c, ctx }) => palco(ctx, <div className="corpo">
    <h2>{t(c.titulo)}</h2>
    {t(c.apoio) && <p className="cl-texto">{t(c.apoio)}</p>}
    <p className="cl-link">{t(c.link)}</p>
  </div>),
};
