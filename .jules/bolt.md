## 2025-02-26 - Reduce Array Allocations
**Learning:** Multiple array passes via `.filter().length` for tallying statistics scales O(N * M) and triggers unnecessary GC pressure by creating M throw-away arrays.
**Action:** Replace multiple statistical count filters with a single-pass `.reduce()` to collapse iterations to O(N) and minimize array allocations.
