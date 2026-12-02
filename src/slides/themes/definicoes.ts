/** Registry of theme definitions. The server, the web app, the doctor and the skill generator read from here. */
import { changelog, changelog4x3 } from "./changelog/definicao.ts";
import { classic } from "./classic/definicao.ts";
import { chalkboard, dark, defaultTheme } from "./default/definicao.ts";
import { editorial } from "./editorial/definicao.ts";
import { minimal } from "./minimal/definicao.ts";
import { pitch } from "./pitch/definicao.ts";
import { poster } from "./poster/definicao.ts";
import { technical } from "./technical/definicao.ts";
import type { TemaDef } from "./tipos.ts";

export const temas: Record<string, TemaDef> = { default: defaultTheme, dark, chalkboard, editorial, technical, pitch, minimal, classic, poster, changelog, "changelog-4x3": changelog4x3 };

/** Theme ids of version 0.1.0, still accepted in slidesfy.json. The doctor warns about them. */
export const legacyThemeIds: Record<string, string> = {
  padrao: "default", escuro: "dark", lousa: "chalkboard", tecnico: "technical", minimo: "minimal", classico: "classic", cartaz: "poster",
};
