/**
 * Aspect ratio switch of the presenter bar: two icon buttons, 16:9 and 6:5, shown only when the
 * theme of the presentation draws both. Presentational only: the caller owns the value and the change.
 */
import type { Proporcao } from "../../slides/themes/tipos.ts";
import { Icone } from "./Icone.tsx";

/** Aspect ratios a theme can draw. */
export type { Proporcao };

const OPCOES: { valor: Proporcao; icone: string; nome: string }[] = [
  { valor: "16:9", icone: "proporcao-16-9", nome: "Widescreen 16:9" },
  { valor: "6:5", icone: "proporcao-6-5", nome: "Tela 6:5" },
];

/** Segmented switch with one button per ratio; the current one is pressed. */
export function SeletorProporcao({ valor, opcoes, aoTrocar }: { valor: Proporcao; opcoes: Proporcao[]; aoTrocar: (p: Proporcao) => void }) {
  if (opcoes.length < 2) return null;
  return (
    <div className="seletor-proporcao" role="group" aria-label="Proporção dos slides">
      {OPCOES.filter((o) => opcoes.includes(o.valor)).map((o) => (
        <button key={o.valor} type="button" className="seletor-proporcao-opcao" aria-pressed={valor === o.valor} title={`${o.nome}: troca a proporção de todos os slides, nesta janela e na do público`} onClick={() => valor !== o.valor && aoTrocar(o.valor)}>
          <Icone nome={o.icone} />
          <span>{o.valor}</span>
        </button>
      ))}
    </div>
  );
}
