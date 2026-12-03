# AGENTS.md

## Project structure

- Keep stdio startup in `src/index.ts` and server composition in `src/server.ts`.
- Organize MCP definitions under `src/tools/`, `src/resources/`, and `src/prompts/`. Keep each definition and its registration together.
- Call each tool's registration function from `registerTools` in `src/tools/index.ts`.
- Use the official MCP SDK and Zod at the protocol boundary. Prefer small, focused TypeScript functions.
- Reserve stdout for the stdio protocol. Write diagnostics to stderr.
- Keep the starter generic. Put app-specific data, credentials, and workflows in the generated project.

## Verification

- Use the pnpm version pinned in `package.json`.
- Run `pnpm format:check`, `pnpm typecheck`, and `pnpm test` before handing off changes.
- Keep `pnpm-lock.yaml` in sync with dependency changes.
- When adding or changing a primitive, update its MCP client coverage as appropriate. See `tests/stdio.test.ts` for an example.
