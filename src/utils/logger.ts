// Reserve stdout for MCP messages and write diagnostics to stderr.

export const logger = {
  info: (msg: string, meta?: unknown) => {
    const message = `[INFO] ${msg}`;
    if (meta === undefined) {
      console.error(message);
      return;
    }
    console.error("%s", message, meta);
  },
  error: (msg: string, err?: unknown) => {
    console.error(
      `[ERROR] ${msg}`,
      err instanceof Error ? err.stack : (err ?? ""),
    );
  },
};
