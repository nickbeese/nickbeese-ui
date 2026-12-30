# Decisions

Every accept or reject from Nick, newest first. One line each: date, decision, why (in his words where possible). Feedback given twice becomes a rule in `rules/`; note the rule ID here when that happens.

| Date | Decision | Why / note | Became rule |
|---|---|---|---|
| 2026-12-30 | No loud aqua backgrounds: the brand fill is a calm grey, links are ink and underlined (draft, waiting for Nick's OK) | "I don't like the loud aqua backgrounds" | COL-02, BRAND-02 |
| 2026-12-28 | Selected tabs and filters are bold with a dark line, never a solid ink fill | Filled options looked like buttons. Replaces the 18 December ink fill | A11Y-12, COL-09 |
| 2026-12-28 | Thin focus: 2px gap + 2px ring, and one 2px line on fields | The 6px ring was heavy and reached the label above. Still meets WCAG 2.4.13 (AAA). Replaces 9 December | A11Y-04 |
| 2026-12-28 | Buttons, drop lists and fields all 44px, never full width, thin outlines | A row of controls should line up | INT-14, LT-14, LT-16 |
| 2026-12-28 | Outline buttons and drop lists have no white fill; statuses never look like buttons; errors use a warning triangle | Only controls look like controls | BRAND-08, A11Y-09 |
| 2026-12-28 | Save always in view; Delete last and asks first; panels centred with 16px around them | Save was missed at the bottom of a long form; something was deleted by accident | INT-15, INT-16, LT-15 |
| 2026-12-28 | Empty optional sections are hidden; finished items get a green tick and strikethrough, no coloured background | Coloured backgrounds were too busy | INT-17, COL-08 |
| 2026-12-18 | Build dashboard foundations in nickbeese-ui first (Dense tokens, status and chart tokens, dashboard blocks); Finance designed fresh later | Phase 1 of the personal dashboard plan | modes/dense.md, COL-05, COL-06 |
| 2026-12-18 | Five anti-references approved: generic SaaS, ad-cluttered news, Dribbble-bait, corporate stock photo, dark-pattern ecommerce | Opposite of editorial confidence and the accessibility bar | taste/anti-references.md, ETHICS-01 |
| 2026-12-18 | Taste references: vanschneider.com, NYT, Apple, GOV.UK, Monocle, Soho House | Editorial confidence with total clarity | taste/references.md |
| 2026-12-16 | Brain lives in nickbeese-ui under `brain/`; two skills (front door + reviewer); reviewer runs as a separate agent | Keep rules and tokens together; fresh eyes on critique | |
| 2026-12-16 | Copy voice: plain with a playful edge | GOV.UK clarity for tasks; personality in headlines and empty states | rules/content.md |
| 2026-12-16 | Use GOV.UK and BBC GEL as pattern sources (OGL v3.0, with attribution) | Research-backed patterns | patterns/ |
| 2026-12-09 | Focus rings two-tone black/white, 3px each; pink dropped | Visible in every theme | A11Y-04 |
| 2026-12-09 | Never pair white with yellow | Nick's rule | BRAND-01 |
| 2026-12-09 | Brand colour aqua #00DCC8; red for errors only; loud supporting palette | Bold, playful, premium | BRAND-02, BRAND-03 |
| 2026-12-09 | Free fonts only; soft rectangles, no pills; button labels weight 500 | | BRAND-04, BRAND-05 |
| 2026-12-09 | Default sizes too big for dense tools | Needs a Dense mode | modes/dense.md |
| 2026-12-09 | Icons: Lucide | Phosphor compared and rejected | BRAND-06 |
