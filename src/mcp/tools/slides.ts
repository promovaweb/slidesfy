/**
 * Slides tools: diagnose a slides directory and read the theme catalog.
 * All of them are read-only. They give an agent what it needs to write or convert
 * a Markdown presentation into the structure of a theme and check the result.
 */
import { z } from "zod";
import { describeTheme, listThemes } from "../../cli/commands/themes.ts";
import { diagnoseSlides } from "../../slides/doctor.ts";
import type { Registrar } from "../server.ts";

/** Registers slides_doctor, themes_list and theme_show. */
export function registerSlidesTools({ server, catalog }: Registrar): void {
  const doctorDescription = "Diagnose every slide of a slides directory: unknown theme or layout, missing required field, invalid frontmatter, missing image, unknown field and missing speaker note. Returns presentations, issues per slide and ok.";
  catalog.tools.push({ name: "slides_doctor", description: doctorDescription });
  server.registerTool("slides_doctor", {
    title: "Slides diagnostics", description: doctorDescription,
    inputSchema: { dir: z.string().min(1).describe("Absolute path of the slides directory, the one with slidesfy.toml.") },
    annotations: { readOnlyHint: true },
  }, async ({ dir }) => {
    const data = diagnoseSlides(dir);
    return { content: [{ type: "text", text: JSON.stringify(data) }], structuredContent: data as unknown as Record<string, unknown>, isError: !data.ok };
  });

  const listDescription = "List the slide themes with ratio, size and layout names.";
  catalog.tools.push({ name: "themes_list", description: listDescription });
  server.registerTool("themes_list", { title: "List themes", description: listDescription, inputSchema: {}, annotations: { readOnlyHint: true } }, async () => {
    const data = { themes: listThemes() };
    return { content: [{ type: "text", text: JSON.stringify(data) }], structuredContent: data };
  });

  const showDescription = "Show one theme: appearance, when to use, cautions, outline and every layout with its frontmatter fields. Use it before writing slides in that theme.";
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
