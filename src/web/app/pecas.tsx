/** Peças compartilhadas pelos temas: leitura de campos, texto em Markdown, listas com avanço, imagem, trilha e rodapé. */
import { campoDeMidia } from "../../slides/midia.ts";
import type { ReactNode } from "react";
import type { Apresentacao, Continuacao, Slide } from "../../slides/types.ts";
import type { Proporcao } from "../../slides/themes/tipos.ts";

/** Contexto que todo layout recebe além dos campos do slide. */
export interface Ctx {
  apresentacao: Apresentacao;
  slide: Slide;
  proporcao: Proporcao;
  continuacao?: Continuacao;
  /** Posição do slide na apresentação, começando em 1. */
  posicao: number;
  total: number;
  /** Diz se o item de índice `i` de uma lista com avanço já apareceu. */
  visivel: (i: number) => boolean;
  /** True in the audience window and on the presenter's current slide: videos play only there. */
  ativo: boolean;
  /** True only in the audience window. A web page (layout pagina) loads only there. */
  publico?: boolean;
  /** True in the static export view: a web page loads so PNG and PDF show its first screen. */
  exportacao?: boolean;
  /** Scroll offset of the full page screenshot, in slide pixels. */
  rolagem?: number;
  /** Scrolls the screenshot of this slide in every window. Present only where the slide is controlled. */
  aoRolar?: (y: number) => void;
}

/** Um layout recebe os campos do slide e o contexto, e devolve a seção do slide. */
export type Layout = (p: { c: Record<string, unknown>; ctx: Ctx }) => ReactNode;

/** Lê um campo como texto. */
export const t = (v: unknown): string => (v === undefined || v === null ? "" : String(v).trim());
/** Lê um campo como lista de textos. Um texto solto vira lista de um item. */
export const l = (v: unknown): string[] => (Array.isArray(v) ? v.map((i) => (typeof i === "object" && i ? Object.values(i).join(" ") : String(i))) : v ? [String(v)] : []);
/** Lê um campo como lista de objetos com chaves de texto. */
export const o = (v: unknown): Record<string, string>[] =>
  Array.isArray(v) ? v.map((i) => (typeof i === "object" && i ? Object.fromEntries(Object.entries(i).map(([k, x]) => [k, t(x)])) : { texto: String(i) })) : [];
/** Dois dígitos, para numerar itens e slides. */
export const dd = (n: number) => String(n).padStart(2, "0");

/** Notes show the source slide reference on continuation pages. */
export function speakerNote(slide: Slide): string {
  const page = slide.continuacao;
  return page && page.pagina > 1 ? `Continuação do slide ${page.origem + 1}` : slide.fala;
}

/** Formata negrito, itálico, código e link dentro de uma linha. */
function emLinha(texto: string): ReactNode[] {
  const partes = texto.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g);
  return partes.map((p, i) => {
    if (p.startsWith("**")) return <strong key={i}>{p.slice(2, -2)}</strong>;
    if (p.startsWith("`")) return <code key={i}>{p.slice(1, -1)}</code>;
    if (p.startsWith("*") && p.length > 2) return <em key={i}>{p.slice(1, -1)}</em>;
    const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return link ? <span key={i} className="md-link">{link[1]}</span> : p;
  });
}

