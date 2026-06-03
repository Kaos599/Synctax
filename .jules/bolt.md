## 2024-06-03 - I/O bottlenecks in config checks
**Learning:** Checking filesystem status (`fs.access`) across many configuration entries sequentially using `for...of` creates a measurable O(n) delay bottleneck in CLI tools during commands like `synctax validate`.
**Action:** When validating a collection of independent resources where every item must be verified (e.g., checking multiple CLI tools with `commandExistsOnPath`), parallelize the checks using `Promise.all` while carefully buffering logs/errors to ensure deterministic terminal output and avoid early-exit caveats.
