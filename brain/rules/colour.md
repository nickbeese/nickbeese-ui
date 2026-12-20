# Colour

Values live in `tokens/tokens.json`. Hard rules: BRAND-01 to BRAND-03, A11Y-01 to A11Y-03.

**COL-01 Ink is the main action colour.** Primary buttons are ink (near-black in light, off-white in dark). Calm by default.

**COL-02 Honey is the brand moment.** One key fill per view: a header band (such as whose week it is), the one hero button (such as Add task), selection. Text on honey is always dark. Never set text in honey on a light background: it turns brown. Links use `brand-text`, which is ink in light mode and honey in dark. *Source:* Nick, 2026-12-20: the app is a family planner for him and Lily, so warm, calm and homely beats techy. Aqua was dropped.

**COL-03 The loud palette is a budget.** Lime, neon yellow, tangerine and electric blue appear as full-width bands, tags or a single loud button. One or two per view, never all at once. In Dense mode, at most one, and only for status or a highlight. *Source:* Constitution P7.

**COL-04 Neutrals are warm.** Backgrounds and greys are warm (cream and warm black), never cool blue-grey.

**COL-05 Status colours mean one thing.** `danger` is errors only. `success` (done, healthy) is ink: a solid ink fill with a white tick, never green (Nick, 2026-12-20: "green checks don't look good, make it black with white"). `warning` (needs attention soon) is a tangerine fill with ink text; never use it as a text colour, because it turns brown, which Nick rejected. Both always come with an icon and a word: use `StatusBadge` or the `success`/`warning` Alert and Badge variants. Don't reuse status colours for decoration or chart series, and keep `pop-orange` out of Dense views, where it reads as a warning. A stat tile's bad-news change uses the `warning` chip, not `danger`, because nothing has failed. Outcomes that aren't errors (rejected, cancelled, declined) use the neutral `closed` status, never red.

**COL-06 Data visualisation uses a separate, tested order.** Series colours are `chart-series-1` to `chart-series-4` (hill blue, deep tangerine, garden green, plum), assigned in that order and never cycled. Each theme has its own steps. The set passes the colour-blind and normal-vision separation checks and 3:1 on page, card and subtle panel in both themes; scatter plots, maps and small multiples stop at 3 series. To tell one story, draw that series in `chart-ink` and the rest in `chart-muted`. Gridlines `chart-grid` (1px solid), baselines `chart-axis`. Text never wears a series colour: labels and legends stay in text colours beside a coloured mark. Honey, lime and neon yellow are never chart colours. More than 4 series: fold into "Other" or use small multiples.

**COL-07 Dark mode is designed, not inverted.** Surfaces get lighter as they rise. Bright fills keep the same hue but get a white halo for focus (never on yellow).

## Approved pairs (checked by `review/scripts/check-tokens.mjs`)

| Background | Text | Light | Dark |
|---|---|---|---|
| background | foreground | 17.8:1 AAA | 17.2:1 AAA |
| background | muted-foreground | 8.8:1 AAA | 8.8:1 AAA |
| background | brand-text | 17.8:1 AAA (ink) | 12.7:1 AAA (honey) |
| brand (honey) | brand-foreground | 10.7:1 AAA | 12.7:1 AAA |
| success (ink fill) | success-foreground | 19.0:1 AAA | 17.2:1 AAA |
| warning (tangerine fill) | warning-foreground | 7.3:1 AAA | 8.1:1 AAA |
| danger | danger-foreground | 6.5:1 AA | 8.5:1 AAA |
| pop-yellow | ink | 17.3:1 AAA | 17.3:1 AAA |
| pop-lime | ink | 14.4:1 AAA | 14.4:1 AAA |
| pop-orange | ink | 6.6:1 AA | 6.6:1 AA |
| pop-blue | white | 6.7:1 AA | 6.7:1 AA |

Warning is never used as text, so it has no text-on-page row.

Chart series against the card (3:1 needed for marks): 5.1, 3.9, 4.1, 9.1 (light); 8.3, 8.4, 8.7, 4.8 (dark). Colour-blind separation (smallest CIE76 difference between any two series after protan, deutan and tritan simulation): 12.7 light, 10.7 dark, up from 5.8 for the old aqua set in dark mode.

Ratios from `npm run brain:tokens` on 20 December 2026. Re-run it after any token change.
