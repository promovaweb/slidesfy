/**
 * Root of the command registry.
 *
 * Imports each command from `commands/` and builds the tree. To add a new
 * command, import it and append it to `subcommands`. The order defines the
 * display order in `--help` and in the OpenCLI description.
 */
import { manifest } from "../app/manifest.ts";
import { aboutCommand } from "./commands/about.ts";
import { configCommand } from "./commands/config.ts";
import { credentialsCommand } from "./commands/credentials.ts";
import { mcpCommand } from "./commands/mcp.ts";
import { createSkillCommand } from "./commands/skill.ts";
import { tuiCommand } from "./commands/tui.ts";
import { doctorCommand } from "./commands/doctor.ts";
import { exportCommand } from "./commands/export.ts";
import { createCompletionCommand } from "./commands/completion.ts";
import { serveCommand } from "./commands/serve.ts";
import { initCommand } from "./commands/init.ts";
import { schemaCommand } from "./commands/schema.ts";
import { themesCommand } from "./commands/themes.ts";
import { templatesCommand } from "./commands/templates.ts";
import type { Command } from "./registry.ts";

export const root: Command = {
  name: manifest.bin,
  description: manifest.description,
  subcommands: [tuiCommand, initCommand, serveCommand, exportCommand, doctorCommand, themesCommand, templatesCommand, schemaCommand, aboutCommand, configCommand, credentialsCommand, mcpCommand, createSkillCommand(() => root), createCompletionCommand(() => root)],
  examples: [
    `${manifest.bin}`,
    `${manifest.bin} init meu-curso`,
    `${manifest.bin} serve meu-curso`,
    `${manifest.bin} export meu-curso --format pdf`,
    `${manifest.bin} doctor`,
    `${manifest.bin} themes technical`,
    `${manifest.bin} templates`,
    `${manifest.bin} init n8n-v3 --template changelog`,
    `${manifest.bin} about --json`,
    `${manifest.bin} config set output.format json`,
    `${manifest.bin} credentials set openai.api_key`,
    `${manifest.bin} mcp`,
    `${manifest.bin} --skill`,
  ],
};
