/** Prints the JSON Schema of slidesfy.json, for agents and editors that validate the project file. */
import { construirSchema } from "../../slides/schema.ts";
import type { Command } from "../registry.ts";

export const schemaCommand: Command = {
  name: "schema",
  description: "Print the JSON Schema of slidesfy.json, with every layout and field of every theme.",
  examples: ["slidesfy schema", "slidesfy schema > slidesfy.schema.json"],
  run: () => {
    const data = construirSchema();
    return { data, text: JSON.stringify(data, null, 2) };
  },
};
