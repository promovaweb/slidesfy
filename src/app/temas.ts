/** Liga cada definição de tema aos componentes que desenham os layouts dele. */
import { layouts as cartaz } from "../temas/cartaz/Tema.tsx";
import { layouts as classico } from "../temas/classico/Tema.tsx";
import { temas } from "../temas/definicoes.ts";
import { layouts as editorial } from "../temas/editorial/Tema.tsx";
import { layouts as minimo } from "../temas/minimo/Tema.tsx";
import { layouts as padrao } from "../temas/padrao/Tema.tsx";
import { layouts as pitch } from "../temas/pitch/Tema.tsx";
import { layouts as tecnico } from "../temas/tecnico/Tema.tsx";
import type { TemaDef } from "../temas/tipos.ts";
import type { Layout } from "./pecas.tsx";

const componentes: Record<string, Record<string, Layout>> = { padrao, escuro: padrao, lousa: padrao, editorial, tecnico, pitch, minimo, classico, cartaz };

export const registro: Record<string, { def: TemaDef; layouts: Record<string, Layout> }> = Object.fromEntries(
  Object.entries(temas).map(([id, def]) => [id, { def, layouts: componentes[id] ?? {} }]),
);
