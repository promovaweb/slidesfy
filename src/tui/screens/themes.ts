/**
 * Themes tab: the theme catalog. A table lists every theme with its ratio and layout
 * count; the detail panel shows the appearance, when to use it and every layout with
 * its frontmatter fields, so the author can write slides without leaving the terminal.
 */
import { BoxRenderable, TextRenderable } from "@opentui/core";
import { describeTheme, listThemes } from "../../cli/commands/themes.ts";
import { panel, table } from "../components.ts";
import type { Screen } from "../screen.ts";

/** Text of the detail panel for one theme. */
function detailOf(id: string | undefined): string {
  const t = id ? describeTheme(id) : undefined;
  if (!t) return "";
  return [
    `${t.name}, ${t.ratio} (${t.width} x ${t.height})`,
    t.appearance,
    "",
    ...t.layouts.map((l) => `${l.name}: ${l.whenToUse}\n  ${l.fields.map((f) => `${f.name}${f.required ? "*" : ""}`).join(", ")}`),
    "",
    "* required field. Skill: slidesfy-tema-" + t.id,
  ].join("\n");
}

/** Creates the themes tab. */
export function createThemesScreen(): Screen {
  let grid: ReturnType<typeof table> | undefined;
  return {
    id: "themes",
    title: "Themes",
    icon: "docs",
    description: "Slide themes and their layouts",
    actions: [
      { keys: ["up", "k"], description: "up", hidden: true, run: () => grid?.move(-1) },
      { keys: ["down", "j"], description: "down", hidden: true, run: () => grid?.move(1) },
    ],
    mount(ctx) {
      const { renderer, theme } = ctx;
      const themes = listThemes();
      ctx.status(`${themes.length} themes`);
      const compact = ctx.layout() === "compact";
      const root = new BoxRenderable(renderer, { flexDirection: compact ? "column" : "row", flexGrow: 1, minHeight: 0, gap: compact ? ctx.space.gapY : ctx.space.gapX });
      const detail = panel(renderer, theme, { title: "Layouts", width: compact ? "100%" : "55%" });
      const text = new TextRenderable(renderer, { content: detailOf(themes[0]?.id), fg: theme.text });
      detail.add(text);
      const rows = themes.map((t) => ({ id: t.id, name: t.name, ratio: t.ratio, layouts: String(t.layouts.length) }));
      grid = table(renderer, theme, {
        columns: [
          { key: "id", title: "Theme" },
          { key: "name", title: "Name" },
          { key: "ratio", title: "Ratio" },
          { key: "layouts", title: "Layouts", align: "right" },
        ],
        rows,
        onSelect: (index) => { text.content = detailOf(rows[index]?.id); },
      });
      root.add(grid.box);
      root.add(detail);
      return root;
    },
  };
}

export const themesScreen = createThemesScreen();
