## 2024-07-04 - [Parallelize Independent Operations]
**Learning:** Sequential async operations (like checking `commandExistsOnPath` in a `for...of` loop) on a large list of elements (e.g., resources/MCPs) is a common pattern that causes unexpected bottlenecks due to network/IO waits stacking up.
**Action:** When validating a collection of independent resources where every item must be verified and there's no early-exit logic, wrap the validation logic per item in an `async` mapper and use `Promise.all` to fetch/verify concurrently.
