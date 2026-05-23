## 2024-05-24 - Array Iteration Optimization
**Learning:** Multiple `.filter().length` passes over the same array to collect totals/stats is an O(n * m) anti-pattern (n = array length, m = number of filters).
**Action:** Consolidate multiple passes over arrays into a single O(n) `.reduce()` when aggregating totals by status/type.
