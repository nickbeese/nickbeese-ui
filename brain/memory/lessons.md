# Lessons

What worked and what didn't, learned from real work. Short, dated, specific.

- 2026-12-18 Eval 09 (pricing): scripts catch structure (reflow, contrast, targets) but not honesty. Only the reviewer caught "Save up to 20%" when the real saving was 16.7%. Keep the reviewer separate and keep the brief's success line testable.
- 2026-12-18 Eval 09: green scripts didn't mean done. Round 2 passed lint and audit but still had two severity 4 findings. Three rounds were needed; the gate worked as designed.
- 2026-12-18 Eval 09: a dark-mode screenshot found the worst bug (cream button on neon yellow). Always look at both themes, not just the axe output.
- 2026-12-18 Build check: the demo's hero display type overflows by 54px at 320px wide. Display sizes need `clamp()` or a smaller mobile size (see gaps).
- 2026-12-09 shadcn only maps CSS variables it recognises as colours; registry themes must ship literal values, not `var()` aliases.
