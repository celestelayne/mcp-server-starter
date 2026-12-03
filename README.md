# MCP Server Starter

A TypeScript starter for a local Model Context Protocol (MCP) server. It uses the official MCP TypeScript SDK v2 and stdio, so an MCP client launches it as a child process. The example `greet` tool validates its input with Zod and needs no credentials or external services.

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

Open the URL printed by the Inspector, select **Connect**, and list tools in the **Tools** tab. Choose `greet` and set `name` to `Ada`. The response is `Hello, Ada!`.

You can also call the tool without the browser:

```sh
npx @modelcontextprotocol/inspector --cli node dist/index.js \
  --method tools/call --tool-name greet --tool-arg name=Ada
```

See the [MCP Inspector documentation](https://github.com/modelcontextprotocol/inspector) for current runtime requirements and options.

## Project layout

```text
src/
  index.ts       Launches the server over stdio
  server.ts      Creates the server and registers primitives
  tools/         Callable operations such as greet
  resources/     Data exposed to clients by URI
  prompts/       Reusable prompt templates
tests/
  stdio.test.ts  Exercises the compiled server through an MCP client
```

To add a primitive, put its definition in the matching folder and register it from `src/server.ts`. Use `src/tools/greet.ts` as the pattern for tool registration and input validation. Reserve stdout for MCP messages and send diagnostics to stderr.

## Use as a GitHub template

Select **Use this template** on the GitHub repository and create a new repository. Update the package and server names in `package.json` and `src/server.ts`. Replace the greeting example with your own primitives and update the smoke test.

## Checks

GitHub Actions runs the same checks on pushes to `main` and pull requests:

```sh
pnpm format:check
pnpm typecheck
pnpm test
```

Use `pnpm format` to apply formatting and `pnpm build` to compile without running tests.
