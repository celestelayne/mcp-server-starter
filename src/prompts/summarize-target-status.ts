import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

export function registerSummarizeTargetStatusPrompt(server: McpServer): void {
  server.registerPrompt(
    "summarize_target_status",
    {
      title: "Summarize target status",
      description: "Ask the model to check a target and summarize its status.",
      argsSchema: z.object({
        target: z.string().trim().min(1).describe("Name or ID of the target."),
      }),
    },
    ({ target }) => ({
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `Call check_target_status for ${JSON.stringify(target)} and summarize the result in one sentence. Mention that the starter uses stubbed data, so the result does not confirm live health.`,
          },
        },
      ],
    }),
  );
}
