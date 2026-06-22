
## 2024-06-22 - Parallelizing UI-emitting operations in Synctax
**Learning:** Parallelizing operations that emit console logs directly (like terminal output during validation) requires care to prevent interleaved output. While `Promise.all` inherently preserves array order, errors or logs emitted *during* the execution of the mapped functions will be interleaved asynchronously. We must buffer the errors locally during execution and loop synchronously over the resulting array of buffered arrays to log them in strict deterministic order.
**Action:** When using `Promise.all` with mapping over tasks that might fail or emit output, ensure to always return the logs/errors as an array from the promise, and iterate over them sequentially *after* `Promise.all` resolves.
