## 2024-06-17 - Validate Command MCP Parallelization
**Learning:** `validateCommand` in `src/commands/validate.ts` verifies MCP commands sequentially using `for...of`, causing O(n) delay bottleneck on I/O.
**Action:** Refactor it to use `Promise.all` for parallel resolution, but make sure to buffer any terminal UI updates or state changes to avoid UI racing.
