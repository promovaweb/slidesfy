/** Starts the presentation server for a slides directory and keeps it running until Ctrl+C. */
import { ExitCode } from "../../app/exit-codes.ts";
import { AppError } from "../../app/errors.ts";
import { NoPresentationsError, startServer } from "../../web/server.ts";
import type { Command } from "../registry.ts";

export const serveCommand: Command = {
  name: "serve",
  description: "Serve the presentations of a slides directory: library, audience window, presenter panel and print view.",
  arguments: [{ name: "dir", description: "Project directory with slidesfy.json, or a directory of projects. Defaults to the current directory." }],
  options: [
    { name: "--port", aliases: ["-p"], description: "TCP port. Defaults to 4321.", argument: { name: "port" } },
    { name: "--dev", description: "Enable Bun hot reload while changing Slidesfy itself. Only accepts localhost." },
  ],
  examples: ["slidesfy serve", "slidesfy serve formacoes/founders/slides --port 5000"],
  exitCodes: [ExitCode.USAGE, ExitCode.NOT_FOUND],
  run: async (ctx) => {
    const port = ctx.options.port === undefined ? undefined : Number(ctx.options.port);
    if (port !== undefined && (!Number.isInteger(port) || port < 1 || port > 65535)) throw new AppError(ExitCode.USAGE, `Invalid port: ${ctx.options.port}`);
    let server;
    try {
      server = startServer({ dir: ctx.args[0] ?? process.cwd(), port, dev: Boolean(ctx.options.dev) });
    } catch (error) {
      if (error instanceof NoPresentationsError) throw new AppError(ExitCode.NOT_FOUND, error.message);
      throw error;
    }
    const data = { dir: server.dir, port: server.port, url: server.url, title: server.title, presentations: server.presentations };
    // A project with one presentation opens straight on its short addresses.
    const open = server.presentations === 1 ? `Presenter: ${server.url}painel\nAudience: ${server.url}` : `Open: ${server.url}`;
    ctx.stderr(`Slidesfy, ${server.title}: ${server.presentations} presentations\nDirectory: ${server.dir}\n${open}\nPress Ctrl+C to stop.`);
    // Keeps the process alive; Bun.serve holds the event loop until the process is interrupted.
    await new Promise<void>((done) => process.once("SIGINT", () => { server.stop(); done(); }));
    return { data, text: "Server stopped." };
  },
};
