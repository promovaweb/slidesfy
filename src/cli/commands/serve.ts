/** Starts the presentation server for a slides directory and keeps it running until Ctrl+C. */
import { networkInterfaces } from "node:os";
import { ExitCode } from "../../app/exit-codes.ts";
import { AppError } from "../../app/errors.ts";
import { NoPresentationsError, startServer } from "../../web/server.ts";
import { table } from "../format.ts";
import type { Command } from "../registry.ts";
import { readMagicDns, selectNetworkHosts } from "../serve-addresses.ts";

const devWarning = "--dev accepts only localhost. Run without --dev to connect from other devices.";

export const serveCommand: Command = {
  name: "serve",
  description: "Serve the presentations of a slides directory: library, audience window, presenter panel and print view.",
  arguments: [{ name: "dir", description: "Project directory with slidesfy.json, or a directory of projects. Defaults to the current directory." }],
  options: [
    { name: "--port", aliases: ["-p"], description: "TCP port. Defaults to 4321.", argument: { name: "port" } },
    { name: "--dev", description: `Enable Bun hot reload while changing Slidesfy itself. ${devWarning}` },
  ],
  examples: ["slidesfy serve", "slidesfy serve formacoes/founders/slides --port 5000"],
  exitCodes: [ExitCode.USAGE, ExitCode.NOT_FOUND, ExitCode.INTERRUPTED],
  run: async (ctx) => {
    const port = ctx.options.port === undefined ? undefined : Number(ctx.options.port);
    if (port !== undefined && (!Number.isInteger(port) || port < 1 || port > 65535)) throw new AppError(ExitCode.USAGE, `Invalid port: ${ctx.options.port}`);
    const dev = Boolean(ctx.options.dev);
    let server;
    try {
      server = startServer({ dir: ctx.args[0] ?? process.cwd(), port, dev });
    } catch (error) {
      if (error instanceof NoPresentationsError) throw new AppError(ExitCode.NOT_FOUND, error.message);
      throw error;
    }
    try {
      const local = new URL(server.url);
      const hosts = [{ label: "Local", hostname: local.hostname }];
      if (!dev) hosts.push(...selectNetworkHosts(networkInterfaces(), readMagicDns()));
      const library = server.presentations > 1;
      const urls = hosts.map(({ label, hostname }) => {
        const base = new URL(local);
        base.hostname = hostname;
        const audience = base.href;
        const presenter = library ? audience : new URL("painel", base).href;
        return { label, presenter, audience };
      });
      const rows: [string, string][] = [];
      for (const { label, presenter, audience } of urls) {
        rows.push([`${label} Presenter`, presenter], [`${label} Audience`, audience]);
      }

      ctx.stderr(`Slidesfy, ${server.title}: ${server.presentations} presentations\nDirectory: ${server.dir}\n${table(rows)}`);
      if (library) ctx.stderr("Choose a presentation in the library.");
      if (dev) ctx.stderr(`Warning: ${devWarning}`);
      ctx.stderr("Press Ctrl+C to stop.");

      await new Promise<void>((done) => process.once("SIGINT", done));
      const { dir, port, url, title, presentations } = server;
      return { data: { dir, port, url, title, presentations, urls }, text: "Server stopped.", code: ExitCode.INTERRUPTED };
    } finally {
      server.stop();
    }
  },
};
