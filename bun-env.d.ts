/**
 * Module declarations for the text imports used by Bun.
 * Markdown files enter the binary with `with { type: "text" }` and reach the
 * code as strings. TypeScript needs this declaration to accept the import.
 */
declare module "*.md" {
  const content: string;
  export default content;
}

// Assets bundled by Bun: stylesheets of the web app and themes, and brand files embedded with `with { type: "file" }`.
declare module "*.css";
declare module "*.html" {
  const page: import("bun").HTMLBundle;
  export default page;
}
declare module "*.woff2" {
  const path: string;
  export default path;
}
declare module "*.png" {
  const path: string;
  export default path;
}
