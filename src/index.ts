import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { createServer } from "./server.js";

try {
  await serveStdio(createServer);
} catch (error) {
  console.error("Failed to start the MCP server:", error);
  process.exitCode = 1;
}
