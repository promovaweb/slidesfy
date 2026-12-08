/** Links each theme definition to the React components that draw its layouts. */
import { layouts as classic } from "../../slides/themes/classic/Tema.tsx";
import { layouts as defaultLayouts } from "../../slides/themes/default/Tema.tsx";
import { temas } from "../../slides/themes/definicoes.ts";
import { layouts as editorial } from "../../slides/themes/editorial/Tema.tsx";
import { layouts as minimal } from "../../slides/themes/minimal/Tema.tsx";
import { layouts as changelog } from "../../slides/themes/changelog/Tema.tsx";
import { layouts as pitch } from "../../slides/themes/pitch/Tema.tsx";
import { layouts as poster } from "../../slides/themes/poster/Tema.tsx";
import { layouts as technical } from "../../slides/themes/technical/Tema.tsx";
import type { TemaDef } from "../../slides/themes/tipos.ts";
import type { Layout } from "./pecas.tsx";

const componentes: Record<string, Record<string, Layout>> = {
  default: defaultLayouts, dark: defaultLayouts, chalkboard: defaultLayouts,
  gradient: defaultLayouts, blocks: defaultLayouts, paper: defaultLayouts, neon: defaultLayouts, editorial, technical, pitch, minimal, classic, poster, changelog,
};

export const registro: Record<string, { def: TemaDef; layouts: Record<string, Layout> }> = Object.fromEntries(
  Object.entries(temas).map(([id, def]) => [id, { def, layouts: componentes[id] ?? {} }]),
);
