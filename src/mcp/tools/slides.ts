/**
 * Slides tools: diagnose a project, export its slides and read the theme catalog.
 */
import { z } from "zod";
import { describeTheme, listThemes } from "../../cli/commands/themes.ts";
import { AppError } from "../../app/errors.ts";
import { diagnoseSlidesFit, diagnoseSlidesOnline } from "../../slides/doctor.ts";
import { exportFormats, exportSlides } from "../../slides/export.ts";
import { construirSchema } from "../../slides/schema.ts";
import { proporcoes } from "../../slides/themes/tipos.ts";
import type { Registrar } from "../server.ts";

const ratioInput = z.enum(proporcoes).optional();

/** Registers the slides and themes tools in the MCP SDK and the local catalog. */
export function registerSlidesTools({ server, catalog }: Registrar): void {
  const exportDescription = "Write PNG files and/or one PDF per presentation from a project or library. Returns absolute output paths and layout overflows grouped by presentation.";
  catalog.tools.push({ name: "slides_export", description: exportDescription });
  server.registerTool("slides_export", {
    title: "Export slides", description: exportDescription,
    inputSchema: {
      dir: z.string().min(1).optional().describe("Project directory or library. Defaults to the current directory."),
      format: z.enum(exportFormats).optional().describe("Output format. Defaults to all."),
      out: z.string().min(1).optional().describe("Output directory. Defaults to export/ inside each project: at a root, every project writes to its own <project>/export/. With out, a root writes one subfolder per project."),
      notes: z.boolean().optional().describe("Include the speaker notes on each PDF page. Defaults to false."),
      ratio: ratioInput.describe("Override the project aspect ratio for this export."),
    },
    outputSchema: {
      dir: z.string(),
      out: z.string(),
      format: z.enum(exportFormats),
      presentations: z.array(z.object({
        id: z.string(), title: z.string(), files: z.array(z.string()),
        overflows: z.array(z.object({ slide: z.number().int(), page: z.number().int(), layout: z.string() })),
      })),
    },
    annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: true },
  }, async ({ dir, format, out, notes, ratio }, { signal }) => {
    try {
      const data = await exportSlides({ dir: dir ?? process.cwd(), format, out, notes, ratio, signal });
      return { content: [{ type: "text", text: JSON.stringify(data) }], structuredContent: { ...data } };
    } catch (cause) {
      const message = cause instanceof AppError ? cause.message : "Could not export slides.";
      return { content: [{ type: "text", text: message }], isError: true };
    }
  });

  const doctorDescription = "Diagnose every slide of a slides directory. Reports invalid project files, layout and media issues, web pages that forbid embedding or do not answer, page counts and, with fit enabled, layout overflow in Chromium.";
  catalog.tools.push({ name: "slides_doctor", description: doctorDescription });
  server.registerTool("slides_doctor", {
    title: "Slides diagnostics", description: doctorDescription,
    inputSchema: {
      dir: z.string().min(1).describe("Absolute path of a project directory or a library of projects."),
      fit: z.boolean().optional().describe("Render each page in headless Chromium and report layout overflow."),
      ratio: ratioInput.describe("Override the project aspect ratio for this diagnosis."),
    },
    annotations: { readOnlyHint: true },
  }, async ({ dir, fit, ratio }) => {
    const data = fit ? await diagnoseSlidesFit(dir, ratio) : await diagnoseSlidesOnline(dir, ratio);
    return { content: [{ type: "text", text: JSON.stringify(data) }], structuredContent: data as unknown as Record<string, unknown>, isError: !data.ok };
  });

  const schemaDescription = "JSON Schema of slidesfy.json: project settings, brand, every layout of every theme with its fields, universal layouts (lousa, video, tweet, audio, pagina, captura) and media values.";
  catalog.tools.push({ name: "slides_schema", description: schemaDescription });
  server.registerTool("slides_schema", { title: "Project schema", description: schemaDescription, inputSchema: {}, annotations: { readOnlyHint: true } }, async () => {
    const data = construirSchema();
    return { content: [{ type: "text", text: JSON.stringify(data) }], structuredContent: data };
  });

  const listDescription = "List the slide themes with their family (\"default\" for the themes that share the default layouts, empty otherwise), default ratio, supported sizes and layout names.";
  catalog.tools.push({ name: "themes_list", description: listDescription });
  server.registerTool("themes_list", { title: "List themes", description: listDescription, inputSchema: {}, annotations: { readOnlyHint: true } }, async () => {
    const data = { themes: listThemes() };
    return { content: [{ type: "text", text: JSON.stringify(data) }], structuredContent: data };
  });

  const showDescription = "Show one theme: appearance, when to use, cautions, outline and every layout with its fields. Use it before writing slides in that theme.";
  catalog.tools.push({ name: "theme_show", description: showDescription });
  server.registerTool("theme_show", {
    title: "Show a theme", description: showDescription,
    inputSchema: { theme: z.string().min(1).describe("Theme id, as listed by themes_list.") },
    annotations: { readOnlyHint: true },
  }, async ({ theme }) => {
    const data = describeTheme(theme);
    if (!data) return { content: [{ type: "text", text: `Unknown theme: ${theme}` }], isError: true };
    return { content: [{ type: "text", text: JSON.stringify(data) }], structuredContent: data as unknown as Record<string, unknown> };
  });
}
