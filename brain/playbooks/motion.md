# Playbook: motion

Follow `rules/motion.md`.

1. **Name the job** of each animation: show origin, show change, show progress, or delight (only one delight per flow).
2. **Use the tokens:** `--duration-fast` (150ms) and `--ease-ds`. Panels 200 to 250ms.
3. **Animate transform and opacity only,** for smoothness.
4. **Wrap it:** every animation sits inside `@media (prefers-reduced-motion: no-preference)` or is neutralised by the global reduced-motion rule.
5. **Test it slowed down** (browser dev tools at 10%) to check it reads.
