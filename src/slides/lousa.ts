/**
 * Whiteboard slides. A `layout: lousa` slide works in every theme: a blank board the
 * presenter draws on during the class. The drawing is saved in the presentation folder as
 * an SVG file: the marks are SVG shapes, so any vector editor opens the file, and the
 * strokes also go in the <metadata> element as JSON, so Slidesfy reloads them editable.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import type { Traco } from "./types.ts";

/** Layout name of a whiteboard slide. It is valid in every theme. */
export const LAYOUT_LOUSA = "lousa";

/** Folder, inside the presentation folder, that keeps the whiteboard files. */
export const PASTA_DAS_LOUSAS = "lousas";

/** Board backgrounds. Black is the default; white, green chalkboard and dark petrol are the alternatives. */
export const FUNDOS_DA_LOUSA: Record<string, string> = { preto: "#0A0D10", branco: "#FFFFFF", quadro: "#22342D", escuro: "#00161E" };

/** Background used when the slide does not set one. */
export const FUNDO_PADRAO_DA_LOUSA = "preto";

const escapar = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const num = (n: number) => String(Math.round(n * 10) / 10);

/** Font size of a text mark from the palette width: 40, 56 or 80 pixels for the three widths. */
export const tamanhoDoTexto = (espessura: number) => 24 + espessura * 4;

/** One mark as an SVG element string, drawn the same way as the annotation layer. */
export function marcaEmSvg(t: Traco): string {
  const cor = t.cor ?? "#FF2D55";
  const e = t.espessura ?? 7;
  const [x0 = 0, y0 = 0, x1 = x0, y1 = y0] = t.pontos;
  const base = `stroke="${escapar(cor)}" stroke-width="${e}" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
  switch (t.ferramenta) {
    case "marcador":
      return `<polyline points="${t.pontos.map(num).join(" ")}" stroke="${escapar(cor)}" stroke-width="${e * 4}" stroke-opacity="0.38" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    case "seta": {
      const angulo = Math.atan2(y1 - y0, x1 - x0);
      const ponta = Math.max(26, e * 4.5);
      const lado = (d: number) => `${num(x1 - ponta * Math.cos(angulo + d))},${num(y1 - ponta * Math.sin(angulo + d))}`;
      return `<g><line x1="${num(x0)}" y1="${num(y0)}" x2="${num(x1)}" y2="${num(y1)}" ${base}/><polyline points="${lado(0.45)} ${num(x1)},${num(y1)} ${lado(-0.45)}" ${base}/></g>`;
    }
    case "circulo":
      return `<ellipse cx="${num((x0 + x1) / 2)}" cy="${num((y0 + y1) / 2)}" rx="${num(Math.abs(x1 - x0) / 2)}" ry="${num(Math.abs(y1 - y0) / 2)}" ${base}/>`;
    case "retangulo":
      return `<rect x="${num(Math.min(x0, x1))}" y="${num(Math.min(y0, y1))}" width="${num(Math.abs(x1 - x0))}" height="${num(Math.abs(y1 - y0))}" rx="10" ${base}/>`;
    case "check": {
      const s = 30 + e * 4;
      return `<polyline points="${num(x0 - s)},${num(y0)} ${num(x0 - s * 0.35)},${num(y0 + s * 0.65)} ${num(x0 + s)},${num(y0 - s * 0.8)}" ${base.replace(`stroke-width="${e}"`, `stroke-width="${e * 1.6}"`)}/>`;
    }
    case "xis": {
      const s = 24 + e * 3;
      return `<path d="M${num(x0 - s)} ${num(y0 - s)}L${num(x0 + s)} ${num(y0 + s)}M${num(x0 + s)} ${num(y0 - s)}L${num(x0 - s)} ${num(y0 + s)}" ${base.replace(`stroke-width="${e}"`, `stroke-width="${e * 1.6}"`)}/>`;
    }
    case "texto":
      return `<text x="${num(x0)}" y="${num(y0)}" fill="${escapar(cor)}" font-family="Manrope, Inter, sans-serif" font-weight="700" font-size="${tamanhoDoTexto(e)}" dominant-baseline="middle">${escapar(t.texto ?? "")}</text>`;
    default:
      return `<polyline points="${t.pontos.map(num).join(" ")}" ${base}/>`;
  }
}

