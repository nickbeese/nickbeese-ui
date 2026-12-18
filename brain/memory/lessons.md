# Lessons

What worked and what didn't, learned from real work. Short, dated, specific.

- 2026-12-18 Build check: the demo's hero display type overflows by 54px at 320px wide. Display sizes need `clamp()` or a smaller mobile size (see gaps).
- 2026-12-09 shadcn only maps CSS variables it recognises as colours; registry themes must ship literal values, not `var()` aliases.
