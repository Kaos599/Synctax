## 2025-03-02 - Parallelize I/O Operations with Delayed Logging
**Learning:** When refactoring sequential `for...of` loops that contain UI side-effects (like `ui.error()`) to run concurrently using `Promise.all()`, side effects can interleave in the terminal and break UI formatting.
**Action:** Always capture intermediate errors or UI logs within the parallel execution scope and then iterate sequentially through the gathered results afterwards to emit logs and state updates, preventing race conditions.
