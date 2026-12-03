import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";
import { expect, test } from "vitest";

test("discovers and uses the example MCP capabilities over stdio", async () => {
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

    const { resources } = await client.listResources();
    expect(resources.map(({ uri }) => uri)).toContain("status://guide");

    const guide = await client.readResource({ uri: "status://guide" });
    expect(guide.contents).toEqual([
      {
        uri: "status://guide",
        mimeType: "text/markdown",
        text: expect.stringContaining("The starter uses stubbed data."),
      },
    ]);

    const { prompts } = await client.listPrompts();
    expect(prompts.map(({ name }) => name)).toContain(
      "summarize_target_status",
    );

    const prompt = await client.getPrompt({
      name: "summarize_target_status",
      arguments: { target: " example-service " },
    });
    expect(prompt.messages).toEqual([
      {
        role: "user",
        content: {
          type: "text",
          text: expect.stringContaining(
            'Call check_target_status for "example-service"',
          ),
        },
      },
    ]);

    await expect(
      client.getPrompt({
        name: "summarize_target_status",
        arguments: { target: " " },
      }),
    ).rejects.toThrow();
  } finally {
    await client.close();
  }
});
