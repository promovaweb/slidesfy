/**
 * Generates the Slidesfy brand in the Promovaweb project style (brand/logos-projetos.md in the Hub):
 * a 64 × 64 symbol on the petrol plate, turquoise strokes and one element in the project colour.
 * The symbol is a projection screen on a tripod, a title line and a highlighter mark across the slide:
 * the slide presented and annotated live. Project colour: highlighter yellow #FACC15.
 *
 * Writes brand/logo/icon.svg (plate), icon-dark.svg and icon-light.svg (no plate), logo-dark.svg and
 * logo-light.svg (symbol plus the "Slidesfy" wordmark in Manrope 700, font embedded, in the proportions of the Herdrfy logo), and their PNGs.
 *
 * Usage: `bun run brand:logo`. The PNGs are rendered with Playwright.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";

/** Colours of each variant: strokes, highlighter mark and wordmark. */
const variantes = {
  escuro: { traco: "#2AD5BE", marca: "#FACC15", texto: "#F2F8F9" },
  claro: { traco: "#116F70", marca: "#B88A00", texto: "#00161E" },
} as const;

/** The symbol drawing in a 64 × 64 box, without the plate. */
function desenho(v: (typeof variantes)[keyof typeof variantes]): string {
  return `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <rect x="7" y="8" width="50" height="34" rx="4" stroke="${v.traco}" stroke-width="3.4"/>
    <path d="M14 17.5h22" stroke="${v.traco}" stroke-width="3.1"/>
    <path d="M32 42v8m-9 7 9-7 9 7" stroke="${v.traco}" stroke-width="3.4"/>
  </g>
  <rect x="13" y="24.5" width="31" height="9.5" rx="2.5" fill="${v.marca}"/>`;
}

const titulo = "<title>Slidesfy</title>\n  <desc>Tela de projeção num tripé, com a linha de título e uma faixa de marca-texto amarela sobre o slide.</desc>";
const icone = (conteudo: string) => `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 64 64" role="img" aria-label="Slidesfy">
  ${titulo}
  ${conteudo}
</svg>
`;

const font = readFileSync("brand/fonts/manrope-latin.woff2").toString("base64");

/** Builds the horizontal logo for a light or dark background. */
function logo(fundo: "claro" | "escuro"): string {
  const v = variantes[fundo];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="860" height="320" viewBox="0 0 860 320" role="img" aria-labelledby="title">
  <title id="title">Logo do Slidesfy para fundo ${fundo}</title>
  <style>@font-face{font-family:SlidesfyManrope;font-weight:200 800;src:url(data:font/woff2;base64,${font}) format("woff2")}</style>
  <g transform="translate(16 16) scale(4.5)">
    ${desenho(v)}
  </g>
  <text x="306" y="213" font-family="SlidesfyManrope, Manrope, sans-serif" font-weight="700" font-size="146" letter-spacing="-3" fill="${v.texto}">Slidesfy</text>
</svg>
`;
}

const arquivos: Record<string, string> = {
  "icon.svg": icone(`<rect width="64" height="64" rx="12" fill="#00161E"/>\n  ${desenho(variantes.escuro)}`),
  "icon-dark.svg": icone(desenho(variantes.escuro)),
  "icon-light.svg": icone(desenho(variantes.claro)),
  "logo-dark.svg": logo("escuro"),
  "logo-light.svg": logo("claro"),
};
for (const [nome, svg] of Object.entries(arquivos)) writeFileSync(`brand/logo/${nome}`, svg);

const browser = await chromium.launch();
const page = await browser.newPage();
const render = async (svg: string, largura: number, altura: number, saida: string) => {
  await page.setViewportSize({ width: largura, height: altura });
  await page.setContent(`<html><body style="margin:0;background:transparent">${svg.replace(/width="\d+" height="\d+"/, `width="${largura}" height="${altura}"`)}</body></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
  await page.screenshot({ path: saida, omitBackground: true, clip: { x: 0, y: 0, width: largura, height: altura } });
};
for (const fundo of ["light", "dark"] as const) await render(arquivos[`logo-${fundo}.svg`]!, 860, 320, `brand/logo/logo-${fundo}.png`);
await render(arquivos["icon.svg"]!, 512, 512, "brand/logo/icon.png");
await render(arquivos["icon-dark.svg"]!, 512, 512, "brand/logo/icon-dark.png");
await render(arquivos["icon-light.svg"]!, 512, 512, "brand/logo/icon-light.png");
for (const tamanho of [16, 32, 48, 180, 192, 512]) await render(arquivos["icon.svg"]!, tamanho, tamanho, `brand/logo/icon-${tamanho}w.png`);
await browser.close();
console.log("✓ brand/logo: icon, icon-dark, icon-light, logo-dark e logo-light em SVG e PNG");
