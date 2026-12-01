/**
 * Slides tab: the doctor of the slides directory where the TUI was opened.
 *
 * A table lists every presentation with its status, slide count, parts, themes and
 * number of issues; the detail panel lists the issues of the selected presentation,
 * slide by slide. The summary panel shows the collection, its default theme, the camera
 * corner and the presentation server state.
 *
 * Actions: `r` diagnoses again; `s` starts or stops the presentation server for this
 * directory and shows its address. Editing a Markdown file refreshes the tab.
 */
import { BoxRenderable, TextRenderable } from "@opentui/core";
import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { diagnoseSlides, type PresentationReport, type SlidesReport } from "../../slides/doctor.ts";
import { NoPresentationsError, startServer, type RunningServer } from "../../web/server.ts";
import { keyValueTable, panel, stateView, table } from "../components.ts";
import type { Screen, ScreenContext } from "../screen.ts";

/** Presentation server started from the TUI. Lives across remounts and stops when the TUI exits. */
let server: RunningServer | undefined;
process.once("exit", () => server?.stop());

/** Markdown and TOML files of the slides directory, watched so edits refresh the tab. */
function watchedFiles(dir: string): string[] {
  const files: string[] = [];
  const walk = (folder: string, depth: number) => {
    if (depth > 2 || !existsSync(folder)) return;
    for (const name of readdirSync(folder)) {
      if (name.startsWith(".") || name === "node_modules") continue;
      const path = join(folder, name);
      if (statSync(path).isDirectory()) walk(path, depth + 1);
      else if (/\.(md|toml)$/.test(name)) files.push(path);
    }
  };
  walk(dir, 0);
  return files;
}

/** One table row per presentation. */
function rowOf(p: PresentationReport): Record<string, string> {
  const fails = p.issues.filter((i) => i.level === "fail").length;
  const warns = p.issues.length - fails;
  return {
    status: p.status === "ok" ? "✓ ok" : p.status === "warn" ? "! warn" : "✗ fail",
    id: p.id,
    slides: String(p.slides),
    parts: String(p.parts),
    themes: p.themes.join(", "),
    issues: fails || warns ? `${fails} fail, ${warns} warn` : "none",
  };
}

/** Text of the detail panel for one presentation. */
function detailOf(p: PresentationReport | undefined): string {
  if (!p) return "";
  const lines = [p.title, ""];
  if (!p.issues.length) lines.push("✓ Every slide has a known theme and layout, its required fields and a speaker note.");
  for (const issue of p.issues) {
    const where = issue.slide ? `slide ${String(issue.slide).padStart(2, "0")} ${issue.layout ?? ""}` : "presentation";
    lines.push(`${issue.level === "fail" ? "✗" : "!"} ${where}`, `  ${issue.message}`);
  }
  return lines.join("\n");
}

/** Starts or stops the server for the current directory. */
function toggleServer(ctx: ScreenContext, dir: string): void {
  if (server) {
    server.stop();
    server = undefined;
    ctx.notify("Presentation server stopped", "ok");
    ctx.refresh();
    return;
  }
  try {
    server = startServer({ dir });
    ctx.notify(`Serving at ${server.url}`, "ok");
  } catch (error) {
    ctx.notify(error instanceof NoPresentationsError ? "No presentation to serve in this directory" : `Server failed: ${(error as Error).message}`, "error");
  }
  ctx.refresh();
}

/** Creates the slides tab for a directory, the current one by default. */
export function createSlidesScreen(dir = process.cwd()): Screen {
  let grid: ReturnType<typeof table> | undefined;
  let report: SlidesReport | undefined;

  return {
    id: "slides",
    title: "Slides",
    icon: "list",
    description: "Doctor of the slides in this directory",
    watch: () => watchedFiles(dir),
    actions: [
      { keys: ["up", "k"], description: "up", hidden: true, run: () => grid?.move(-1) },
      { keys: ["down", "j"], description: "down", hidden: true, run: () => grid?.move(1) },
      { keys: ["r"], description: "diagnose again", icon: "refresh", run: (ctx) => { ctx.refresh(); ctx.notify("Slides diagnosed again", "ok"); } },
      { keys: ["s"], description: "start or stop the server", icon: "link", run: (ctx) => toggleServer(ctx, dir) },
    ],

    mount(ctx) {
      const { renderer, theme, icons } = ctx;
      report = diagnoseSlides(dir);
      grid = undefined;
      const { summary } = report;
      ctx.status(`${summary.presentations} presentations, ${summary.slides} slides, ${summary.fail} failures, ${summary.warn} warnings`);

      if (!report.presentations.length) {
        return stateView(renderer, theme, icons, {
          kind: "empty",
          title: "No presentation in this directory",
          message: `${dir}\nOpen the TUI inside a slides directory, the one with slidesfy.toml, or start one with slidesfy init.`,
          action: { key: "r", label: "diagnose again", onPress: ctx.refresh },
        });
      }

      const compact = ctx.layout() === "compact";
      const root = new BoxRenderable(renderer, { flexDirection: "column", flexGrow: 1, minHeight: 0, gap: ctx.space.gapY });

      const pairs: Array<[string, string]> = [
        ["Directory", report.dir],
        ["Result", report.ok ? `✓ no slide fails, ${summary.warn} warnings` : `✗ ${summary.fail} failures, ${summary.warn} warnings`],
        ["Default theme", report.theme],
        ["Camera area", report.camera === "off" ? "off" : `bottom ${report.camera === "esquerda" ? "left" : "right"}`],
        ["Server", server ? `${server.url} (s stops)` : "stopped (s starts)"],
        ...report.collectionIssues.map((i) => [i.level === "fail" ? "✗ Collection" : "! Collection", i.message] as [string, string]),
      ];
      // Fixed height: the rows, the border, the card padding and the caption line.
      const top = panel(renderer, theme, { title: report.title, width: "100%", height: pairs.length + 3 + 2 * ctx.space.cardPadY });
      top.add(keyValueTable(renderer, theme, pairs));
      root.add(top);

      const body = new BoxRenderable(renderer, { flexDirection: compact ? "column" : "row", flexGrow: 1, minHeight: 0, gap: compact ? ctx.space.gapY : ctx.space.gapX });
      const detail = panel(renderer, theme, { title: "Issues", width: compact ? "100%" : "45%" });
      const text = new TextRenderable(renderer, { content: detailOf(report.presentations[0]), fg: theme.text });
      detail.add(text);
      const presentations = report.presentations;
      const rows = presentations.map(rowOf);
      grid = table(renderer, theme, {
        columns: [
          { key: "status", title: "Status" },
          { key: "id", title: "Presentation" },
          { key: "slides", title: "Slides", align: "right" },
          { key: "parts", title: "Parts", align: "right" },
          { key: "themes", title: "Themes" },
          { key: "issues", title: "Issues" },
        ],
        rows,
        onSelect: (index) => { text.content = detailOf(presentations.find((p) => p.id === rows[index]?.id)); },
        onActivate: (index) => ctx.status(`${rows[index]?.id}: ${rows[index]?.issues}`),
      });
      body.add(grid.box);
      body.add(detail);
      root.add(body);
      return root;
    },
  };
}

export const slidesScreen = createSlidesScreen();
