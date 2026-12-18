# Gates: what must be true before Nick sees the work

1. **Brief written** at the top of the hand-off (`playbooks/brief.md`).
2. **Script checks pass:**
   - `npm run brain:tokens` (when tokens changed)
   - `npm run brain:lint -- <files>` on the files made or changed
   - `npm run brain:audit -- <url or html file>` for anything that renders (add `--dense` in Dense mode)
   If a script can't run in the environment (no Node, no browser), say so and do the matching manual checks from `rules/a11y.md`.
3. **Critique by the separate reviewer** (`nickbeese-design-review` skill), all five lenses (Sketch mode: usability and accessibility only).
4. **No severity 3 or 4 findings,** no WCAG failures.
5. **Severity 2 findings on the page's main control or on phone layout get fixed before hand-off,** not left for later. If one is left, name it in the hand-off note.
6. **Up to three fix rounds.** After the third, show the work anyway, with open issues listed plainly. Never claim a pass that didn't happen.

## The hand-off note to Nick

```
<the brief>
Direction: <chosen direction> (also tried: <the other two>)
Checks: <script results in one line>
Review: <gate result, scores, anything still open>
Assumptions: <anything assumed>
```

Keep it short. Nick reads on his phone.
