/**
 * Starts a new Slidesfy project. With `--theme` (the default), it writes the `slidesfy.json`
 * project file with the first slides in the layouts of the chosen theme. With `--template`,
 * it copies a template whole (from `_templates/` of the root, or a native template) and
 * rewrites only `titulo`; `--template` with `--theme` also rewrites `tema` when the template
 * accepts that theme (same theme family, spec 0015) and refuses with the usage exit code otherwise.
 * Every project gets the same standard folders: the asset folders
 * (brand, images, videos, audio, pages), `roteiro/`, `gravacao/` and `export/`, each with a
 * `.gitkeep`. Ready for `slidesfy doctor` and `slidesfy serve`. Never overwrites a project:
 * an existing `slidesfy.json` stops the command, and files already in the folder are kept.
 */
import { existsSync, mkdirSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { ExitCode } from "../../app/exit-codes.ts";
import { AppError } from "../../app/errors.ts";
import { temas } from "../../slides/themes/definicoes.ts";
import type { TemaDef } from "../../slides/themes/tipos.ts";
import { ARQUIVO_DO_PROJETO, ENDERECO_DO_SCHEMA, gravarProjetoJson, type ProjetoJson, type SlideJson } from "../../slides/projeto.ts";
import { checkTemplateTheme, copyTemplate, createStandardFolders, PROJECT_DIRS, resolveTemplate, standardFolders, TEMPLATES_DIR, type TemplateEntry } from "../../slides/templates.ts";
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

// Standard folders and template copy live in slides/templates.ts, shared with the presentation server.
export { PROJECT_DIRS, standardFolders, createStandardFolders, copyTemplate, assetsReadme } from "../../slides/templates.ts";

export const initCommand: Command = {
  name: "init",
  description: "Start a Slidesfy project: a slidesfy.json with the first slides in the chosen theme, or a copy of a template, and the standard folders.",
  arguments: [{ name: "dir", description: "Project directory, relative to the root. Created when missing. Defaults to the root itself." }],
  options: [
    { name: "--theme", aliases: ["-t"], description: "Theme of the project. With --template, a theme the template accepts: any theme of its theme family (slidesfy templates lists them).", argument: { name: "theme", values: Object.keys(temas) }, default: "default" },
    { name: "--template", description: `Copy a template: _templates/<name> of the root first, then the native template of that name (one per theme). Run slidesfy templates to list them.`, argument: { name: "name" } },
    { name: "--title", description: "Title of the project. Defaults to the directory name.", argument: { name: "title" } },
    { name: "--root", description: "Root folder: the project directory is relative to it and its _templates/ is read. Defaults to the current directory.", argument: { name: "dir" } },
  ],
  examples: [
    "slidesfy init meu-curso",
    "slidesfy init palestra --theme editorial --title \"O código ficou barato\"",
    "slidesfy init n8n-v3 --template changelog",
    "slidesfy init aula-01 --template default --theme neon",
    "slidesfy init 2026-12-08-noticia --template noticia-captura --root content/slides",
  ],
  exitCodes: [ExitCode.USAGE, ExitCode.NOT_FOUND, ExitCode.PERMISSION],
  run: (ctx) => {
    const root = resolve(String(ctx.options.root ?? process.cwd()));
    const dir = resolve(root, ctx.args[0] ?? ".");
    const projectPath = join(dir, ARQUIVO_DO_PROJETO);
    if (existsSync(projectPath)) throw new AppError(ExitCode.USAGE, `${projectPath} already exists: this directory is already a Slidesfy project.`);
    const title = String(ctx.options.title ?? (basename(dir) || "Slides"));

    let template: TemplateEntry | null = null;
    let themeId = String(ctx.options.theme ?? "default");
    if (ctx.options.template !== undefined) {
      const name = String(ctx.options.template);
      template = resolveTemplate(root, name);
      if (!template) throw new AppError(ExitCode.NOT_FOUND, `Unknown template: ${name}. Run slidesfy templates to list the templates of ${join(root, TEMPLATES_DIR)} and the native ones.`);
      if (template.error) throw new AppError(ExitCode.USAGE, `Template ${name} is invalid: ${template.error}`);
      themeId = template.theme;
      if (ctx.options.theme !== undefined) {
        const check = checkTemplateTheme(template, String(ctx.options.theme));
        if (!check.ok) throw new AppError(ExitCode.USAGE, check.message);
        themeId = check.theme;
      }
    }
    const theme = temas[themeId];
    if (!theme && !template) throw new AppError(ExitCode.USAGE, `Unknown theme: ${themeId}. Run slidesfy themes to list them.`);
    try {
      if (template) copyTemplate(template, dir, title, themeId);
      else {
        mkdirSync(dir, { recursive: true });
        gravarProjetoJson(dir, newProject(title, theme!));
      }
      createStandardFolders(dir);
    } catch (e) {
      throw new AppError(ExitCode.PERMISSION, `Cannot write in ${dir}: ${(e as Error).message}`);
    }
    const ratio = template?.ratio ?? theme?.proporcoes[0] ?? "16:9";
    const data = {
      dir, theme: themeId, title,
      template: template ? { id: template.id, origin: template.origin, path: template.path } : null,
      folders: standardFolders().map((folder) => join(dir, folder)),
      files: [projectPath, join(dir, "assets", "README.md")],
    };
    const text = [
      `✓ Slidesfy project created in ${dir}`,
      template ? `  template ${template.id} (${template.origin === "root" ? join(TEMPLATES_DIR, template.id) : "native"})` : "",
      `  theme ${theme?.nome ?? themeId} (${themeId}), ${ratio}`,
      `  ${projectPath}`,
      `  ${join(dir, "assets")}/  brand, images, videos, audio and pages`,
      `  ${dir}/  ${Object.values(PROJECT_DIRS).join(", ")}`,
      template?.origin === "native" ? "  The native template names example media files: add yours or remove those fields (slidesfy doctor lists them)." : "",
      "",
      "Next steps:",
      `  cd ${dir}`,
      "  slidesfy doctor       # check every slide",
      "  slidesfy serve        # presenter at http://localhost:4321/painel",
      `  slidesfy themes ${themeId}   # layouts and fields of the theme`,
      "  slidesfy schema       # JSON Schema of slidesfy.json",
    ].filter((line, index) => line !== "" || index > 6).join("\n");
    return { data, text };
  },
};
