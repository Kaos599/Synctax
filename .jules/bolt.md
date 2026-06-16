
## 2024-06-16 - Parallelizing CLI Validations
**Learning:** When validating a large collection of CLI tools (e.g. MCPs or agents via `commandExistsOnPath`), checking them sequentially creates an O(n) delay bottleneck.
**Action:** Use `Promise.all` to parallelize I/O checks. However, to avoid interleaving UI log outputs in the terminal or causing race conditions for status variables like `healthy`, ensure that you buffer errors during execution and flush them synchronously over a sequential loop.
