/**
 * Media values of a slide. An image, video or audio field takes a file name (relative to
 * the project, looked up in assets/), an http(s) address, or an object with the address
 * and its meta information: alternative text, caption and credit.
 *
 *   "imagem": "diagrama.png"
 *   "imagem": "https://exemplo.com/foto.jpg"
 *   "imagem": { "src": "abertura.mp4", "alt": "Tela do painel", "legenda": "A primeira versão", "credito": "Promovaweb" }
 */

/** A media value with its meta information. */
export interface Midia {
  src: string;
  alt: string;
  legenda: string;
  credito: string;
}

/** Audio files, accepted in the general `audio` field of any slide. */
export const AUDIO_EXTENSION = /\.(mp3|wav|ogg|oga|m4a|aac|flac)(\?.*)?$/i;

/** Normalizes a media field: a string or an object with `src`. Returns null when there is no address. */
export function campoDeMidia(valor: unknown): Midia | null {
  if (typeof valor === "string") return valor.trim() ? { src: valor.trim(), alt: "", legenda: "", credito: "" } : null;
  if (valor && typeof valor === "object" && !Array.isArray(valor)) {
    const m = valor as Record<string, unknown>;
    const src = typeof m.src === "string" ? m.src.trim() : "";
    if (!src) return null;
    const texto = (v: unknown) => (typeof v === "string" ? v.trim() : "");
    return { src, alt: texto(m.alt), legenda: texto(m.legenda), credito: texto(m.credito) };
  }
  return null;
}
