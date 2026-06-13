## 2025-03-01 - O(N) Verifications in Tests
**Learning:** When verifying the removal of redundant array iterations (like multiple `.filter` calls) in TDD, using `vi.spyOn(Array.prototype, 'filter')` to assert the number of invocations has decreased is an effective way to prove O(N) optimizations without relying on potentially brittle time-based benchmarks.
**Action:** Use method spying (e.g., `vi.spyOn(Array.prototype, 'method')`) in temporary verification tests to definitively prove that iteration bottlenecks have been eliminated.
