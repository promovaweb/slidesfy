/** Verifies slidesfy init: files created, the first presentation passes the doctor, nothing is overwritten. */
import { afterEach, beforeEach, expect, test } from "bun:test";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { diagnoseSlides } from "../src/slides/doctor.ts";
import { ExitCode } from "../src/app/exit-codes.ts";
import { temas } from "../src/slides/themes/definicoes.ts";

let dir: string;
beforeEach(() => { dir = mkdtempSync(join(tmpdir(), "init-")); });
afterEach(() => rmSync(dir, { recursive: true, force: true }));
const run = (...args: string[]) => Bun.spawnSync([process.execPath, "run", "src/main.ts", "init", ...args, "--json"], { stdin: "ignore" });

test("every theme starts a project that passes the doctor", () => {
  for (const theme of Object.keys(temas)) {
    const target = join(dir, theme);
    const result = run(target, "--theme", theme);
    expect(result.exitCode).toBe(ExitCode.SUCCESS);
    expect(existsSync(join(target, "slidesfy.toml"))).toBe(true);
    const report = diagnoseSlides(target);
    expect(report.summary.fail).toBe(0);
    expect(report.presentations[0]!.themes).toEqual([theme]);
  }
});

test("an existing project is not overwritten and an unknown theme is a usage error", () => {
  expect(run(join(dir, "a")).exitCode).toBe(ExitCode.SUCCESS);
  expect(run(join(dir, "a")).exitCode).toBe(ExitCode.USAGE);
  expect(run(join(dir, "b"), "--theme", "nada").exitCode).toBe(ExitCode.USAGE);
});
