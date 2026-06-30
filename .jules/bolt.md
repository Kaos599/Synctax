## 2025-02-18 - [Parallel UI Event Interleaving]
**Learning:** When parallelizing operations that log to the custom UI module (e.g. `ui.error()`), the terminal output will interleave if invoked concurrently within `Promise.all`.
**Action:** Buffer errors/logs locally during the map step, return them, and loop through the result synchronously afterwards to preserve CLI determinism and readability.
