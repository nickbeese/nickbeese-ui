# Layout and type

**LT-01 Hierarchy by size, weight and space first, colour last.** Before reaching for colour, try making the important thing bigger, heavier or more isolated. *Source:* Refactoring UI.

**LT-02 Use the type scale, nothing between.** Small 14, body 16, body-lg 18, h3 20, h2 28, h1 40, display 64/96. Dense mode uses its own scale (see `modes/dense.md`). *Source:* tokens.json.

**LT-03 Pair, don't mix.** Inter Tight for headings, Inter for reading, Archivo caps for labels, Instrument Serif italic for one or two words inside a big heading. Never more than three families on a screen. *Source:* NYT and Monocle (taste references).

**LT-04 Line length 45 to 75 characters for reading.** Max width around 68ch for long text. *Source:* Bringhurst; Material Design.

**LT-05 Spacing on a 4px base, mostly 8.** Use 4, 8, 12, 16, 24, 32, 48, 64, 96. Related things sit closer than unrelated things. *Source:* Gestalt proximity; Refactoring UI.

**LT-06 An editorial grid.** 12 columns on desktop, 4 on mobile, generous outer margins. Break the grid on purpose, once, for a hero moment. *Source:* Monocle, NYT.

**LT-07 Rules and labels structure the page.** Sections are separated by a 2px ink rule with an Archivo caps label above the heading, magazine-style. *Source:* Monocle; existing skill.

**LT-08 Align to a few edges.** Fewer alignment lines read as calm and premium. Centre alignment only for short hero text. *Source:* Refactoring UI; Apple.

**LT-09 Numbers line up.** Use tabular figures (`font-variant-numeric: tabular-nums`) in tables, prices and stats. Right-align numeric columns. *Source:* NYT data graphics.

**LT-10 Headings are balanced.** `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs. No orphans in hero text.

**LT-11 Images earn their space.** Photography with a point of view (Soho House, Monocle), never generic stock (anti-references). Every image has a reason and alt text, or is marked decorative.

**LT-12 Icons scale with their label (BRAND-07).** Inside buttons, segmented controls and chips the icon is about 1.25x the label size: 18px beside a 14px label, 20px beside 16 to 18px, 24px beside 20px and up. A selected-state tick is no smaller than the other icons. Icons sized in em in HTML follow the label automatically. *Source:* Nick, 2026-12-20; Lucide's 24px grid leaves about a third of the box as padding, so a 14px icon draws a 9px tick.

**LT-13 Cards need a ground.** White cards sit on the grey canvas (`--canvas` #F4F3F1 light, #1C1A19 dark; cards `--canvas-card`, white / #2A2725). Never put white cards on a white or near-white page: the hairline border is all that separates them and the page goes flat. The grey canvas creates elevation and hierarchy without shadows. Plain text pages with no cards can stay on `--background`. Use one ground per region: canvas behind the card grid, and full-width bands (stage, brand, pop) for the moments between. *Source:* Nick's portfolio deck and feedback (2026-12-18); Refactoring UI, "depth"; Material 3 surface tones.

**LT-14 Controls fit their content.** Buttons, drop lists and segmented controls are as wide as what's in them, never the full width of the page. Fields stop at 448px and text areas at 672px, and are shorter when the answer is short. On a phone a field may fill the column. *Source:* Nick, 2026-12-21; GOV.UK (field width matches the answer).

**LT-15 Panels are centred with 16px around them.** Dialogs sit in the middle of the screen, on phones too, with at least 16px to every edge. If the content is taller, the panel scrolls inside. *Source:* Nick, 2026-12-25.

**LT-16 Outlines are thin.** Fields, drop lists, outline buttons, menus and panels use a 1px line. Control outlines use `border-strong`, which is dark enough at 1px (4.6:1 or better on the page). Checkboxes, radios and switches keep 2px because they are small. *Source:* Nick, 2026-12-25.
