/** Public palette inventory, read from the same CSS defaults that render the slides. */
import shared from "./base.css" with { type: "text" };
import changelog from "./changelog/tema.css" with { type: "text" };
import defaults from "./default/tema.css" with { type: "text" };
import editorial from "./editorial/tema.css" with { type: "text" };
import minimal from "./minimal/tema.css" with { type: "text" };
import technical from "./technical/tema.css" with { type: "text" };
import { resolveThemeId } from "./definicoes.ts";

const themeBlocks: Record<string, [string, string]> = {
  default: [defaults, '[data-theme-slide="default"]'],
  dark: [defaults, '[data-theme-slide="dark"]'],
  chalkboard: [defaults, '[data-theme-slide="chalkboard"]'],
  gradient: [defaults, '[data-theme-slide="gradient"]'],
  blocks: [defaults, '[data-theme-slide="blocks"]'],
  paper: [defaults, '[data-theme-slide="paper"]'],
  neon: [defaults, '[data-theme-slide="neon"]'],
  editorial: [editorial, '[data-theme-slide="editorial"]'],
  minimal: [minimal, '[data-theme-slide="minimal"]'],
  technical: [technical, '[data-theme-slide="technical"]'],
  changelog: [changelog, '[data-theme-slide="changelog"]'],
};

/** Each theme has the same color keys; this list also carries their documentation. */
export const colorRoles = Array.from(shared.matchAll(/--cor-([a-z-]+):[^;]+;\s*\/\* ([^*]+?) \*\//g),
  ([, name, usage]) => ({ name: name!, usage: usage! }));

/** The three configurable font roles share their names with the project file. */
export const fontRoles = ["titulo", "texto", "mono"] as const;

const reference = /var\(--cor-([a-z-]+)\)/g;

function tokenDefaults(css: string, selector: string): Record<string, string> {
  const start = css.indexOf(selector);
  if (start < 0) throw new Error(`Missing token block for ${selector}`);
  const open = css.indexOf("{", start);
  const tokens = css.slice(open, css.indexOf("}", open));
  return Object.fromEntries(Array.from(
    tokens.matchAll(/--(cor|f)-([a-z-]+):var\(--estilo-[a-z-]+, (.+?)\);/g),
    ([, kind, key, fallback]) => [kind === "f" ? `fonte-${key}` : key, withoutOverrides(fallback!)],
  ));
}

// Strip project-side fallback wrappers from inner to outer, leaving role references
// for the resolver to evaluate against the theme's palette.
function withoutOverrides(value: string): string {
  const expression = /var\(--(?:marca-[a-z-]+|ac-legado|estilo-[a-z-]+), ((?:var\(--cor-[a-z-]+\)|[^()])+?)\)/g;
  for (let next = value.replaceAll(expression, "$1"); next !== value; next = value.replaceAll(expression, "$1")) {
    value = next;
  }
  return value;
}

const globalDefaults = tokenDefaults(shared, "[data-theme-slide]");

/** Returns the effective CSS defaults without any project or brand configuration. */
export function themePalette(theme: string) {
  theme = resolveThemeId(theme);
  const block = Object.hasOwn(themeBlocks, theme) ? themeBlocks[theme] : undefined;
  const values = { ...globalDefaults, ...(block ? tokenDefaults(...block) : {}) };
  const resolve = (key: string, seen: string[] = []): string => {
    if (seen.includes(key) || !Object.hasOwn(values, key)) throw new Error(`Invalid palette reference: ${key}`);
    return values[key]!.replaceAll(reference, (_, next: string) => resolve(next, [...seen, key]));
  };
  return {
    colors: colorRoles.map((role) => ({ ...role, value: resolve(role.name) })),
    fonts: fontRoles.map((role) => ({ name: role, value: resolve(`fonte-${role}`) })),
  };
}
