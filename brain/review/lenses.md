# The five critique lenses

The reviewer runs each lens as its own pass, so they don't blur together. Every finding names its lens, its source, a severity (see `rubric.md`), the evidence, and a fix.

## 1. Usability: can someone finish the task without thinking?
Walk the task as the person in the brief. Check NN/g's 10 heuristics:
1. Visibility of system status
2. Match between the system and the real world
3. User control and freedom
4. Consistency and standards
5. Error prevention
6. Recognition rather than recall
7. Flexibility and efficiency of use
8. Aesthetic and minimalist design
9. Help people recognise, diagnose and recover from errors
10. Help and documentation
Also: is there one obvious next step (INT-10)? Are all states designed (P3)?

## 2. Accessibility: does it work for everyone?
Start from the script results (`audit-page`, `lint-source`), then do what scripts can't:
- The manual pass in `rules/a11y.md` (keyboard, zoom, theme, motion, headings).
- Reading order and names: does the page make sense as a list of headings, links and buttons?
- Cognitive load: is any step asking people to remember, calculate or decode?
- Cite WCAG 2.2 success criteria by number.

## 3. Art direction: is it unmistakably Nick's?
- Hierarchy: what do you see first, second, third? Is that the right order? (LT-01)
- Rhythm and grid: consistent spacing, few alignment lines, an editorial structure (LT-05 to LT-08).
- Colour budget: one loud thing per view (P7, COL-03).
- Type: the right family for each job, the scale respected, display type that survives 320px.
- Taste: would it sit comfortably next to the references in `taste/references.md`? Does it drift toward anything in `taste/anti-references.md`? Name which.
- Finish: the details that separate premium from template (optical alignment, consistent radii, icon sizes, tabular figures).

## 4. Copy: is every word doing a job?
- Voice test from `rules/content.md`: plain for tasks and problems, an edge only for browsing, waiting and empty states. No jokes in errors.
- Buttons are verbs, headings front-loaded, sentence case, no filler (CT-01 to CT-10).
- Errors say what happened and how to fix it.
- Any placeholder copy left?

## 5. Restraint: what can be removed?
Dieter Rams: as little design as possible. For every element, ask what breaks if it goes. Look for: duplicate actions, decorative elements without a job, extra colours, borders and dividers doing what spacing could, copy that repeats the heading. Suggest specific cuts.

## Output format

```
## Review: <what was reviewed>
Mode: <Loud | Dense | Sketch>   Script checks: <pass/fail summary>
Gate: PASS | FAIL (<n> blockers)

| # | Lens | Severity | Finding | Evidence / source | Fix |
|---|------|----------|---------|-------------------|-----|

Scores (rubric.md): Usability x/5, Accessibility x/5, Art direction x/5, Copy x/5, Restraint x/5
Top 3 fixes, in order:
What's working (keep it):
```
