/**
 * Lists the templates visible from the root (the current directory, or `--root`), or shows one
 * of them. Root templates live in `_templates/<name>/`; native templates come with the binary,
 * one per theme. A native template hidden by a root template of the same name is marked. Each
 * template shows the themes it accepts (its theme family, or only its theme), as `themes` in `--json`.
 */
import { resolve } from "node:path";
import { ExitCode } from "../../app/exit-codes.ts";
import { AppError } from "../../app/errors.ts";
import { describeTemplate, listTemplates, TEMPLATES_DIR, templateThemesLabel, type TemplateEntry } from "../../slides/templates.ts";
import type { Command } from "../registry.ts";

/** Root folder of a run: `--root` when given, otherwise the current directory. */
export const templatesRoot = (value: unknown) => resolve(value === undefined ? process.cwd() : String(value));

/** One line of the template listing. */
export function templateLine(t: TemplateEntry): string {
  const origin = t.origin === "root" ? `${TEMPLATES_DIR}/` : "native";
  const note = t.error ? `  invalid: ${t.error}` : t.shadowed ? `  shadowed by ${TEMPLATES_DIR}/${t.id}` : "";
  return `${t.id.padEnd(16)} ${origin.padEnd(12)} ${t.theme.padEnd(11)} ${templateThemesLabel(t).padEnd(19)} ${t.ratio.padEnd(5)} ${String(t.slides).padStart(3)} slides  ${t.title}${note}`;
}

export const templatesCommand: Command = {
  name: "templates",
  description: "List the templates of the root (_templates/) and the native ones, or show one template.",
  arguments: [{ name: "name", description: "Template name. Without it, lists every template." }],
  options: [
    { name: "--root", description: "Root folder whose _templates/ is read. Defaults to the current directory.", argument: { name: "dir" } },
  ],
  examples: ["slidesfy templates", "slidesfy templates changelog", "slidesfy templates --json"],
  exitCodes: [ExitCode.NOT_FOUND],
  run: (ctx) => {
    const root = templatesRoot(ctx.options.root);
    const name = ctx.args[0];
    if (!name) {
      const templates = listTemplates(root);
      const shadowed = templates.filter((t) => t.shadowed).map((t) => t.id);
      const text = [
        ...templates.map(templateLine),
        ...(shadowed.length ? ["", `! ${shadowed.join(", ")}: the root template wins over the native one with the same name.`] : []),
      ].join("\n");
      return { data: { root, templates }, text };
    }
    const data = describeTemplate(root, name);
    if (!data) throw new AppError(ExitCode.NOT_FOUND, `Unknown template: ${name}. Run slidesfy templates to list them.`);
    const text = [
      `${data.title} (${data.id})`,
      `origin ${data.origin === "root" ? data.path : "native, in this binary"}`,
      `theme ${data.theme}, ${data.ratio}, ${data.slides} slides`,
      `themes ${data.themes.join(", ")}`,
      ...(data.shadows ? [`! Hides the native template ${data.id}.`] : []),
      ...(data.error ? [`✗ ${data.error}`] : []),
      ...(data.description ? ["", data.description] : []),
      "",
      "Slides",
      ...data.layouts.map((layout, index) => `  ${String(index + 1).padStart(2, "0")} ${layout}`),
      "",
      "Files",
      ...data.files.map((file) => `  ${file}`),
      "",
      `Start a project: slidesfy init <project> --template ${data.id}`,
      ...(data.themes.length > 1 ? [`In another theme of its family: slidesfy init <project> --template ${data.id} --theme <${data.themes.filter((id) => id !== data.theme).slice(0, 3).join("|")}>`] : []),
    ].join("\n");
    return { data, text };
  },
};
