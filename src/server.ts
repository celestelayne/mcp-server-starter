import { McpServer } from "@modelcontextprotocol/server";
import { registerSummarizeTargetStatusPrompt } from "./prompts/summarize-target-status.js";
import { registerStatusGuideResource } from "./resources/status-guide.js";
import { registerTools } from "./tools/index.js";

export function createServer(): McpServer {
  const server = new McpServer({
    name: "mcp-server-starter",
    version: "0.1.0",
  });

  registerTools(server);
  registerStatusGuideResource(server);
  registerSummarizeTargetStatusPrompt(server);
  return server;
}
