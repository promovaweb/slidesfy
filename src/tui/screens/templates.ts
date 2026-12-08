/**
 * Templates tab: the templates visible from the root where the TUI was opened. A table lists
 * the root templates (`_templates/`) and the native ones with origin, theme, ratio and slide
 * count, marking a native template shadowed by a root template of the same name; the detail
 * panel shows the selected template with its slides, its files and the command that starts a
 * project from it, and the themes the template accepts (spec 0015). Colors come from the terminal theme; keys follow the shell (Tab, arrows).
 */
import { BoxRenderable, TextRenderable } from "@opentui/core";
import { describeTemplate, listTemplates, TEMPLATES_DIR, type TemplateEntry } from "../../slides/templates.ts";
import { panel, table } from "../components.ts";
import type { Screen } from "../screen.ts";

/** Origin label of a template in the table. */
function originOf(t: TemplateEntry): string {
  if (t.origin === "root") return `${TEMPLATES_DIR}/`;
  return t.shadowed ? "native (shadowed)" : "native";
}

/** Text of the detail panel for one template. */
export function templateDetail(root: string, t: TemplateEntry | undefined): string {
  if (!t) return "";
  const data = describeTemplate(root, t.id);
  // A shadowed native template is not what the name resolves to: describe the native entry itself.
  const shown = t.shadowed ? { ...t, layouts: [] as string[], files: ["slidesfy.json"], shadows: false, description: "" } : data;
  if (!shown) return "";
  return [
    `${shown.title} (${shown.id})`,
    t.origin === "root" ? `origin ${t.path}` : "origin native, in this binary",
    `theme ${shown.theme}, ${shown.ratio}, ${shown.slides} slides`,
    `themes ${t.themes.join(", ")}`,
    ...(t.shadowed ? [`! Shadowed by ${TEMPLATES_DIR}/${t.id}: the root template wins.`] : []),
    ...(shown.shadows ? [`! Hides the native template ${t.id}.`] : []),
    ...(t.error ? [`✗ ${t.error}`] : []),
    ...(shown.layouts.length ? ["", "Slides", ...shown.layouts.map((l, i) => `  ${String(i + 1).padStart(2, "0")} ${l}`)] : []),
    "",
    "Files",
    ...shown.files.map((f) => `  ${f}`),
    "",
    t.shadowed ? "" : `slidesfy init <project> --template ${t.id}`,
  ].join("\n");
}

/** Creates the templates tab for a root, the current directory by default. */
export function createTemplatesScreen(root = process.cwd()): Screen {
  let grid: ReturnType<typeof table> | undefined;
  return {
    id: "templates",
    title: "Templates",
    icon: "copy",
    description: "Project templates of this root and the native ones",
    actions: [
      { keys: ["up", "k"], description: "up", hidden: true, run: () => grid?.move(-1) },
      { keys: ["down", "j"], description: "down", hidden: true, run: () => grid?.move(1) },
      { keys: ["r"], description: "reload", icon: "refresh", run: (ctx) => { ctx.refresh(); ctx.notify("Templates reloaded", "ok"); } },
    ],
    mount(ctx) {
      const { renderer, theme } = ctx;
      const templates = listTemplates(root);
      const own = templates.filter((t) => t.origin === "root").length;
      ctx.status(`${own} in ${TEMPLATES_DIR}/, ${templates.length - own} native`);
      const compact = ctx.layout() === "compact";
      const box = new BoxRenderable(renderer, { flexDirection: compact ? "column" : "row", flexGrow: 1, minHeight: 0, gap: compact ? ctx.space.gapY : ctx.space.gapX });
      const detail = panel(renderer, theme, { title: "Template", width: compact ? "100%" : "50%" });
      const text = new TextRenderable(renderer, { content: templateDetail(root, templates[0]), fg: theme.text });
      detail.add(text);
      const rows = templates.map((t) => ({
        id: t.id, origin: originOf(t), theme: t.theme, ratio: t.ratio, slides: String(t.slides),
      }));
      grid = table(renderer, theme, {
        columns: [
          { key: "id", title: "Template" },
          { key: "origin", title: "Origin" },
          { key: "theme", title: "Theme" },
          { key: "ratio", title: "Ratio" },
          { key: "slides", title: "Slides", align: "right" },
        ],
        rows,
        onSelect: (index) => { text.content = templateDetail(root, templates[index]); },
      });
      box.add(grid.box);
      box.add(detail);
      return box;
    },
  };
}

export const templatesScreen = createTemplatesScreen();