/** Builds the SVG file of a whiteboard: background, the marks as shapes and the strokes as JSON. */
export function svgDaLousa(tracos: Traco[], largura: number, altura: number, fundo = FUNDO_PADRAO_DA_LOUSA): string {
  const cor = FUNDOS_DA_LOUSA[fundo] ?? FUNDOS_DA_LOUSA[FUNDO_PADRAO_DA_LOUSA]!;
  const dados = JSON.stringify({ slidesfy: 1, fundo, tracos }).replace(/]]>/g, "]]]]><![CDATA[>");
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="${altura}" viewBox="0 0 ${largura} ${altura}">`,
    `  <metadata id="slidesfy-lousa"><![CDATA[${dados}]]></metadata>`,
    `  <rect id="fundo" width="${largura}" height="${altura}" fill="${cor}"/>`,
    `  <g id="tracos">`,
    ...tracos.map((t) => `    ${marcaEmSvg(t)}`),
    `  </g>`,
    `</svg>`,
    "",
  ].join("\n");
}

/** Strokes saved in a whiteboard file. A file without Slidesfy metadata has no editable strokes. */
export function tracosDaLousa(svg: string): Traco[] {
  const achado = svg.match(/<metadata id="slidesfy-lousa"><!\[CDATA\[([\s\S]*?)\]\]><\/metadata>/);
  if (!achado) return [];
  try {
    const dados = JSON.parse(achado[1]!.replace(/]]]]><!\[CDATA\[>/g, "]]>"));
    return Array.isArray(dados.tracos) ? (dados.tracos as Traco[]) : [];
  } catch {
    return [];
  }
}

/** Reads the strokes of a whiteboard file, or an empty list when it does not exist. */
export function lerLousa(arquivo: string): Traco[] {
  return existsSync(arquivo) ? tracosDaLousa(readFileSync(arquivo, "utf8")) : [];
}

/** Saves a whiteboard file, creating the folder when needed. */
export function gravarLousa(arquivo: string, tracos: Traco[], largura: number, altura: number, fundo = FUNDO_PADRAO_DA_LOUSA): void {
  mkdirSync(dirname(arquivo), { recursive: true });
  writeFileSync(arquivo, svgDaLousa(tracos, largura, altura, fundo));
}

/** Next free file name in the whiteboard folder: lousas/lousa-01.svg, lousa-02.svg… */
export function proximaLousa(pastaDaApresentacao: string): string {
  const pasta = join(pastaDaApresentacao, PASTA_DAS_LOUSAS);
  const usados = new Set(existsSync(pasta) ? readdirSync(pasta) : []);
  let n = 1;
  while (usados.has(`lousa-${String(n).padStart(2, "0")}.svg`)) n++;
  return `${PASTA_DAS_LOUSAS}/lousa-${String(n).padStart(2, "0")}.svg`;
}

/**
 * Inserts a whiteboard slide after slide `depois` (0-based; -1 puts it first) in the Markdown
 * files of a presentation, and creates its empty SVG file. Returns the index of the new slide
 * and the file name.
 */
export function inserirLousa(arquivosMarkdown: string[], pastaDaApresentacao: string, depois: number, largura: number, altura: number): { indice: number; lousa: string } {
  const lousa = proximaLousa(pastaDaApresentacao);
  const bloco = `---\nlayout: ${LAYOUT_LOUSA}\nlousa: "${lousa}"\nfala: "Lousa em branco para desenhar ao vivo."\n---\n\n`;
  // Walks the slide blocks of every file in order and finds where the next block starts.
  let contados = 0;
  let destino: { arquivo: string; posicao: number } | null = null;
  for (const arquivo of arquivosMarkdown) {
    const texto = readFileSync(arquivo, "utf8").replace(/\r\n/g, "\n");
    const marcas = [...texto.matchAll(/^---[ \t]*$/gm)].map((m) => m.index!);
    for (let k = 0; k + 1 < marcas.length; k += 2) {
      const yaml = texto.slice(marcas[k]! + 3, marcas[k + 1]);
      const cabecalho = /^\s*apresentacao\s*:/m.test(yaml);
      const fimDoBloco = marcas[k + 2] ?? texto.length;
      if (cabecalho) {
        if (depois < 0 && !destino) destino = { arquivo, posicao: fimDoBloco };
        continue;
      }
      if (depois < 0 && !destino) destino = { arquivo, posicao: marcas[k]! };
      if (contados === depois) destino = { arquivo, posicao: fimDoBloco };
      contados++;
    }
    if (!destino && arquivo === arquivosMarkdown.at(-1)) destino = { arquivo, posicao: texto.length };
  }
  if (!destino) throw new Error("A apresentação não tem arquivo Markdown.");
  const original = readFileSync(destino.arquivo, "utf8").replace(/\r\n/g, "\n");
  const antes = original.slice(0, destino.posicao);
  const separador = antes.length === 0 || antes.endsWith("\n\n") ? "" : antes.endsWith("\n") ? "\n" : "\n\n";
  writeFileSync(destino.arquivo, antes + separador + bloco + original.slice(destino.posicao));
  gravarLousa(join(pastaDaApresentacao, lousa), [], largura, altura);
  return { indice: Math.min(depois + 1, contados), lousa };
}
