import type { McpServer } from "@modelcontextprotocol/server";

const statusGuide = [
  "# Status guide",
  "",
  "- `target` identifies the service or resource being checked.",
  "- `healthy` is the health flag returned by the status adapter.",
  "- The starter uses stubbed data. A result of `healthy: true` does not confirm live health.",
].join("\n");

export function registerStatusGuideResource(server: McpServer): void {
  server.registerResource(
    "status-guide",
    "status://guide",
    {
      title: "Status guide",
      description: "How to interpret the example status tool's result.",
      mimeType: "text/markdown",
    },
    (uri) => ({
      contents: [
        { uri: uri.href, mimeType: "text/markdown", text: statusGuide },
      ],
    }),
  );
}
