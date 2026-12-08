/**
 * Web page inside a slide (layout `pagina`, spec 0014). Reads the `pagina` field, finds a
 * project HTML file, and checks whether a remote address lets itself be embedded in an
 * iframe (`X-Frame-Options` and the CSP `frame-ancestors` directive). The header check is a
 * pure function, so the doctor and the presentation server share it; `checkPageEmbedding`
 * adds the network request with a deadline and never throws.
 */
import { existsSync, statSync } from "node:fs";
import { join, resolve, sep } from "node:path";
import { ASSET_DIRS } from "./media.ts";

/** A `pagina` field after reading: address, zoom and caption. */
export interface PaginaDoSlide {
  /** `https://…` address or a project HTML file, such as `demo/index.html`. */
  src: string;
  /** Scale of the page inside the slide. 1 draws it at the slide size. */
  zoom: number;
  legenda: string;
}

/** Folder of project HTML pages, created by `slidesfy init`. */
export const PAGES_DIR = ASSET_DIRS.pages;

/** Zoom accepted in the `zoom` key: from a quarter to four times the slide size. */
const ZOOM_MIN = 0.25;
const ZOOM_MAX = 4;

/** True for http(s) and protocol-relative addresses. */
export const isRemotePage = (src: string) => /^(https?:)?\/\//i.test(src);

/**
 * Reads the `pagina` field in its three forms: an address, a project file or an object with
 * `src`, `zoom` and `legenda`. Returns null when there is no address.
 */
export function campoDePagina(valor: unknown): PaginaDoSlide | null {
  if (typeof valor === "string") return valor.trim() ? { src: valor.trim(), zoom: 1, legenda: "" } : null;
  if (!valor || typeof valor !== "object" || Array.isArray(valor)) return null;
  const objeto = valor as Record<string, unknown>;
  const src = typeof objeto.src === "string" ? objeto.src.trim() : "";
  if (!src) return null;
  const numero = Number(objeto.zoom);
  const zoom = Number.isFinite(numero) && numero > 0 ? Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, numero)) : 1;
  return { src, zoom, legenda: typeof objeto.legenda === "string" ? objeto.legenda.trim() : "" };
}

/** True when `path` is `root` or a file below it. */
function inside(root: string, path: string): boolean {
  return path === root || path.startsWith(root.endsWith(sep) ? root : root + sep);
}

/**
 * Finds a project page or one of its relative files (CSS, images, scripts). Looks in the
 * presentation folder, the project root and their `assets/pages` folders. Every path stays
 * inside the project directory.
 */
export function resolvePageFile(projectDir: string, presentationDir: string, file: string): string | null {
  const root = resolve(projectDir);
  const presentation = resolve(presentationDir);
  const folders = [presentation, root, join(root, PAGES_DIR)];
  if (presentation !== root) folders.push(join(presentation, PAGES_DIR));
  for (const base of folders) {
    const path = resolve(base, file);
    if (inside(root, path) && existsSync(path) && statSync(path).isFile()) return path;
  }
  return null;
}

/** Result of the embedding check of one address. */
export interface PageEmbedding {
  url: string;
  /** `embeddable`: the page opens in the slide. `blocked`: the site forbids it. `unreachable`: no answer in time. */
  status: "embeddable" | "blocked" | "unreachable";
  /** Short English reason, ready for a doctor warning. Empty when embeddable. */
  reason: string;
  /** HTTP status of the final response, when there was one. */
  httpStatus?: number;
}

/** Header source accepted by {@link embeddingFromHeaders}. */
type HeaderSource = Headers | Record<string, string | undefined>;

const header = (headers: HeaderSource, name: string): string => {
  if (headers instanceof Headers) return headers.get(name) ?? "";
  const key = Object.keys(headers).find((k) => k.toLowerCase() === name);
  return (key && headers[key]) || "";
};

/** Origin of an address, or "" when it is not a valid URL. */
const originOf = (address: string) => {
  try { return new URL(address).origin; } catch { return ""; }
};

