# Evals

Ten fixed briefs that represent Nick's work. Run them whenever the brain changes, and keep a change only if the scores rise. This stops the brain from growing without getting better.

## How to run

1. For each brief in `briefs/`, ask Claude to build it with the `nickbeese-design-system` skill, as a single HTML artifact.
2. Save each output as `evals/runs/<date>-<brain version>/<brief>.html`.
3. Run the scripts on each: `npm run brain:lint -- <file>` and `npm run brain:audit -- <file>` (add `--dense` for Dense briefs).
4. Run the reviewer (`nickbeese-design-review`) on each, blind to which brain version made it.
5. Record scores in `results.md`: script errors, gate pass/fail, and the five lens scores.
6. Optional baseline: run the same briefs with no skill, to see what the brain adds.

A brain change is kept when the average lens score rises and script errors don't. Small gains within one point on a single run are noise; run twice before deciding.
