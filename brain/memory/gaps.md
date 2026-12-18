# Gaps

Questions the brain couldn't answer and missing pieces. This is the roadmap. Newest first.

- [ ] **Sequential and diverging chart ramps.** Only categorical series, ink and muted exist. Needed for heatmaps (e.g. a habit calendar) and above/below-target charts.
- [ ] **Dashboard filters.** No date-range picker or filter bar yet (GOV.UK and the data-viz skill have the behaviour to copy).
- [ ] **Chart loading and error states.** Blocks have empty states but no skeleton or "couldn't load" pattern yet.
- [ ] **Dense on popovers.** Select and menu content render in `<body>`, so they are Dense only when `dense` is on `<html>`.
- [x] ~~Dense tokens~~, ~~success and warning tokens~~, ~~data-viz palette tokens~~: added 18 December 2026 (dashboard foundations).

- [ ] **Responsive display type.** Demo hero now uses `clamp()` and passes at 320px, but there are no `clamp()`-based display tokens yet.
- [ ] **Menu and select highlight is a 2px inset ring.** A11Y-04 asks for 3px. Decide: thicken to 3px, or document as an exception.
- [ ] **Component docs.** None of the 18 components has a page in the `patterns/component-doc-template.md` format yet.
- [ ] **Exemplars.** Only the v0.9 style sheet so far.
