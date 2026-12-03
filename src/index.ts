#!/usr/bin/env node
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { createServer } from "./server.js";
import { logger } from "./utils/logger.js";

try {
  serveStdio(() => {
    logger.info("Initializing MCP server over stdio...");
    return createServer();
  });
} catch (error) {
  logger.error("Failed to start the MCP server:", error);
  process.exitCode = 1;
}
