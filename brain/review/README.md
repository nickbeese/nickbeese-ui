# Review kit

| File | Use |
|---|---|
| `lenses.md` | The five critique lenses and the review output format |
| `rubric.md` | NN/g severity scale and 1 to 5 scores |
| `gates.md` | What must be true before work is shown, and the hand-off note |
| `scripts/check-tokens.mjs` | Contrast and brand checks on `tokens/tokens.json` (both themes) |
| `scripts/lint-source.mjs` | Static checks on HTML, CSS, JSX and TSX: hard-coded colours, removed focus, white on yellow, brand fill as text, fonts, pills, placeholder copy, missing alt, motion |
| `scripts/audit-page.mjs` | Renders a page: axe WCAG 2.2 AA scan, focus walk (2px rings), target sizes, reflow at 320px and 200% zoom, reduced motion, forced-colours fallback, screenshots in both themes |

Exceptions: add `brain-ignore RULE-ID: reason` in a comment on or above a line to accept a documented exception, and log it in `memory/exceptions.md`.

Output from `audit-page` goes to `brain/review/out/` (git-ignored).
