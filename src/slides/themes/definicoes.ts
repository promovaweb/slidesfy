/** Registro das definições de tema. O servidor, a interface e o gerador de skills leem daqui. */
import { cartaz } from "./cartaz/definicao.ts";
import { classico } from "./classico/definicao.ts";
import { editorial } from "./editorial/definicao.ts";
import { minimo } from "./minimo/definicao.ts";
import { escuro, lousa, padrao } from "./padrao/definicao.ts";
import { pitch } from "./pitch/definicao.ts";
import { tecnico } from "./tecnico/definicao.ts";
import type { TemaDef } from "./tipos.ts";

export const temas: Record<string, TemaDef> = { padrao, escuro, lousa, editorial, tecnico, pitch, minimo, classico, cartaz };
