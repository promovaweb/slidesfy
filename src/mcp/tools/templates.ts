/**
 * Templates tools: list the templates visible from a root (`_templates/` of the root and the
 * native ones that come with the binary) and show one of them before starting a project.
 */
import { z } from "zod";
import { describeTemplate, listTemplates } from "../../slides/templates.ts";
import { templatesRoot } from "../../cli/commands/templates.ts";
import type { Registrar } from "../server.ts";

const rootInput = z.string().min(1).optional().describe("Absolute path of the root folder whose _templates/ is read. Defaults to the current directory.");

/** Registers the templates tools in the MCP SDK and the local catalog. */
export function registerTemplatesTools({ server, catalog }: Registrar): void {
  const listDescription = "List the project templates of a root: its own templates in _templates/ first, then the native template of each theme. Each entry has id, origin (root or native), theme, themes (the themes a project created from it may use: its theme family, or only its theme), ratio, slide count and whether a root template of the same name shadows it.";
  catalog.tools.push({ name: "templates_list", description: listDescription });
  server.registerTool("templates_list", {
    title: "List templates", description: listDescription,
    inputSchema: { root: rootInput },
    annotations: { readOnlyHint: true },
  }, async ({ root }) => {
    const dir = templatesRoot(root);
    const data = { root: dir, templates: listTemplates(dir) };
    return { content: [{ type: "text", text: JSON.stringify(data) }], structuredContent: data as unknown as Record<string, unknown> };
  });

  const showDescription = "Show one template by name, looked up in _templates/ of the root first and then among the native templates: origin, theme, themes it accepts, ratio, the layout of each slide and its files. Start a project from it with slidesfy init <project> --template <name>, adding --theme <theme> for another theme of its themes list.";
  catalog.tools.push({ name: "template_show", description: showDescription });
  server.registerTool("template_show", {
    title: "Show a template", description: showDescription,
    inputSchema: {
      name: z.string().min(1).describe("Template name, as listed by templates_list."),
      root: rootInput,
    },
    annotations: { readOnlyHint: true },
  }, async ({ name, root }) => {
    const data = describeTemplate(templatesRoot(root), name);
    if (!data) return { content: [{ type: "text", text: `Unknown template: ${name}` }], isError: true };
    return { content: [{ type: "text", text: JSON.stringify(data) }], structuredContent: data as unknown as Record<string, unknown> };
  });
}
