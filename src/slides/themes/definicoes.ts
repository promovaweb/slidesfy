/** Registry of theme definitions. The server, the web app, the doctor and the skill generator read from here. */
import { changelog } from "./changelog/definicao.ts";
import { classic } from "./classic/definicao.ts";
import { blocks, chalkboard, dark, defaultTheme, gradient, neon, paper } from "./default/definicao.ts";
import { editorial } from "./editorial/definicao.ts";
import { minimal } from "./minimal/definicao.ts";
import { pitch } from "./pitch/definicao.ts";
import { poster } from "./poster/definicao.ts";
import { technical } from "./technical/definicao.ts";
import type { TemaDef } from "./tipos.ts";

export const temas: Record<string, TemaDef> = {
  default: defaultTheme, dark, chalkboard, gradient, blocks, paper, neon,
  editorial, technical, pitch, minimal, classic, poster, changelog,
};

/**
 * Ids of the themes in the same family as `id`, in registry order. A theme without a family,
 * or an unknown id, returns only itself. Legacy ids are resolved first.
 */
export function themeFamily(id: string): string[] {
  const canonical = resolveThemeId(id);
  const family = temas[canonical]?.familia;
  if (!family) return [canonical];
  return Object.values(temas).filter((theme) => theme.familia === family).map((theme) => theme.id);
}

/** Retired ids accepted in slidesfy.json. The doctor warns about them. */
export const legacyThemeIds: Record<string, string> = {
  padrao: "default", escuro: "dark", lousa: "chalkboard", tecnico: "technical", minimo: "minimal", classico: "classic", cartaz: "poster",
};

/** Resolves a saved theme id to its canonical id. */
export const resolveThemeId = (id: string) => Object.hasOwn(legacyThemeIds, id) ? legacyThemeIds[id]! : id;
