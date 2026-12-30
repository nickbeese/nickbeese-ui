# Colour

Values live in `tokens/tokens.json`. Hard rules: BRAND-01 to BRAND-03, A11Y-01 to A11Y-03.

**COL-01 Ink is the main action colour.** Primary buttons are ink (near-black in light, off-white in dark). Calm by default.

**COL-02 The brand is black and white.** Big areas are white, warm grey or ink. The `brand` fill is a calm grey. No aqua backgrounds: they were too loud. Links use `brand-text` (ink) and are always underlined. *Source:* Nick, 2026-12-30.

**COL-03 The loud palette is a budget.** Lime, neon yellow, tangerine and electric blue appear as full-width bands, tags or a single loud button. One or two per view, never all at once. In Dense mode, at most one, and only for status or a highlight. *Source:* Constitution P7.

**COL-04 Neutrals are warm.** Backgrounds and greys are warm (cream and warm black), never cool blue-grey.

**COL-05 Status colours mean one thing.** `danger` is errors only. `success` (done, healthy) and `warning` (needs attention soon; amber, never yellow) are tokens, and always come with an icon and a word: use `StatusBadge` or the `success`/`warning` Alert and Badge variants. Don't reuse status colours for decoration or chart series. A stat tile's bad-news change uses `warning`, not `danger`, because nothing has failed. Outcomes that aren't errors (rejected, cancelled, declined) use the neutral `closed` status, never red.

**COL-06 Data visualisation uses a separate, tested order.** Series colours are `chart-series-1` to `chart-series-4` (deep aqua, electric blue, deep tangerine, violet), assigned in that order and never cycled. Each theme has its own steps. The set passes the colour-blind and normal-vision separation checks and 3:1 on page, card and subtle panel in both themes; scatter plots, maps and small multiples stop at 3 series. To tell one story, draw that series in `chart-ink` and the rest in `chart-muted`. Gridlines `chart-grid` (1px solid), baselines `chart-axis`. Text never wears a series colour: labels and legends stay in text colours beside a coloured mark. Bright aqua, lime and neon yellow are never chart colours. More than 4 series: fold into "Other" or use small multiples.

**COL-07 Dark mode is designed, not inverted.** Surfaces get lighter as they rise. Bright fills keep the same hue but get a white halo for focus (never on yellow).

**COL-08 Finished is a green tick and a strikethrough.** The tick uses `success`, the words go to `muted-foreground` and are crossed out. No coloured background behind the row: it gets too busy. Tell screen readers it's done too (a checked checkbox or the word "Done"). *Source:* Nick, 2026-12-24.

**COL-09 Solid ink is for buttons only.** Not for selected tabs, filters, menu items or statuses (A11Y-12, BRAND-08). Checkboxes, radios and switches keep their ink fill when on. *Source:* Nick, 2026-12-23.

## Approved pairs (checked by `review/scripts/check-tokens.mjs`)

| Background | Text | Light | Dark |
|---|---|---|---|
| background | foreground | 18.2:1 AAA | 17.2:1 AAA |
| background | muted-foreground | 9.0:1 AAA | 8.8:1 AAA |
| background | brand-text | 18.2:1 AAA | 17.2:1 AAA |
| brand (grey) | brand-foreground | 14.2:1 AAA | 10.6:1 AAA |
| pop-yellow | ink | 17.3:1 AAA | 17.3:1 AAA |
| pop-lime | ink | 14.4:1 AAA | 14.4:1 AAA |
| pop-orange | ink | 6.6:1 AA | 6.6:1 AA |
| pop-blue | white | 6.7:1 AA | 6.7:1 AA |
| danger | danger-foreground | 6.5:1 AA | 8.5:1 AAA |

| background | success | 6.3:1 AA | 10.2:1 AAA |
| background | warning | 6.5:1 AA | 11.3:1 AAA |
| success | success-foreground | 6.6:1 AA | 10.2:1 AAA |
| warning | warning-foreground | 6.8:1 AA | 11.3:1 AAA |

Chart series against the card (3:1 needed for marks): 3.9, 6.7, 4.0, 5.5 (light); 6.8, 5.4, 5.8, 5.9 (dark).

Ratios from `npm run brain:tokens` on 18 December 2026. Re-run it after any token change.
