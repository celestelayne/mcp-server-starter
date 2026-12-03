import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

export function registerGreetTool(server: McpServer): void {
  server.registerTool(
    "greet",
    {
      description: "Greet a person by name.",
      inputSchema: z.object({
        name: z.string().trim().min(1).max(80).describe("The person's name."),
      }),
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    ({ name }) => ({
      content: [{ type: "text", text: `Hello, ${name}!` }],
    }),
  );
}
