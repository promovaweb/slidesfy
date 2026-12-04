/**
 * Starts a new Slidesfy project: the `slidesfy.json` project file, with the settings and
 * first slides written with the layouts of the chosen theme, and the asset folders (brand,
 * images, videos). Ready for `slidesfy doctor` and `slidesfy serve`. Never overwrites a
 * project: an existing `slidesfy.json` stops the command.
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { ExitCode } from "../../app/exit-codes.ts";
import { AppError } from "../../app/errors.ts";
import { temas } from "../../slides/themes/definicoes.ts";
import type { TemaDef } from "../../slides/themes/tipos.ts";
import { ASSET_DIRS } from "../../slides/media.ts";
import { ARQUIVO_DO_PROJETO, ENDERECO_DO_SCHEMA, gravarProjetoJson, type ProjetoJson, type SlideJson } from "../../slides/projeto.ts";
import type { Command } from "../registry.ts";

/** First slides of a project: the theme's opening layout, three content layouts and its closing layout. */
export function firstSlides(title: string, theme: TemaDef): SlideJson[] {
  const layouts = theme.layouts;
  const middle = layouts.slice(1, -1).filter((l) => !l.campos.some((c) => c.tipo === "imagem")).slice(0, 3);
  const chosen = [layouts[0]!, ...middle, layouts[layouts.length - 1]!];
  return chosen.map((layout, index) => {
    const slide: SlideJson = { layout: layout.nome };
    if (index === 1) slide.parte = "Primeira parte";
    Object.assign(slide, layout.exemplo);
    // A new project has no media yet: example images point to files that do not exist there.
    for (const campo of layout.campos) if (campo.tipo === "imagem") delete slide[campo.nome];
    if (index === 0 && "titulo" in slide) slide.titulo = title;
    if (layout.corpo && layout.exemploDeCorpo) slide.corpo = layout.exemploDeCorpo;
    slide.fala = `Replace this note with what you say on this slide (layout ${layout.nome}).`;
    return slide;
  });
}

/** Builds the project file of a new project. */
export function newProject(title: string, theme: TemaDef): ProjetoJson {
  return {
    $schema: ENDERECO_DO_SCHEMA,
    versao: 1,
    titulo: title,
    descricao: "",
    tema: theme.id,
    duracao_minutos: 40,
    camera: "direita",
    marca: { nome: "", cores: {} },
    slides: firstSlides(title, theme),
  };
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
    "| `brand/` | Logos named in `marca` of `slidesfy.json`. |",
    "| `images/` | Images used by the slides. |",
    "| `videos/` | Videos (`.mp4`, `.webm`, `.mov`) used by the slides. |",
    "",
    "A slide names the file in an image field, as `\"imagem\": \"diagrama.png\"` or `\"imagem\": \"abertura.mp4\"`.",
    "Slidesfy looks for it in the project root, in `assets/images` and in `assets/videos`, in this order.",
    "",
  ].join("\n");
}

export const initCommand: Command = {
  name: "init",
  description: "Start a Slidesfy project: a slidesfy.json with the first slides in the chosen theme, and the asset folders.",
  arguments: [{ name: "dir", description: "Project directory. Created when missing. Defaults to the current directory." }],
  options: [
    { name: "--theme", aliases: ["-t"], description: "Theme of the project.", argument: { name: "theme", values: Object.keys(temas) }, default: "default" },
    { name: "--title", description: "Title of the project. Defaults to the directory name.", argument: { name: "title" } },
  ],
  examples: ["slidesfy init meu-curso", "slidesfy init palestra --theme editorial --title \"O código ficou barato\""],
  exitCodes: [ExitCode.USAGE, ExitCode.PERMISSION],
  run: (ctx) => {
    const dir = resolve(ctx.args[0] ?? process.cwd());
    const themeId = String(ctx.options.theme ?? "default");
    const theme = temas[themeId];
    if (!theme) throw new AppError(ExitCode.USAGE, `Unknown theme: ${themeId}. Run slidesfy themes to list them.`);
    const projectPath = join(dir, ARQUIVO_DO_PROJETO);
    for (const existing of [projectPath]) {
      if (existsSync(existing)) throw new AppError(ExitCode.USAGE, `${existing} already exists: this directory is already a Slidesfy project.`);
    }
    const title = String(ctx.options.title ?? (basename(dir) || "Slides"));
    try {
      mkdirSync(dir, { recursive: true });
      for (const folder of Object.values(ASSET_DIRS)) mkdirSync(join(dir, folder), { recursive: true });
      const readme = join(dir, "assets", "README.md");
      if (!existsSync(readme)) writeFileSync(readme, assetsReadme());
      gravarProjetoJson(dir, newProject(title, theme));
    } catch (e) {
      throw new AppError(ExitCode.PERMISSION, `Cannot write in ${dir}: ${(e as Error).message}`);
    }
    const data = { dir, theme: theme.id, title, files: [projectPath, join(dir, "assets", "README.md")] };
    const text = [
      `✓ Slidesfy project created in ${dir}`,
      `  theme ${theme.nome} (${theme.id}), ${theme.proporcoes[0]}`,
      `  ${projectPath}`,
      `  ${join(dir, "assets")}/  brand, images and videos`,
      "",
      "Next steps:",
      `  cd ${dir}`,
      "  slidesfy doctor       # check every slide",
      "  slidesfy serve        # presenter at http://localhost:4321/painel",
      `  slidesfy themes ${theme.id}   # layouts and fields of the theme`,
      "  slidesfy schema       # JSON Schema of slidesfy.json",
    ].join("\n");
    return { data, text };
  },
};
