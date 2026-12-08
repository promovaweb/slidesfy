/**
 * Lists the themes, or shows one theme with its layouts and the fields of each layout. The
 * listing marks the themes of a theme family (spec 0015): `family` is the family id, such as
 * `default`, or an empty string for a theme with layouts of its own.
 */
import { ExitCode } from "../../app/exit-codes.ts";
import { AppError } from "../../app/errors.ts";
import { temas } from "../../slides/themes/definicoes.ts";
import type { TemaDef } from "../../slides/themes/tipos.ts";
import type { Command } from "../registry.ts";

/** Keeps the original size fields for the default and lists the sizes of every supported ratio. */
function themeSizes(theme: TemaDef) {
  const ratio = theme.proporcoes[0];
  const { largura: width, altura: height } = theme.tamanhos[ratio];
  const ratios = theme.proporcoes.map((value) => ({
    ratio: value, width: theme.tamanhos[value].largura, height: theme.tamanhos[value].altura,
  }));
  return { ratio, width, height, ratios };
}

/** Summary of every theme, used by the CLI, the MCP tool and the TUI. */
export function listThemes() {
  return Object.values(temas).map((t) => ({ id: t.id, name: t.nome, family: t.familia ?? "", ...themeSizes(t), description: t.descricao, layouts: t.layouts.map((l) => l.nome) }));
}

/** Full definition of one theme, or `undefined` when the id is unknown. */
export function describeTheme(id: string) {
  const t = temas[id];
  if (!t) return undefined;
  return {
    id: t.id, name: t.nome, ...themeSizes(t), description: t.descricao, appearance: t.aparencia,
    whenToUse: t.quandoUsar, cautions: t.cuidados, outline: t.roteiro,
    layouts: t.layouts.map((l) => ({ name: l.nome, description: l.descricao, whenToUse: l.quandoUsar, label: l.rotulo ?? null, body: Boolean(l.corpo), fields: l.campos.map((c) => ({ name: c.nome, type: c.tipo, required: Boolean(c.obrigatorio), steps: Boolean(c.passos), keys: c.chaves ?? null, description: c.descricao })) })),
  };
}

export const themesCommand: Command = {
  name: "themes",
  description: "List the slide themes, or show the layouts and fields of one theme.",
  arguments: [{ name: "theme", description: "Theme id. Without it, lists every theme.", values: Object.keys(temas) }],
  examples: ["slidesfy themes", "slidesfy themes technical", "slidesfy themes --json"],
  exitCodes: [ExitCode.NOT_FOUND],
  run: (ctx) => {
    const id = ctx.args[0];
    if (!id) {
      const data = listThemes();
      return { data, text: data.map((t) => `${t.id.padEnd(10)} ${(t.family ? `${t.family} family` : "").padEnd(14)} ${t.ratios.map(({ ratio }) => ratio).join(", ")}  ${String(t.layouts.length).padStart(2)} layouts  ${t.description}`).join("\n") };
    }
    const data = describeTheme(id);
    if (!data) throw new AppError(ExitCode.NOT_FOUND, `Unknown theme: ${id}`);
    const text = [
      `${data.name} (${data.id}), default ${data.ratio}`,
      data.ratios.map(({ ratio, width, height }) => `${ratio} (${width} x ${height})`).join(", "),
      data.description,
      "",
      ...data.layouts.map((l) => `${l.name}\n  ${l.whenToUse}\n${l.fields.map((f) => `  - ${f.name}${f.required ? " *" : ""} (${f.type}): ${f.description}`).join("\n")}`),
    ].join("\n");
    return { data, text };
  },
};
