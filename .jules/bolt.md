
## 2023-10-27 - Buffer UI Terminal Output when Parallelizing
**Learning:** Parallelizing validation logic (like iterating over multiple objects and running `await commandExistsOnPath`) requires buffering UI/terminal logs. Using `Promise.all` inside mapped async callbacks alongside direct terminal writes like `ui.error()` causes garbled/interleaved terminal output.
**Action:** When replacing sequential `for...of` loops with parallel `Promise.all(array.map(async ...))` execution, collect any error state and messages into an array inside the map's return value. After the `Promise.all` resolves, iterate synchronously to emit terminal logs (`ui.error`) and update global state variables like `healthy = false`.
