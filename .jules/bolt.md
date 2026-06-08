## 2024-05-15 - Bolt Rules
**Learning:** Promise.any combined with .map(async) triggers all async operations eagerly, nullifying early-exit performance gains for I/O operations and risking EMFILE errors.
**Action:** Always use sequential `for...of` loops for short-circuiting I/O searches to achieve true O(1) performance.
