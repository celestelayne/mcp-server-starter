import { McpServer } from "@modelcontextprotocol/server";
import { registerTools } from "./tools/index.js";

export function createServer(): McpServer {
  const server = new McpServer({
    name: "mcp-server-starter",
    version: "0.1.0",
  });

  registerTools(server);
  return server;
}
