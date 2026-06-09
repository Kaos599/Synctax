## 2024-05-15 - Parallelizing Terminal Logs Buffer

**Learning:** When parallelizing independent operations with `Promise.all()` (like verifying existence of MCP commands via `commandExistsOnPath`), UI logs and terminal spinners shouldn't be executed concurrently inside the map callback. Doing so leads to interleaved console output and mangled UI events.
**Action:** Buffer all output and errors (like issues per MCP) inside the map callback, returning them as arrays. Then iterate over the resolved values synchronously in a subsequent `for` loop to safely emit `ui.error()` and update the application state sequentially.
