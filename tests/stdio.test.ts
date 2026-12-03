import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";
import { expect, test } from "vitest";

test("discovers and calls the example tools over stdio", async () => {
  const client = new Client({ name: "starter-smoke-test", version: "0.1.0" });
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [fileURLToPath(new URL("../dist/index.js", import.meta.url))],
  });

  try {
    await client.connect(transport);
    const { tools } = await client.listTools();
    expect(tools.map(({ name }) => name).sort()).toEqual([
      "check_target_status",
      "greet",
    ]);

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

    const status = await client.callTool({
      name: "check_target_status",
      arguments: { target: " example-service " },
    });
    expect(status.isError).not.toBe(true);
    expect(status.content).toEqual([
      {
        type: "text",
        text: JSON.stringify(
          { target: "example-service", healthy: true },
          null,
          2,
        ),
      },
    ]);

    const invalidStatus = await client.callTool({
      name: "check_target_status",
      arguments: { target: " " },
    });
    expect(invalidStatus.isError).toBe(true);
  } finally {
    await client.close();
  }
});
