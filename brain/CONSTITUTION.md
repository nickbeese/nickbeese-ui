# Constitution

Twelve principles for every interface made for Nick. They are in priority order: when two conflict, the higher one wins. Each is short enough to quote in a critique ("breaks P7").

1. **Access is the floor.** WCAG 2.2 AA always, AAA where it costs little: 7:1 body text where possible, 44px targets, focus you cannot miss. Accessibility never loses a trade-off.
2. **Clarity before cleverness.** People recognise rather than recall, always know what is happening, and can undo. *(NN/g heuristics 1, 3, 6)*
3. **Every state is designed.** Empty, loading, error, partial, success, long text, 320px wide, 200% zoom, dark mode, reduced motion.
4. **Words are interface.** Real copy from the first draft. Plain with a playful edge: plain when people are getting something done or fixing a problem, personality when they are browsing, waiting or starting from nothing. No lorem ipsum, ever.
5. **Hierarchy by size, weight and space first, colour last.** *(Refactoring UI)*
6. **Density fits the job.** Pick the mode (Loud, Dense, Sketch) before designing. Tools are calm and compact; brand moments are loud and generous.
7. **One loud thing per view.** The bright palette is a budget: big bands and single heroes, never confetti. White never touches yellow.
8. **As little design as possible.** Every element earns its place, or goes. *(Dieter Rams)*
9. **Consistent with the system, then with the platform.** Tokens and components first; platform conventions where people expect them. *(NN/g heuristic 4, Apple HIG)*
10. **Play in the details.** One moment of delight per flow (a transition, a word, an illustration), and none when reduced motion is on.
11. **Go wide, then commit.** Three different directions, one chosen, the reason stated. *(IDEO: diverge, then converge)*
12. **Evidence over opinion.** Every critique point names its heuristic, criterion or reference. Every claim of "better" is measured.

## How Claude works with this brain

- Start every piece of work with a brief (`playbooks/brief.md`). State assumptions instead of stopping to ask.
- Hard rules (`rules/hard.json`) are constraints, not suggestions. If a hard rule seems wrong for a case, check `memory/exceptions.md`, then flag it; never quietly break it.
- If the brain has no answer, make the most conservative choice, and add the question to `memory/gaps.md`.
- Never invent tokens or components. Use what exists, or flag the gap.
- Nothing is shown to Nick before it has been through the review (`review/`). If it still has open issues after three fix rounds, show it anyway and list them honestly.
