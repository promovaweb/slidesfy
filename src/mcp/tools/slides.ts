/**
 * Slides tools: diagnose a slides directory and read the theme catalog.
 * All of them are read-only. They give an agent what it needs to write the slidesfy.json
 * of a project in the structure of a theme, validate it and check the result.
 */
import { z } from "zod";
import { describeTheme, listThemes } from "../../cli/commands/themes.ts";
import { diagnoseSlides } from "../../slides/doctor.ts";
import { construirSchema } from "../../slides/schema.ts";
import type { Registrar } from "../server.ts";

/** Registers slides_doctor, slides_schema, themes_list and theme_show. */
export function registerSlidesTools({ server, catalog }: Registrar): void {
  const doctorDescription = "Diagnose every slide of a slides directory: unknown theme or layout, missing required field, invalid slidesfy.json, missing media, unknown field and missing speaker note. Returns presentations, issues per slide and ok.";
  catalog.tools.push({ name: "slides_doctor", description: doctorDescription });
  server.registerTool("slides_doctor", {
    title: "Slides diagnostics", description: doctorDescription,
    inputSchema: { dir: z.string().min(1).describe("Absolute path of the project directory, the one with slidesfy.json.") },
    annotations: { readOnlyHint: true },
  }, async ({ dir }) => {
    const data = diagnoseSlides(dir);
    return { content: [{ type: "text", text: JSON.stringify(data) }], structuredContent: data as unknown as Record<string, unknown>, isError: !data.ok };
  });

  const schemaDescription = "JSON Schema of slidesfy.json: project settings, brand, every layout of every theme with its fields, universal layouts (lousa, video, tweet, audio) and media values.";
  catalog.tools.push({ name: "slides_schema", description: schemaDescription });
  server.registerTool("slides_schema", { title: "Project schema", description: schemaDescription, inputSchema: {}, annotations: { readOnlyHint: true } }, async () => {
    const data = construirSchema();
    return { content: [{ type: "text", text: JSON.stringify(data) }], structuredContent: data };
  });

  const listDescription = "List the slide themes with ratio, size and layout names.";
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
