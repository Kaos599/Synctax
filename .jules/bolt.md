## 2024-06-10 - O(4N) array iteration to O(N) reduce
**Learning:** In `src/backup/archive.ts`, `writeBackupBundle` previously used four separate `.filter().length` calls to compute counts for `success`, `partial`, `skipped`, and `failed`. This resulted in O(4N) time complexity where an O(N) `.reduce()` could easily aggregate them in a single pass.
**Action:** Always prefer a single `.reduce()` or `for...of` loop when multiple aggregate counts are needed from the same array, as it fundamentally reduces time complexity and avoids unnecessary iteration overhead.
