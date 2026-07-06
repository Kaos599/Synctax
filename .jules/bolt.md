## 2026-07-06 - [Parallelize MCP path checks]
**Learning:** Checking for file existence synchronously (even if `Promise.all` is partially used) can result in an unexpected O(N) scaling delay if iterating over many elements sequentially. Using `Promise.all` appropriately allows path checking on disk to run in parallel, avoiding bottlenecks.
**Action:** Always verify if independent I/O checks can be wrapped in `Promise.all`, but be sure to iterate the results correctly afterward to maintain terminal order.
