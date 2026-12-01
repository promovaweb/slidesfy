/**
 * Generates the Slidesfy logo (icon plus the "Slidesfy" wordmark in Manrope 800) for light
 * and dark backgrounds: brand/logo/logo-light.svg, logo-dark.svg and their 970 × 272 PNGs.
 * The SVG embeds the font, so it renders the same without Manrope installed.
 *
 * Usage: `bun run brand:logo`. The PNGs are rendered with Playwright.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";

const font = readFileSync("brand/fonts/manrope-latin.woff2").toString("base64");
const icon = `<rect width="64" height="64" rx="13" fill="#00161E"/>
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <rect x="9" y="12" width="46" height="31" rx="4" stroke="#01E3C4" stroke-width="4"/>
      <path d="M16 21h20M16 28h13" stroke="#C6F4ED" stroke-width="3.5"/>
      <path d="M32 43v8M23 52h18" stroke="#01E3C4" stroke-width="4"/>
    </g>
    <rect x="38" y="30" width="11" height="8" rx="2" fill="#01E3C4"/>`;

/** Builds the logo SVG with the wordmark in the given color. */
function logo(fundo: "claro" | "escuro"): string {
  const cor = fundo === "claro" ? "#003E51" : "#F2F8F9";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="970" height="272" viewBox="0 0 970 272" role="img" aria-labelledby="title">
  <title id="title">Logo do Slidesfy para fundo ${fundo}</title>
  <style>@font-face{font-family:SlidesfyManrope;font-weight:800;src:url(data:font/woff2;base64,${font}) format("woff2")}</style>
  <g transform="translate(16 16) scale(3.75)">
    ${icon}
  </g>
  <text x="300" y="186" font-family="SlidesfyManrope, Manrope, sans-serif" font-weight="800" font-size="168" letter-spacing="-4" fill="${cor}">Slidesfy</text>
</svg>
`;
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 970, height: 272 } });
for (const [fundo, nome] of [["claro", "light"], ["escuro", "dark"]] as const) {
  const svg = logo(fundo);
  writeFileSync(`brand/logo/logo-${nome}.svg`, svg);
  await page.setContent(`<html><body style="margin:0;background:transparent">${svg}</body></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(200);
  await page.screenshot({ path: `brand/logo/logo-${nome}.png`, omitBackground: true, clip: { x: 0, y: 0, width: 970, height: 272 } });
  console.log(`✓ brand/logo/logo-${nome}.svg e .png`);
}
await browser.close();
