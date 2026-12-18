# Gaps

Questions the brain couldn't answer and missing pieces. This is the roadmap. Newest first.

- [ ] **Pricing pattern.** No `patterns/pricing.md`. Should require: the exact saving (computed, not "up to"), the yearly total in both billing modes, trial terms next to the button, and price changes announced in a live region. (Eval 09, 2026-12-18)
- [ ] **`--primary` flips to cream in dark mode.** Any primary button or badge on pop-yellow then breaks BRAND-01. Pin content on yellow to ink, and teach lint to catch `--primary` inside yellow fills. (Eval 09)
- [ ] **Lint misses hex inside token overrides.** SYS-01 skips lines that set a custom property, so `.hero{--primary:#111010}` passes. Only allow literals in the token files. (Eval 09)
- [ ] **Always-light bands.** Aqua stays aqua in dark mode, so controls on it need fixed on-brand tokens (or a sanctioned `.theme-light` scope). (Eval 09)
- [ ] **Focus ring on electric blue.** White inner + ink outer works in both themes; write it into A11Y-04. (Eval 09)
- [ ] **Segmented control / billing toggle** is not in the registry; it was hand-built. (Eval 09)
- [ ] **Comparison tables on phones.** Add stacking or a sticky first column to `patterns/filter-and-tables.md`. (Eval 09)
- [ ] **Audit measures hidden radio inputs,** not their labels, so it reports false 13px targets. Measure the label's hit area. (Eval 09)
- [ ] **P7 vs Loud mode.** "One loud thing per view" and "aqua band plus one or two loud bands" disagree on whether a loud card counts. (Eval 09)
- [ ] **Stub links in prototypes.** No rule; say they must point somewhere or be marked `(assumed)`. (Eval 09)
- [ ] **Dense tokens.** Dense mode sizes (36px buttons, 40px inputs, 14px body) are documented in `modes/dense.md` but not yet in `tokens/tokens.json`.
- [ ] **Responsive display type.** Demo hero overflows at 320px (found by `audit-page`). Add `clamp()`-based display tokens.
- [ ] **Menu and select highlight is a 2px inset ring.** A11Y-04 asks for 3px. Decide: thicken to 3px, or document as an exception.
- [ ] **Success and warning tokens.** Only danger exists. Needed for status badges and alerts.
- [ ] **Data-viz palette tokens** (COL-06) aren't tokens yet.
- [ ] **Component docs.** None of the 18 components has a page in the `patterns/component-doc-template.md` format yet.
- [ ] **Exemplars.** Only the v0.9 style sheet so far.
