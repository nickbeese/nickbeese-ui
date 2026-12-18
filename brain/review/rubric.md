# Severity and scoring

## Severity (NN/g scale)

| Severity | Meaning | Gate |
|---|---|---|
| 0 | Not a problem on reflection | - |
| 1 | Cosmetic: fix if there's time | - |
| 2 | Minor: slows people down or looks unfinished | fix if cheap |
| 3 | Major: people will struggle or the work looks off-brand | **blocks** |
| 4 | Catastrophe: people can't finish, or a WCAG failure, or a hard-rule break | **blocks** |

Any failed hard rule (`rules/hard.json`) or script error is automatically severity 4.

Always at least severity 3, even when it still technically works: the person can't tell which option is selected, or the main control of the page looks broken on a phone (wrapping, spilling, misaligned). People judge the whole page by its main control.

## Scores (per lens, 1 to 5)

| Score | Meaning |
|---|---|
| 1 | Broken: blockers in this lens |
| 2 | Generic: works, but could be anyone's (template, AI-default look) |
| 3 | Solid: correct and on-system, nothing memorable |
| 4 | Strong: clearly Nick's, well crafted, a few small issues |
| 5 | Reference-grade: would happily go in `taste/exemplars/` |

Rules for scoring:
- **Scripts can only lower a score.** A lens can't score above 2 while its script checks fail.
- **Score against the brief's mode.** A Dense tool isn't marked down for being quiet.
- **Be specific.** Every score below 5 names what would raise it.
- **No grade inflation.** 3 is a good result. 5 is rare.
