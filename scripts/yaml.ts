/** Escreve um objeto simples como frontmatter YAML: textos, números, listas de textos e listas de objetos. */
const texto = (v: unknown) => JSON.stringify(String(v));

export function emYaml(campos: Record<string, unknown>): string {
  const linhas: string[] = [];
  for (const [chave, valor] of Object.entries(campos)) {
    if (valor === undefined || valor === null || valor === "") continue;
    if (Array.isArray(valor)) {
      linhas.push(`${chave}:`);
      for (const item of valor) {
        if (item && typeof item === "object") {
          const pares = Object.entries(item as Record<string, unknown>);
          pares.forEach(([k, v], i) => linhas.push(`${i === 0 ? "  - " : "    "}${k}: ${texto(v)}`));
        } else linhas.push(`  - ${texto(item)}`);
      }
    } else if (typeof valor === "number") linhas.push(`${chave}: ${valor}`);
    else if (String(valor).includes("\n")) linhas.push(`${chave}: |`, ...String(valor).split("\n").map((l) => `  ${l}`));
    else linhas.push(`${chave}: ${texto(valor)}`);
  }
  return linhas.join("\n");
}

/** Monta um bloco de slide: frontmatter entre linhas `---` e o corpo em Markdown, quando houver. */
export const bloco = (campos: Record<string, unknown>, corpo = "") => `---\n${emYaml(campos)}\n---\n${corpo ? `\n${corpo}\n` : ""}`;
