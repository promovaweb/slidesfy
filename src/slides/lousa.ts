/**
 * Whiteboard slides. A `layout: lousa` slide works in every theme: a blank board the presenter
 * draws on during the class. Its drawing is the `anotacoes` of the slide in slidesfy.json,
 * saved by the server after each stroke.
 */

/** Layout name of a whiteboard slide. It is valid in every theme. */
export const LAYOUT_LOUSA = "lousa";

/** Board backgrounds. Black is the default; white, green chalkboard and dark petrol are the alternatives. */
export const FUNDOS_DA_LOUSA: Record<string, string> = { preto: "#0A0D10", branco: "#FFFFFF", quadro: "#22342D", escuro: "#00161E" };

/** Background used when the slide does not set one. */
export const FUNDO_PADRAO_DA_LOUSA = "preto";

/** Font size of a text mark from the palette width: 40, 56 or 80 pixels for the three widths. */
export const tamanhoDoTexto = (espessura: number) => 24 + espessura * 4;

/** Speaker note of a whiteboard inserted from the panel. */
export const FALA_DA_LOUSA = "Lousa em branco para desenhar ao vivo.";
