## 2024-06-01 - Parallelizing MCP validation safely
**Learning:** Terminal UI spinners (`ui.spinner()`) cannot run concurrently in this project because they fight for terminal control and garble output. Additionally, when parallelizing validation checks (`commandExistsOnPath`), error messages (`ui.error()`) can interleave with other output.
**Action:** When refactoring sequential `for...of` loops to `Promise.all` for performance, buffer any errors during concurrent checks and emit them synchronously afterwards to ensure clear terminal output. Keep any spinner operations purely sequential.
