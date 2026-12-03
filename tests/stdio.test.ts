import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";
import { expect, test } from "vitest";

test("discovers and calls greet over stdio with validated input", async () => {
  const client = new Client({ name: "starter-smoke-test", version: "0.1.0" });
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [fileURLToPath(new URL("../dist/index.js", import.meta.url))],
  });

  try {
    await client.connect(transport);
    const { tools } = await client.listTools();
    expect(tools.map(({ name }) => name)).toEqual(["greet"]);

    const greeting = await client.callTool({
      name: "greet",
      arguments: { name: " Ada " },
    });
    expect(greeting.content).toEqual([{ type: "text", text: "Hello, Ada!" }]);
    expect(greeting.isError).not.toBe(true);

    const invalidGreeting = await client.callTool({
      name: "greet",
      arguments: { name: " " },
    });
    expect(invalidGreeting.isError).toBe(true);
  } finally {
    await client.close();
  }
});