/** Desenha um texto em Markdown simples: parágrafos, listas, subtítulos, citações e blocos de código. */
export function Texto({ md, className = "" }: { md: string; className?: string }) {
  const blocos: ReactNode[] = [];
  const linhas = md.split("\n");
  for (let i = 0; i < linhas.length; ) {
    const linha = linhas[i]!;
    if (!linha.trim()) { i++; continue; }
    if (linha.startsWith("```")) {
      const codigo: string[] = [];
      for (i++; i < linhas.length && !linhas[i]!.startsWith("```"); i++) codigo.push(linhas[i]!);
      i++;
      blocos.push(<pre key={blocos.length}><code>{codigo.join("\n")}</code></pre>);
    } else if (/^#{1,6} /.test(linha)) {
      blocos.push(<h3 key={blocos.length}>{emLinha(linha.replace(/^#+ /, ""))}</h3>);
      i++;
    } else if (/^(-|\*|\d+\.) /.test(linha)) {
      const ordenada = /^\d+\. /.test(linha);
      const itens: string[] = [];
      for (; i < linhas.length && /^(-|\*|\d+\.) /.test(linhas[i]!); i++) itens.push(linhas[i]!.replace(/^(-|\*|\d+\.) /, ""));
      const Lista = ordenada ? "ol" : "ul";
      blocos.push(<Lista key={blocos.length}>{itens.map((item, k) => <li key={k}>{emLinha(item)}</li>)}</Lista>);
    } else if (linha.startsWith("> ")) {
      const citacao: string[] = [];
      for (; i < linhas.length && linhas[i]!.startsWith("> "); i++) citacao.push(linhas[i]!.slice(2));
      blocos.push(<blockquote key={blocos.length}>{emLinha(citacao.join(" "))}</blockquote>);
    } else {
      const paragrafo: string[] = [];
      for (; i < linhas.length && linhas[i]!.trim() && !/^(```|#{1,6} |> |(-|\*|\d+\.) )/.test(linhas[i]!); i++) paragrafo.push(linhas[i]!);
      blocos.push(<p key={blocos.length}>{emLinha(paragrafo.join(" "))}</p>);
    }
  }
  return <div className={`md ${className}`}>{blocos}</div>;
}

/** Lista cujos itens entram um por vez quando o campo é marcado com avanço na definição do tema. */
export function Itens({ itens, ctx, ordenada, className = "", inicio = 1 }: { itens: string[]; ctx: Ctx; ordenada?: boolean; className?: string; inicio?: number }) {
  const Lista = ordenada ? "ol" : "ul";
  return (
    <Lista className={`itens ${className}`}>
      {itens.map((item, i) => (
        <li key={i} className={`passo ${ctx.visivel(i) ? "" : "oculto"}`}>
          <span className="marca">{ordenada ? dd(inicio + (ctx.slide.itemOffsets?.itens ?? 0) + i) : ""}</span>
          <span>{emLinha(item)}</span>
        </li>
      ))}
    </Lista>
  );
}

/** Imagem da pasta da apresentação. Sem arquivo, mostra a área reservada com o nome do campo. */
/** Address of a project file or of a URL, ready for the browser. */
export const enderecoDaMidia = (ctx: Ctx, arquivo: string) =>
  /^(https?:)?\/\//.test(arquivo) ? arquivo : `/arquivos/${encodeURIComponent(ctx.apresentacao.id)}/${arquivo.split("/").map(encodeURIComponent).join("/")}`;

/**
 * Image or video of a slide. The value is a file name, a URL, or an object with src, alt,
 * caption and credit; the credit shows in a small line over the media.
 */
export function Imagem({ arquivo: valor, ctx, alt: altDoLayout = "", className = "" }: { arquivo: unknown; ctx: Ctx; alt?: string; className?: string }) {
  const midia = campoDeMidia(valor);
  if (!midia) return <div className={`imagem vazia ${className}`}>Imagem</div>;
  const arquivo = midia.src;
  const alt = midia.alt || altDoLayout || midia.legenda;
  const src = enderecoDaMidia(ctx, arquivo);
  const credito = midia.credito ? <small className="credito-da-midia">{midia.credito}</small> : null;
  // A video file plays muted and in a loop in any image field; `som: true` in the slide turns the sound on.
  if (/\.(mp4|webm|mov|m4v|ogv)(\?.*)?$/i.test(arquivo)) {
    const som = ctx.slide.campos["som"] === true;
    const video = <video key={src + String(ctx.ativo)} className={`imagem video ${className}`} src={src} autoPlay={ctx.ativo} muted={!som || !ctx.ativo} loop playsInline preload="metadata" aria-label={alt || undefined} />;
    return credito ? <>{video}{credito}</> : video;
  }
  const imagem = <img className={`imagem ${className}`} src={src} alt={alt} />;
  return credito ? <>{imagem}{credito}</> : imagem;
}

/** Trilha de partes da apresentação, com a parte atual marcada. */
export function Trilha({ ctx }: { ctx: Ctx }) {
  if (ctx.apresentacao.partes.length === 0) return null;
  return (
    <ol className="trilha" aria-label="Partes da apresentação">
      {ctx.apresentacao.partes.map((nome, i) => (
        <li key={i} className={i === ctx.slide.parte ? "atual" : ""} aria-current={i === ctx.slide.parte ? "step" : undefined}>{nome}</li>
      ))}
    </ol>
  );
}

/** Project logo in both versions, from marca in slidesfy.json. The theme CSS shows the one that fits the background. Without a logo, nothing is drawn. */
export function Logo({ ctx }: { ctx: Ctx }) {
  const { logo, logoEscuro, nome } = ctx.apresentacao.marca;
  if (!logo) return null;
  return (
    <>
      <img className="logo p-claro" alt={nome} src={logo} />
      <img className="logo p-escuro" alt="" src={logoEscuro || logo} />
    </>
  );
}

/** Rodapé comum, no canto oposto ao da câmera: o logo do projeto, quando há. O número do slide fica só no painel. */
export function Rodape({ ctx }: { ctx: Ctx }) {
  return (
    <footer className="rodape">
      <Logo ctx={ctx} />
    </footer>
  );
}
