# Gaps

Questions the brain couldn't answer and missing pieces. This is the roadmap. Newest first.

- [ ] **Caps labels.** `font-label-caps` is uppercase here, but Nick chose sentence-case section labels in Honeycomb Hills (2026-12-20). Ask whether that applies everywhere.
- [ ] **Toast style.** Toasts here are white with a dark outline. Nick replaced that look with soft green and soft red in Honeycomb Hills (2026-12-25), which needs new tokens.
- [ ] **Save bar for pages.** INT-15 covers panels with `DialogFooter`; there is no component for a long page yet.
- [ ] **Pricing pattern.** No `patterns/pricing.md`. Should require: the exact saving (computed, not "up to"), the yearly total in both billing modes, trial terms next to the button, and price changes announced in a live region. (Eval 09, 2026-12-18)
- [ ] **`--primary` flips to cream in dark mode.** Any primary button or badge on pop-yellow then breaks BRAND-01. Pin content on yellow to ink, and teach lint to catch `--primary` inside yellow fills. (Eval 09)
- [ ] **Lint misses hex inside token overrides.** SYS-01 skips lines that set a custom property, so `.hero{--primary:#111010}` passes. Only allow literals in the token files. (Eval 09)
- [ ] **Always-light bands.** Aqua stays aqua in dark mode, so controls on it need fixed on-brand tokens (or a sanctioned `.theme-light` scope). (Eval 09)
- [ ] **Focus ring on electric blue.** White inner + ink outer works in both themes; write it into A11Y-04. (Eval 09)
- [x] **Segmented control / billing toggle** is not in the registry; it was hand-built. The rule now exists (A11Y-12); the component should ship with it. (Eval 09) Added as `segmented`, 28 December 2026.
- [ ] **Comparison tables on phones.** Add stacking or a sticky first column to `patterns/filter-and-tables.md`. (Eval 09)
- [ ] **P7 vs Loud mode.** "One loud thing per view" and "aqua band plus one or two loud bands" disagree on whether a loud card counts. (Eval 09)
- [ ] **Stub links in prototypes.** No rule; say they must point somewhere or be marked `(assumed)`. (Eval 09)
- [ ] **Sequential and diverging chart ramps.** Only categorical series, ink and muted exist. Needed for heatmaps (e.g. a habit calendar) and above/below-target charts.
- [ ] **Dashboard filters.** No date-range picker or filter bar yet (GOV.UK and the data-viz skill have the behaviour to copy).
- [ ] **Chart loading and error states.** Blocks have empty states but no skeleton or "couldn't load" pattern yet.
- [ ] **Dense on popovers.** Select and menu content render in `<body>`, so they are Dense only when `dense` is on `<html>`.
- [x] ~~Dense tokens~~, ~~success and warning tokens~~, ~~data-viz palette tokens~~: added 18 December 2026 (dashboard foundations).

- [ ] **Responsive display type.** Demo hero now uses `clamp()` and passes at 320px, but there are no `clamp()`-based display tokens yet.
- [x] **Menu and select highlight is a 2px inset ring.** A11Y-04 asks for 3px. Decide: thicken to 3px, or document as an exception. Settled 28 December 2026: A11Y-04 is now 2px.
- [ ] **Component docs.** None of the 18 components has a page in the `patterns/component-doc-template.md` format yet.
- [ ] **Exemplars.** Only the v0.9 style sheet so far.
- [ ] **Band separation in dark.** No rule sets a minimum luminance step between adjacent bands or tones in dark mode (showcase review, 2026-12-18). Proposal: >= 1.2:1 or a hairline, checked by brain:tokens.
- [ ] **Showcase: screen strips and callout tags.** The deck's numbered screen strips ("14 → 6 screens" with delete/combine tags) and before/after phone pairs aren't components yet.
- [x] **Segmented control / toggle group.** A11Y-12 describes it but there is no component, so every build hand-rolls one (and got the tick size wrong in the Honeycomb Hills prototype, 2026-12-20). Add a `segmented` registry item using BRAND-07 sizing. Added as `segmented`, 28 December 2026.
