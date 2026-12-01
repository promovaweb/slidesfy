/** Liga cada definição de tema aos componentes que desenham os layouts dele. */
import { layouts as cartaz } from "../../slides/themes/cartaz/Tema.tsx";
import { layouts as classico } from "../../slides/themes/classico/Tema.tsx";
import { temas } from "../../slides/themes/definicoes.ts";
import { layouts as editorial } from "../../slides/themes/editorial/Tema.tsx";
import { layouts as minimo } from "../../slides/themes/minimo/Tema.tsx";
import { layouts as padrao } from "../../slides/themes/padrao/Tema.tsx";
import { layouts as pitch } from "../../slides/themes/pitch/Tema.tsx";
import { layouts as tecnico } from "../../slides/themes/tecnico/Tema.tsx";
import type { TemaDef } from "../../slides/themes/tipos.ts";
import type { Layout } from "./pecas.tsx";

const componentes: Record<string, Record<string, Layout>> = { padrao, escuro: padrao, lousa: padrao, editorial, tecnico, pitch, minimo, classico, cartaz };

export const registro: Record<string, { def: TemaDef; layouts: Record<string, Layout> }> = Object.fromEntries(
  Object.entries(temas).map(([id, def]) => [id, { def, layouts: componentes[id] ?? {} }]),
);
