## 2024-05-18 - Parallelized MCP Validation

**Learning:** When dealing with terminal output formatting (like `ui.error()`) within functions mapped to `Promise.all` in this CLI architecture, directly invoking side effects inside the mapping functions destroys output determinism. Since multiple promises resolve out of order, the terminal prints logs unpredictably, which breaks user expectations.

**Action:** Accumulate logging contexts/errors in a structured array returned by the async tasks mapped within `Promise.all`. After resolution, iterate over the ordered array result synchronously to perform terminal side-effects sequentially.
