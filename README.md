# MCP Server Starter

A TypeScript starter for a local Model Context Protocol (MCP) server. It uses the official MCP TypeScript SDK v2 and stdio, so an MCP client launches it as a child process. The example tools, `greet` and `check_target_status`, validate their inputs with Zod and need no credentials or external services.

## Quick start

Use Node.js 22.12 or later and pnpm 9.12.3. The pnpm version is pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm test
```

The test builds the server, launches it over stdio, and checks tool discovery, a successful call, and invalid input. To launch the built server directly, run `node dist/index.js`. It waits for an MCP client on stdin.

## Try it with MCP Inspector

Use a current Node.js 24 release for the Inspector. From the repository root, build and launch it:

```sh
pnpm build
npx @modelcontextprotocol/inspector node dist/index.js
```

Open the URL printed by the Inspector and connect to the server from the **Servers** tab.

![MCP Inspector Servers tab showing node dist/index.js connected over stdio](docs/images/inspector-connected.png)

Switch to the **Tools** tab and select `greet`. Enter `Ada` in the **name** field and select **Execute Tool**. The response is `Hello, Ada!`.

![MCP Inspector Tools tab showing the greet tool and its required name field](docs/images/inspector-greet-tool.png)

You can also call the tool without the browser:

```sh
npx @modelcontextprotocol/inspector --cli node dist/index.js \
  --method tools/call --tool-name greet --tool-arg name=Ada
```

See the [MCP Inspector documentation](https://github.com/modelcontextprotocol/inspector) for current runtime requirements and options.

## Project layout

```text
src/
  index.ts       # Entry point: boots stdio transport
  server.ts      # Server factory: registers all capabilities
  tools/         # Callable operations such as greet
    index.ts     # Registers all tools
    greet.ts     # Example tool with its schema and handler
    check-target-status.ts # Example tool that calls an adapter
  resources/     # Data exposed to clients by URI
  prompts/       # Reusable prompt templates
  adapters/      # API, database, and filesystem access
    status.ts    # Example adapter with a stubbed response
tests/
  stdio.test.ts  Exercises the compiled server through an MCP client
```

To add a tool, follow `src/tools/greet.ts` and keep the schema and handler in the tool's own file. Export its registration function and call it from `registerTools` in `src/tools/index.ts`. The server factory calls `registerTools` when it creates the server.

Place resource and prompt definitions in their matching folders and wire them into `src/server.ts`. Reserve stdout for MCP messages and send diagnostics to stderr.

Try `check_target_status` in Inspector with a target such as `example-service`. It calls `fetchStatusData` in `src/adapters/status.ts`, which returns a stubbed `healthy: true` result. The tool writes adapter errors to stderr and returns a short error message to the client.

## Use as a GitHub template

Select **Use this template** on the GitHub repository and create a new repository. Update the package and server names in `package.json` and `src/server.ts`. Replace the example tools with your own primitives and update the smoke test.

## Checks

GitHub Actions runs the same checks on pushes to `main` and pull requests:

```sh
pnpm format:check
pnpm typecheck
pnpm test
```

Use `pnpm format` to apply formatting and `pnpm build` to compile without running tests.
