import { McpServer } from "@modelcontextprotocol/server";
import { registerGreetTool } from "./tools/greet.js";

export function createServer(): McpServer {
  const server = new McpServer({
    name: "mcp-server-starter",
    version: "0.1.0",
  });

  registerGreetTool(server);
  return server;
}
