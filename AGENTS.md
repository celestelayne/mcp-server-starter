# AGENTS.md

## Project structure

- Keep stdio startup in `src/index.ts` and server composition in `src/server.ts`.
- Organize MCP definitions under `src/tools/`, `src/resources/`, and `src/prompts/`. Keep each definition and its registration together.
- Call each tool's registration function from `registerTools` in `src/tools/index.ts`.
- Use the official MCP SDK and Zod at the protocol boundary. Prefer small, focused TypeScript functions.
- Reserve stdout for the stdio protocol. Write diagnostics to stderr.

## Scope and safety

- Keep starter examples generic and self-contained. Put app-specific data and workflows in the generated project. Ask before adding a dependency, account, hosted service, or live external API.
- Do not read `.env` files or expose secrets.
- Keep implementation within the approved scope. Get approval before starting a future phase.
- If a change would alter an existing MCP capability's behavior, identify the impact and get approval first.
- Do not weaken a test solely to make it pass.

## Verification

- Use the pnpm version pinned in `package.json`.
- Run `pnpm format:check`, `pnpm typecheck`, and `pnpm test` before handing off changes. Report the actual results and explain any skipped checks.
- Keep `pnpm-lock.yaml` in sync with dependency changes.
- When adding or changing a tool, resource, or prompt, verify that an MCP client can discover and use it over stdio. Cover relevant edge cases such as blank arguments or unknown resource URIs.
- Use the smoke test in `tests/stdio.test.ts` to check for regressions in the existing examples.

## Learned rules

Add a rule here only after the same correction comes up twice. Use `YYYY-MM-DD — rule` and record the specific behavior to prevent.
