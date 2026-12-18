# The design brain

How Claude designs for Nick: a process with a quality bar, not just a style guide. It briefs, explores, builds with the design system, checks itself with scripts, gets critiqued by a separate reviewer against cited standards, and learns from Nick's feedback.

```
Brief → Explore 3 ways → Build → Script checks → Critique panel → Gate → Show Nick → Log the lesson
                           ↑                                        │ no: fix (max 3 rounds)
                           └────────────────────────────────────────┘
```

## What's here

| Folder / file | What it holds | When Claude reads it |
|---|---|---|
| `CONSTITUTION.md` | 12 principles in priority order | Always |
| `DESIGN.md` | Identity in Google's open DESIGN.md format, generated from `tokens/tokens.json` | Any tool or agent that wants the look |
| `rules/hard.json` | 22 checkable rules, each with ID, source and check | Always; enforced by scripts |
| `rules/*.md` | Accessibility, interaction, layout and type, colour, motion, content and voice: each rule with an ID, a reason and a source | When building and reviewing |
| `modes/` | Loud, Dense, Sketch: sizes, colour volume, motion, voice per context | Picked in the brief |
| `taste/` | References (what to take, what to leave), anti-references, approved exemplars | Exploring and art direction |
| `playbooks/` | Brief, explore, product UI, web and editorial, art direction, copy, motion, data viz | One at a time, as the task needs |
| `patterns/` | Adapted GOV.UK and BBC GEL guidance (forms, navigation, media, filters, tables) and the component doc template | When a matching problem comes up |
| `review/` | Five critique lenses, severity rubric, gates, and three check scripts | After every build |
| `memory/` | Decisions, lessons, exceptions, gaps (the roadmap) | Updated whenever Nick accepts or rejects something |
| `evals/` | 10 fixed briefs and a results log | Whenever the brain changes |

## The two Claude skills

- `skills/nickbeese-design-system/` — the front door. Used for any UI Claude makes for Nick. Carries the essentials inline and loads the rest from this folder.
- `skills/nickbeese-design-review/` — the reviewer. Run as a separate agent with fresh eyes after every build.

## Checks

```bash
npm run brain:tokens                 # contrast and brand rules on tokens.json, both themes
npm run brain:lint -- <files>        # static checks on HTML/CSS/JSX/TSX (default: registry, demo)
npm run brain:audit -- <url|file>    # render: axe, focus walk, targets, reflow, motion, screenshots (add --dense)
npm run brain:check                  # tokens + lint
```

## Changing the brain

1. Change the rule, playbook or token.
2. Run the evals (`evals/README.md`) and record results.
3. Keep the change if scores rise. Log it in `memory/decisions.md`.

Sources and licences: rules cite NN/g, WCAG 2.2, Apple HIG, Material, Refactoring UI, Dieter Rams and IDEO. `patterns/` adapts GOV.UK and BBC GEL content under the Open Government Licence v3.0 (see `patterns/README.md`).
