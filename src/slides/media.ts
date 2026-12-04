/**
 * Media and brand files of a Slidesfy project. A slide names a file; the file is looked up
 * in the presentation folder, the project root and their standard asset folders.
 * Every path stays inside the project directory.
 */
import { existsSync, statSync } from "node:fs";
import { join, resolve, sep } from "node:path";

/** Standard folders of a project, created by `slidesfy init`. */
export const ASSET_DIRS = { brand: "assets/brand", images: "assets/images", videos: "assets/videos" } as const;

/** File extensions drawn as video instead of image. */
export const VIDEO_EXTENSION = /\.(mp4|webm|mov|m4v|ogv)(\?.*)?$/i;

/** Brand color roles accepted in `[marca.cores]`. */
export const BRAND_COLOR_ROLES = ["primaria", "profunda", "destaque", "destaque_escuro", "fundo"] as const;

/** True for http(s) and protocol-relative addresses, which are used as they are. */
export const isRemote = (file: string) => /^(https?:)?\/\//.test(file);

/** True when `path` is `root` or a file below it. */
function inside(root: string, path: string): boolean {
  return path === root || path.startsWith(root.endsWith(sep) ? root : root + sep);
}

/** Absolute path of a project file, or null when it escapes the project or does not exist. */
export function projectFile(projectDir: string, relative: string): string | null {
  const root = resolve(projectDir);
  const path = resolve(root, relative);
  return inside(root, path) && existsSync(path) && statSync(path).isFile() ? path : null;
}

/**
 * Finds media in the presentation folder, followed by the project root and its asset
 * folders. A project inside a library can also store media in its own asset folders.
 */
export function resolveMedia(projectDir: string, presentationDir: string, file: string): string | null {
  const root = resolve(projectDir);
  const presentation = resolve(presentationDir);
  const folders = [presentation, root, join(root, ASSET_DIRS.images), join(root, ASSET_DIRS.videos)];
  if (presentation !== root) folders.push(join(presentation, ASSET_DIRS.images), join(presentation, ASSET_DIRS.videos));
  for (const base of folders) {
    const path = resolve(base, file);
    if (inside(root, path) && existsSync(path) && statSync(path).isFile()) return path;
  }
  return null;
}