/** True when one `frame-ancestors` source allows the embedder origin. */
function sourceAllows(source: string, embedder: string): boolean {
  const s = source.toLowerCase();
  if (s === "*" || s === "http:" || s === "https:" || s === "http://*" || s === "https://*") return true;
  if (!embedder || s.startsWith("'")) return false;
  try {
    const host = new URL(embedder);
    const match = s.match(/^(?:(https?):\/\/)?(\*\.)?([^/:]+)(?::(\d+|\*))?/);
    if (!match) return false;
    const [, scheme, wildcard, name, port] = match;
    if (scheme && `${scheme}:` !== host.protocol) return false;
    const hostOk = wildcard ? host.hostname.endsWith(`.${name}`) : host.hostname === name;
    const portOk = !port || port === "*" || port === (host.port || (host.protocol === "https:" ? "443" : "80"));
    return hostOk && portOk;
  } catch {
    return false;
  }
}

/**
 * Decides from response headers whether the page can be embedded by `embedderOrigin`
 * (the presentation server, such as `http://localhost:4321`). `frame-ancestors` wins over
 * `X-Frame-Options`, as in browsers. `DENY` and `SAMEORIGIN` block, since the presentation
 * server never shares the origin of a remote page.
 */
export function embeddingFromHeaders(headers: HeaderSource, pageUrl: string, embedderOrigin = ""): Omit<PageEmbedding, "url" | "httpStatus"> {
  const policies = header(headers, "content-security-policy").split(",");
  for (const policy of policies) {
    const directive = policy.split(";").map((d) => d.trim()).find((d) => /^frame-ancestors(\s|$)/i.test(d));
    if (!directive) continue;
    const sources = directive.split(/\s+/).slice(1);
    const allowed = sources.some((s) => sourceAllows(s, embedderOrigin)
      || (s.toLowerCase() === "'self'" && !!embedderOrigin && originOf(pageUrl) === embedderOrigin));
    return allowed ? { status: "embeddable", reason: "" } : { status: "blocked", reason: `Content-Security-Policy ${directive}` };
  }
  const frameOptions = header(headers, "x-frame-options").trim().toUpperCase();
  if (frameOptions.startsWith("DENY")) return { status: "blocked", reason: "X-Frame-Options DENY" };
  if (frameOptions.startsWith("SAMEORIGIN") && originOf(pageUrl) !== embedderOrigin) return { status: "blocked", reason: "X-Frame-Options SAMEORIGIN" };
  return { status: "embeddable", reason: "" };
}

/** Options of {@link checkPageEmbedding}. */
export interface CheckPageOptions {
  /** Deadline of the whole request, in milliseconds. Defaults to 4000. */
  timeoutMs?: number;
  /** Origin that will embed the page. Defaults to the local presentation server. */
  embedderOrigin?: string;
  /** Replaces the global fetch, for tests. */
  fetch?: typeof fetch;
}

/**
 * Requests a remote page and reports whether it can be embedded. Network errors, HTTP errors
 * and the deadline become `unreachable`, so a machine without network never fails the doctor.
 *
 * Doctor use: `const r = await checkPageEmbedding(url)`; `blocked` becomes the warning
 * `page-blocks-embedding` and `unreachable` the warning `page-unreachable`, both with `r.reason`.
 */
export async function checkPageEmbedding(url: string, options: CheckPageOptions = {}): Promise<PageEmbedding> {
  const address = url.startsWith("//") ? `https:${url}` : url;
  if (!/^https?:\/\//i.test(address)) return { url, status: "unreachable", reason: "Not an http(s) address" };
  const request = options.fetch ?? fetch;
  try {
    const response = await request(address, {
      method: "GET",
      redirect: "follow",
      signal: AbortSignal.timeout(options.timeoutMs ?? 4000),
      headers: { accept: "text/html,*/*;q=0.8", "user-agent": "Mozilla/5.0 (compatible; Slidesfy page check)" },
    });
    // Only the headers matter: release the body without reading it.
    void response.body?.cancel().catch(() => {});
    if (response.status >= 400) return { url, status: "unreachable", reason: `HTTP ${response.status}`, httpStatus: response.status };
    const decision = embeddingFromHeaders(response.headers, response.url || address, options.embedderOrigin ?? "http://localhost:4321");
    return { url, ...decision, httpStatus: response.status };
  } catch (cause) {
    const name = (cause as Error)?.name;
    const reason = name === "TimeoutError" || name === "AbortError" ? `No answer in ${options.timeoutMs ?? 4000} ms` : "Network error";
    return { url, status: "unreachable", reason };
  }
}
