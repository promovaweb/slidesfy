/** Exports the slides of a project or library without opening a visible window. */
import { ExitCode } from "../../app/exit-codes.ts";
import { exportFormats, exportSlides, type ExportFormat } from "../../slides/export.ts";
import { normalizeRatio, proporcoes } from "../../slides/themes/tipos.ts";
import type { Command } from "../registry.ts";

export const exportCommand: Command = {
  name: "export",
  description: "Export each slide to PNG, each presentation to PDF, or both.",
  arguments: [{ name: "dir", description: "Project directory or library of projects. Defaults to the current directory." }],
  options: [
    { name: "--format", description: "Output format: png, pdf or all. Defaults to all.", default: "all", argument: { name: "format", values: exportFormats } },
    { name: "--out", description: "Output directory. Defaults to export/ inside each project: at a root, every project writes to its own <project>/export/. With --out, a root writes one subfolder per project.", argument: { name: "folder" } },
    { name: "--notes", description: "Include the speaker notes on each PDF page." },
    { name: "--ratio", description: "Override the project aspect ratio for this export.", argument: { name: "ratio", values: proporcoes } },
  ],
  examples: ["slidesfy export", "slidesfy export my-project --format pdf --notes --json"],
  exitCodes: [ExitCode.USAGE, ExitCode.NOT_FOUND, ExitCode.PERMISSION, ExitCode.SLIDES, ExitCode.BROWSER_UNAVAILABLE, ExitCode.INTERRUPTED],
  run: async (ctx) => {
    const controller = new AbortController();
    const interrupt = () => controller.abort();
    process.once("SIGINT", interrupt);
    process.once("SIGTERM", interrupt);
    try {
      const data = await exportSlides({
        dir: ctx.args[0] ?? process.cwd(),
        format: ctx.options.format as ExportFormat | undefined,
        out: ctx.options.out === undefined ? undefined : String(ctx.options.out),
        notes: Boolean(ctx.options.notes),
        ratio: normalizeRatio(ctx.options.ratio),
        signal: controller.signal,
        progress: ctx.stderr,
      });
      return { data, text: data.presentations.flatMap(({ files }) => files).join("\n") };
    } finally {
      process.off("SIGINT", interrupt);
      process.off("SIGTERM", interrupt);
    }
  },
};
