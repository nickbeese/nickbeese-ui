# Showcase pages (portfolio, case study, deck-style story)

Source: Nick's own portfolio deck (Netflix interview, 2026). Loud mode.

## When to use

Portfolio pages, case studies, talks turned into web pages, launch stories: anything read top to bottom like a deck. Not for tools or dashboards (use Dense and the dashboard kit).

## The pieces

| Piece | Component | Notes |
|---|---|---|
| Cover | `Cover` (stage) | Huge caps name, one lead line with an `Accent` (serif italic, one or two words), then a rule and a `LogoRow`. |
| Career / client strip | `LogoRow` | Logos in `currentColor`, years under each. Real `<ol>`; the logo is hidden from screen readers and the name is read instead. Never invent or redraw another company's logo: use the official SVG or the name as a wordmark. |
| Content | `Band tone="canvas"` + `Card variant="showcase"` | Grey canvas, white cards (24px corners, no border, 40px padding, 20px gaps). One idea per card, caps `CardEyebrow` first. Mix one tall card with smaller cards for rhythm. |
| Chapter break | `ChapterDivider` (stage) | Big number, logo, h2 title, one line of summary, two or four facts (`FactList`). |
| Facts | `FactList` | `<dl>` under thin rules: role, years, team, outcome. |

## Rhythm

Stage cover → canvas → stage divider → canvas → … → stage close. Never two stage bands in a row. One brand (aqua) band per page at most.

## Tokens

`canvas` (#ECEAE6 light, #1C1A19 dark), `canvas-card` (white / #2A2725), `stage` / `stage-foreground` / `stage-muted` (always dark, same in both themes). Inside `Band tone="stage"` the foreground, muted, border, link, primary and focus tokens are re-pointed, so buttons, links and focus rings just work.

## Accessibility

- The cover title is the page's only `<h1>`; each `ChapterDivider` is an `<h2>` labelling its section.
- Display type uses `clamp()` and reflows at 320px.
- In dark mode stage, canvas and cards are separate steps (stage darkest, canvas, then card) so bands don't merge.
