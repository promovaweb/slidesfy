/**
 * Starts a new Slidesfy project: a `slidesfy.toml`, the asset folders (brand, images,
 * videos) and a first presentation written with the layouts of the chosen theme, ready
 * for `slidesfy doctor` and `slidesfy serve`. Never overwrites a file: an existing
 * `slidesfy.toml` stops the command.
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { ExitCode } from "../../app/exit-codes.ts";
import { AppError } from "../../app/errors.ts";
import { temas } from "../../slides/themes/definicoes.ts";
import type { TemaDef } from "../../slides/themes/tipos.ts";
import { ASSET_DIRS } from "../../slides/media.ts";
import { bloco } from "../../slides/yaml.ts";
import type { Command } from "../registry.ts";

/** Builds the `slidesfy.toml` of a new project. */
export function projectConfig(title: string, theme: string): string {
  return [
    "# Slidesfy project. Reference: slidesfy --skill slides",
    `titulo = ${JSON.stringify(title)}`,
    'descricao = ""',
    `tema = ${JSON.stringify(theme)}          # theme of the slides that do not set another one`,
    "duracao_minutos = 40      # enables the pace ruler of the presenter panel",
    'camera = "direita"        # corner kept free for the camera: direita, esquerda or false',
    "",
    "# Brand of the project. Files live in assets/brand; colors are hexadecimal.",
    "# Without a logo, the slides show only the slide number.",
    "[marca]",
    'nome = ""',
    '# logo = "assets/brand/logo.png"              # logo for light backgrounds',
    '# logo_escuro = "assets/brand/logo-dark.png"  # logo for dark backgrounds',
    "",
    "[marca.cores]",
    '# primaria = "#003E51"         # titles and dark blocks',
    '# profunda = "#00161E"         # darkest background',
    '# destaque = "#01E3C4"         # highlight, shapes and links',
    '# destaque_escuro = "#15626A"  # highlight on light backgrounds',
    '# fundo = "#F2F8F9"            # light background',
    "",
  ].join("\n");
}

/** Explains the asset folders to whoever opens the project. */
export function assetsReadme(): string {
  return [
    "# Assets",
    "",
    "Files used by the slides of this project.",
    "",
    "| Folder | What goes there |",
    "| --- | --- |",
    "| `brand/` | Logos named in `[marca]` of `slidesfy.toml`. |",
    "| `images/` | Images used in more than one presentation. |",
    "| `videos/` | Videos (`.mp4`, `.webm`, `.mov`) used by the slides. |",
    "",
    "A slide names the file in an image field, as `imagem: diagrama.png` or `imagem: abertura.mp4`.",
    "Slidesfy looks for it in the presentation folder, in the project root, in `assets/images` and in `assets/videos`, in this order.",
    "",
  ].join("\n");
}

/** Builds the first presentation: the theme's opening layout, a few content layouts and its closing layout. */
export function firstPresentation(title: string, theme: TemaDef): string {
  const layouts = theme.layouts;
  const middle = layouts.slice(1, -1).filter((l) => !l.campos.some((c) => c.tipo === "imagem")).slice(0, 3);
  const chosen = [layouts[0]!, ...middle, layouts[layouts.length - 1]!];
  const header = bloco({ apresentacao: title, etiqueta: "Aula 01", tema: theme.id });
  const slides = chosen.map((layout, index) => {
    const fields: Record<string, unknown> = { layout: layout.nome };
    if (index === 1) fields.parte = "Primeira parte";
    Object.assign(fields, layout.exemplo);
    if (index === 0 && "titulo" in fields) fields.titulo = title;
    fields.fala = `Replace this note with what you say on this slide (layout ${layout.nome}).`;
    return bloco(fields, layout.exemploDeCorpo);
  });
  return [header, ...slides].join("\n");
}

export const initCommand: Command = {
  name: "init",
  description: "Start a Slidesfy project: a slidesfy.toml and a first presentation in the chosen theme.",
  arguments: [{ name: "dir", description: "Project directory. Created when missing. Defaults to the current directory." }],
  options: [
    { name: "--theme", aliases: ["-t"], description: "Theme of the project.", argument: { name: "theme", values: Object.keys(temas) }, default: "default" },
    { name: "--title", description: "Title of the collection and of the first presentation. Defaults to the directory name.", argument: { name: "title" } },
  ],
  examples: ["slidesfy init meu-curso", "slidesfy init palestra --theme editorial --title \"O código ficou barato\""],
  exitCodes: [ExitCode.USAGE, ExitCode.PERMISSION],
  run: (ctx) => {
    const dir = resolve(ctx.args[0] ?? process.cwd());
    const themeId = String(ctx.options.theme ?? "default");
    const theme = temas[themeId];
    if (!theme) throw new AppError(ExitCode.USAGE, `Unknown theme: ${themeId}. Run slidesfy themes to list them.`);
    const configPath = join(dir, "slidesfy.toml");
    if (existsSync(configPath)) throw new AppError(ExitCode.USAGE, `${configPath} already exists: this directory is already a Slidesfy project.`);
    const title = String(ctx.options.title ?? (basename(dir) || "Slides"));
    const lessonDir = join(dir, "aula-01");
    const slidesPath = join(lessonDir, "slides.md");
    if (existsSync(slidesPath)) throw new AppError(ExitCode.USAGE, `${slidesPath} already exists.`);
    try {
      mkdirSync(lessonDir, { recursive: true });
      for (const folder of Object.values(ASSET_DIRS)) mkdirSync(join(dir, folder), { recursive: true });
      const readme = join(dir, "assets", "README.md");
      if (!existsSync(readme)) writeFileSync(readme, assetsReadme());
      writeFileSync(configPath, projectConfig(title, theme.id));
      writeFileSync(slidesPath, firstPresentation(title, theme));
    } catch (e) {
      throw new AppError(ExitCode.PERMISSION, `Cannot write in ${dir}: ${(e as Error).message}`);
    }
    const data = { dir, theme: theme.id, title, files: [configPath, slidesPath, join(dir, "assets", "README.md")] };
    const text = [
      `✓ Slidesfy project created in ${dir}`,
      `  theme ${theme.nome} (${theme.id}), ${theme.proporcao}`,
      `  ${configPath}`,
      `  ${slidesPath}`,
      `  ${join(dir, "assets")}/  brand, images and videos`,
      "",
      "Next steps:",
      `  cd ${dir}`,
      "  slidesfy doctor       # check every slide",
      "  slidesfy serve        # open http://localhost:4321/",
      `  slidesfy themes ${theme.id}   # layouts and fields of the theme`,
    ].join("\n");
    return { data, text };
  },
};
