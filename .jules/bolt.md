
## 2024-05-18 - Parallelizing UI-logged I/O operations
**Learning:** When parallelizing operations that perform validation and emit UI logs (`ui.error()`), using `Promise.all` can cause garbled or interleaved terminal output if errors are emitted inside the concurrent closures. In addition, updating global boolean states like `healthy` inside the mapping function can result in race conditions.
**Action:** When converting sequential `for...of` loops to `Promise.all` mappings for I/O operations, buffer any errors and result states inside the map function and return them as an array. After the `Promise.all` resolves, iterate synchronously over the results to emit the buffered UI logs and safely update the global boolean state.
