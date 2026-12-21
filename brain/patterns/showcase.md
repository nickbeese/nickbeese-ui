# Showcase pages (portfolio, case study, deck-style story)

Source: Nick's own portfolio deck (Netflix interview, 2026, 33 slides). Loud mode.

## When to use

Portfolio pages, case studies, talks turned into web pages, launch stories: anything read top to bottom like a deck. Not for tools or dashboards (use Dense and the dashboard kit).

## The pieces (deck slide → component)

| Deck slide | Component | Notes |
|---|---|---|
| Title slide | `Cover` (stage) + `LogoRow` | Huge caps name, one lead line with an `Accent` (serif italic, one or two words), then a rule and logos with years. |
| Slide title | `SectionHeader` | Kicker in plain sentence case ("Case study 01: Video selfie module"), then a big bold title. Not caps. |
| Slide footer | `SectionFooter` | Thin full-width rule, small logo, the story's name. Ends every section so people know which story they're in. |
| "CASE STUDY 01" divider | `ChapterDivider` (stage) | Huge caps title, "Label: value" brief (`FactList layout="inline"`: My role, Problem, What I did, Result), then `SectionFooter`. |
| Grey slide, white cards | `Band tone="canvas"` + `Card variant="showcase"` | 16px corners, no border, 32px padding, 20px gaps. Numbered cards: `CardEyebrow` "01" top, title at the bottom (`min-h-56 content-between`). Before/After: eyebrow + text. |
| Impact numbers | `BigNumber` in a showcase card | Caps label, huge value, bold unit line. Two or three at most. |
| Quotes on a dark slide | `PullQuote` on a stage band | Source in caps, words bold italic. Cards turn dark (`stage-card`) automatically on stage. |
| Phasing plan | `PhaseTimeline` | Line with a dot per phase (solid = current/done, ring = planned; also said in words), name, scope as outlined caps tags. |
| Thank you | stage `Band` with a huge caps h2 + `LogoRow` | |

Facts in columns (role, years, team) use `FactList` (grid).

## Rhythm

Stage cover → canvas → stage divider → canvas … → stage close. Every canvas or stage section ends with a `SectionFooter`. One brand (honey) band per page at most.

## Content rules

- Never invent or redraw another company's logo: use the official SVG in `currentColor`, or the name as a wordmark (components fall back to it).
- Quote real people only, word for word, with the source.
- Public pages: leave out colleagues' names and confidential business figures unless they've agreed.

## Tokens

`canvas` (#F4F3F1 light, #1C1A19 dark), `canvas-card` (white / #2A2725), `stage` / `stage-foreground` / `stage-muted` / `stage-card` (always dark, same in both themes). Inside `Band tone="stage"` the foreground, muted, border, link, primary, card and focus tokens are re-pointed, so everything inside just works.

## Accessibility

- The cover title is the page's only `<h1>`; section titles and chapter dividers are `<h2>`s labelling their sections.
- Display type uses `clamp()` and reflows at 320px.
- In dark mode stage, canvas and cards are separate steps (stage darkest, canvas, then card) so bands don't merge.
- Timeline status is never colour or shape alone: each phase says "current phase" or "planned" to screen readers.
