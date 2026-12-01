/**
 * Annotation palette of the presenter panel: tools, colors, widths and the clear button.
 * Every tool has a number key (0 is text); E is the eraser, Esc frees the mouse and Delete clears the slide.
 */
import type { Ferramenta } from "./Desenho.tsx";
import { Icone } from "./Icone.tsx";

/** Tools in palette order, with label, icon and key. */
export const FERRAMENTAS: { id: Ferramenta; nome: string; tecla: string }[] = [
  { id: "mao", nome: "Mouse livre", tecla: "Esc" },
  { id: "caneta", nome: "Caneta", tecla: "1" },
  { id: "marcador", nome: "Marca-texto", tecla: "2" },
  { id: "seta", nome: "Seta", tecla: "3" },
  { id: "circulo", nome: "Círculo", tecla: "4" },
  { id: "retangulo", nome: "Retângulo", tecla: "5" },
  { id: "check", nome: "Check", tecla: "6" },
  { id: "xis", nome: "Xis", tecla: "7" },
  { id: "laser", nome: "Laser", tecla: "8" },
  { id: "lupa", nome: "Lupa", tecla: "9" },
  { id: "texto", nome: "Texto", tecla: "0" },
  { id: "borracha", nome: "Borracha", tecla: "E" },
];

/** Colors of the palette: red, yellow, green, blue, white and black. */
export const CORES = [
  { cor: "#FF2D55", nome: "Vermelho" },
  { cor: "#FFD60A", nome: "Amarelo" },
  { cor: "#30D158", nome: "Verde" },
  { cor: "#0A84FF", nome: "Azul" },
  { cor: "#FFFFFF", nome: "Branco" },
  { cor: "#111111", nome: "Preto" },
];

/** Stroke widths, in slide pixels. */
export const ESPESSURAS = [
  { valor: 4, nome: "Fino" },
  { valor: 8, nome: "Médio" },
  { valor: 14, nome: "Grosso" },
];

/** Tool selected by a key press, or undefined when the key is not a palette key. */
export function ferramentaDaTecla(tecla: string): Ferramenta | undefined {
  if (tecla === "t" || tecla === "T") return undefined;
  if (tecla === "Escape") return "mao";
  return FERRAMENTAS.find((f) => f.tecla.toLowerCase() === tecla.toLowerCase())?.id;
}

export function Paleta({
  ferramenta,
  cor,
  espessura,
  aoEscolher,
  aoEscolherCor,
  aoEscolherEspessura,
  aoLimpar,
  temDesenho,
}: {
  ferramenta: Ferramenta;
  cor: string;
  espessura: number;
  aoEscolher: (f: Ferramenta) => void;
  aoEscolherCor: (cor: string) => void;
  aoEscolherEspessura: (valor: number) => void;
  aoLimpar: () => void;
  temDesenho: boolean;
}) {
  return (
    <div className="paleta" role="toolbar" aria-label="Ferramentas de anotação">
      <div className="paleta-grupo" role="radiogroup" aria-label="Ferramenta">
        {FERRAMENTAS.map((f) => (
          <button
            key={f.id}
            type="button"
            role="radio"
            aria-checked={ferramenta === f.id}
            className={`paleta-ferramenta ${ferramenta === f.id ? "ativa" : ""}`}
            onClick={() => aoEscolher(f.id)}
            title={`${f.nome} (${f.tecla})`}
            aria-label={f.nome}
          >
            <Icone nome={f.id} tamanho={20} />
            <kbd>{f.tecla}</kbd>
          </button>
        ))}
      </div>
      <div className="paleta-grupo" role="radiogroup" aria-label="Cor">
        {CORES.map((c) => (
          <button
            key={c.cor}
            type="button"
            role="radio"
            aria-checked={cor === c.cor}
            className={`paleta-cor ${cor === c.cor ? "ativa" : ""}`}
            style={{ "--amostra": c.cor } as React.CSSProperties}
            onClick={() => aoEscolherCor(c.cor)}
            title={c.nome}
            aria-label={c.nome}
          />
        ))}
      </div>
      <div className="paleta-grupo" role="radiogroup" aria-label="Espessura">
        {ESPESSURAS.map((e) => (
          <button
            key={e.valor}
            type="button"
            role="radio"
            aria-checked={espessura === e.valor}
            className={`paleta-espessura ${espessura === e.valor ? "ativa" : ""}`}
            onClick={() => aoEscolherEspessura(e.valor)}
            title={e.nome}
            aria-label={e.nome}
          >
            <span style={{ height: Math.max(2, e.valor / 2) }} />
          </button>
        ))}
      </div>
      <div className="paleta-grupo">
        <button type="button" className="paleta-ferramenta paleta-limpar" onClick={aoLimpar} disabled={!temDesenho} title="Apaga as anotações deste slide (Delete)" aria-label="Limpar as anotações do slide">
          <Icone nome="limpar" tamanho={20} />
          <kbd>Del</kbd>
        </button>
      </div>
    </div>
  );
}
