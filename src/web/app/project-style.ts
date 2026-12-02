/** Converts resolved project settings into isolated slide styles and font-face rules. */
import type { CSSProperties } from "react";
import type { Apresentacao } from "../../slides/types.ts";
import type { PresentationStyle } from "../../slides/style.ts";

const genericFamilies = new Set(["serif", "sans-serif", "monospace", "cursive", "fantasy", "system-ui", "ui-serif", "ui-sans-serif", "ui-monospace", "ui-rounded", "math", "fangsong"]);

// Font families and URLs occupy quoted CSS strings, including in an inline style element.
const cssString = (value: string) => `"${value.replace(/["\\<\u0000-\u001f\u007f]/g, (char) => `\\${char.charCodeAt(0).toString(16)} `)}"`;
const faceName = (namespace: string, family: string) => cssString(`slidesfy-${namespace}-${family.toLowerCase()}`);

/** Creates font-face rules for one presentation, avoiding collisions with built-in fonts. */
export function projectFontRules(style: PresentationStyle | undefined): string {
  if (!style) return "";
  return style.faces.map(({ familia, src, peso }) =>
    `@font-face{font-family:${faceName(style.namespace, familia)};src:url(${cssString(src)});font-weight:${peso ?? "400"};font-display:block}`,
  ).join("\n");
}

/** Sets project overrides on one slide, including legacy settings used by the CSS defaults. */
export function slideStyle(presentation: Apresentacao, theme: string): CSSProperties {
  const style: CSSProperties & Record<string, string> = {};
  for (const [key, value] of Object.entries(presentation.marca.cores)) style[`--marca-${key}`] = value;
  if (presentation.acento) style["--ac-legado"] = presentation.acento;
  const project = presentation.estilo;
  if (!project) return style;
  const local = Object.hasOwn(project.themes, theme) ? project.themes[theme] : undefined;
  for (const [key, color] of Object.entries({ ...project.colors, ...local?.colors })) style[`--estilo-${key}`] = color;
  const custom = new Set(project.faces.map(({ familia }) => familia.toLowerCase()));
  for (const [role, family] of Object.entries({ ...project.families, ...local?.families })) {
    const key = family.toLowerCase();
    const fallback = role === "mono" ? "monospace" : "sans-serif";
    const face = genericFamilies.has(key) ? key : cssString(family);
    style[`--estilo-f-${role}`] = custom.has(key)
      ? `${faceName(project.namespace, family)}, ${face}, ${fallback}`
      : `${face}, ${fallback}`;
  }
  return style;
}
