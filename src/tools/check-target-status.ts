import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import { fetchStatusData } from "../adapters/status.js";
import { logger } from "../utils/logger.js";

export function registerCheckTargetStatusTool(server: McpServer): void {
  server.registerTool(
    "check_target_status",
    {
      description:
        "Check the operational status of a target service or resource.",
      inputSchema: z.object({
        target: z.string().trim().min(1).describe("Name or ID of the target."),
      }),
      annotations: { readOnlyHint: true },
    },
    async ({ target }) => {
      try {
        const status = await fetchStatusData(target);
        return {
          content: [{ type: "text", text: JSON.stringify(status, null, 2) }],
        };
      } catch (error) {
        logger.error("Tool check_target_status failed", { target, error });
        return {
          isError: true,
          content: [{ type: "text", text: "Failed to check target status." }],
        };
      }
    },
  );
}
