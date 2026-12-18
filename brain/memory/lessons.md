# Lessons

What worked and what didn't, learned from real work. Short, dated, specific.

- 2026-12-18 Nick: white cards need a light grey ground (as in his portfolio deck) for elevation and hierarchy. The Margin page had white cards on white. Now LT-12 plus an audit check that fails any rounded panel with the same fill as what it sits on.
- 2026-12-18 Nick on the Margin pricing page (on iPhone): "The toggle is a mess, active state not obvious at all." It passed because the scripts only checked text contrast in the default state, the reviewer rated the cramped Yearly option severity 2, and I didn't fix it. Now A11Y-12 plus an audit check that selects every option at phone widths, and a gate that severity 2 issues on the main control must be fixed.
- 2026-12-18 Nick: white hero, not aqua, for the pricing page. A full aqua band behind controls made the selected state harder to show.
- 2026-12-18 Eval 09 (pricing): scripts catch structure (reflow, contrast, targets) but not honesty. Only the reviewer caught "Save up to 20%" when the real saving was 16.7%. Keep the reviewer separate and keep the brief's success line testable.
- 2026-12-18 Eval 09: green scripts didn't mean done. Round 2 passed lint and audit but still had two severity 4 findings. Three rounds were needed; the gate worked as designed.
- 2026-12-18 Eval 09: a dark-mode screenshot found the worst bug (cream button on neon yellow). Always look at both themes, not just the axe output.
- 2026-12-18 Build check: the demo's hero display type overflows by 54px at 320px wide. Display sizes need `clamp()` or a smaller mobile size (see gaps).
- 2026-12-09 shadcn only maps CSS variables it recognises as colours; registry themes must ship literal values, not `var()` aliases.
