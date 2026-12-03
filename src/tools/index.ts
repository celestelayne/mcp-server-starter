import type { McpServer } from "@modelcontextprotocol/server";
import { registerCheckTargetStatusTool } from "./check-target-status.js";
import { registerGreetTool } from "./greet.js";

export function registerTools(server: McpServer): void {
  registerGreetTool(server);
  registerCheckTargetStatusTool(server);
}
