
## 2024-07-02 - Parallelizing Independent UI-Logged I/O checks
**Learning:** Parallelizing commands (e.g. `commandExistsOnPath`) using `Promise.all` can cause garbled terminal UI output if errors/warnings are printed simultaneously during concurrency.
**Action:** When validating a collection of independent resources where I/O checks are parallelized, ensure errors are buffered locally within the async mapping function. Iterate over the resolved buffered results sequentially after the `Promise.all` call to safely emit output to the terminal UI without race conditions.
