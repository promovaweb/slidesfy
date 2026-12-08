/**
 * Spec 0015: the default theme family. The seven family themes share layouts and fields,
 * themeFamily groups them, the palette resolves for the four new themes and title and text
 * keep a contrast of at least 4.5:1 against the light and the dark backgrounds.
 */
import { expect, test } from "bun:test";
import { temas, themeFamily } from "../src/slides/themes/definicoes.ts";
import { themePalette } from "../src/slides/themes/palette.ts";

const family = ["default", "dark", "chalkboard", "gradient", "blocks", "paper", "neon"];
const newThemes = ["gradient", "blocks", "paper", "neon"];

/** Relative luminance of a #RRGGBB color, as defined by WCAG 2. */
function luminance(hex: string): number {
  const match = /^#([0-9a-f]{6})$/i.exec(hex.trim());
  if (!match) throw new Error(`Not a hex color: ${hex}`);
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(match[1]!.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

/** WCAG contrast ratio between two hex colors. */
function contrast(a: string, b: string): number {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high! + 0.05) / (low! + 0.05);
}

test("the seven family themes declare the default family with the same layouts and fields", () => {
  const shape = (id: string) => temas[id]!.layouts.map((l) => ({ nome: l.nome, campos: l.campos.map((c) => [c.nome, c.tipo, c.obrigatorio ?? false]) }));
  for (const id of family) {
    expect(temas[id]?.familia).toBe("default");
    expect(shape(id)).toEqual(shape("default"));
  }
});

test("themeFamily returns the family in registry order, or the theme alone", () => {
  expect(themeFamily("neon")).toEqual(family);
  expect(themeFamily("default")).toEqual(family);
  expect(themeFamily("escuro")).toEqual(family);
  expect(themeFamily("editorial")).toEqual(["editorial"]);
  expect(themeFamily("changelog")).toEqual(["changelog"]);
  expect(themeFamily("nenhum")).toEqual(["nenhum"]);
  for (const id of ["editorial", "technical", "pitch", "minimal", "classic", "poster", "changelog"]) expect(temas[id]?.familia).toBeUndefined();
});

test("the palette resolves for the four new themes with their own fonts", () => {
  const fonts: Record<string, string> = { gradient: "Bricolage Grotesque", blocks: "Archivo Black", paper: "Young Serif", neon: "Chakra Petch" };
  for (const id of newThemes) {
    const { colors, fonts: roles } = themePalette(id);
    expect(colors.length).toBeGreaterThan(40);
    expect(roles.find((f) => f.name === "titulo")?.value).toContain(fonts[id]!);
    expect(colors.find((c) => c.name === "fundo")?.value).not.toBe(themePalette("default").colors.find((c) => c.name === "fundo")?.value);
  }
  expect(themePalette("neon").fonts.find((f) => f.name === "mono")?.value).toContain("JetBrains Mono");
});

test("title and text keep 4.5:1 against the light and the dark backgrounds of the new themes", () => {
  for (const id of newThemes) {
    const value = (name: string) => themePalette(id).colors.find((c) => c.name === name)!.value;
    for (const role of ["titulo", "texto", "texto-suave"]) expect(contrast(value(role), value("fundo"))).toBeGreaterThanOrEqual(4.5);
    for (const role of ["titulo-inverso", "texto-inverso"]) {
      expect(contrast(value(role), value("fundo-inverso"))).toBeGreaterThanOrEqual(4.5);
      expect(contrast(value(role), value("fundo-profundo"))).toBeGreaterThanOrEqual(4.5);
    }
    expect(contrast(value("titulo"), value("fundo-alternativo"))).toBeGreaterThanOrEqual(4.5);
  }
});
