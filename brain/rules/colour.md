# Colour

Values live in `tokens/tokens.json`. Hard rules: BRAND-01 to BRAND-03, A11Y-01 to A11Y-03.

**COL-01 Ink is the main action colour.** Primary buttons are ink (near-black in light, off-white in dark). Calm by default.

**COL-02 Aqua is the brand moment.** One key fill per view: a header band, the one hero button, selection. Text on aqua is dark. Aqua-coloured text uses `brand-text`.

**COL-03 The loud palette is a budget.** Lime, neon yellow, tangerine and electric blue appear as full-width bands, tags or a single loud button. One or two per view, never all at once. In Dense mode, at most one, and only for status or a highlight. *Source:* Constitution P7.

**COL-04 Neutrals are warm.** Backgrounds and greys are warm (cream and warm black), never cool blue-grey.

**COL-05 Status colours mean one thing.** Danger is errors only. Success and warning use an icon and a word, not colour alone. Don't reuse status colours for decoration.

**COL-06 Data visualisation uses a separate, tested order.** Categorical lines and text: ink, brand-text, pop-blue, pop-orange. Aqua, lime and yellow only as area fills with an ink outline, never as lines or text on light backgrounds. Check every chart in both themes and in greyscale.

**COL-07 Dark mode is designed, not inverted.** Surfaces get lighter as they rise. Bright fills keep the same hue but get a white halo for focus (never on yellow).

## Approved pairs (checked by `review/scripts/check-tokens.mjs`)

| Background | Text | Light | Dark |
|---|---|---|---|
| background | foreground | 18.2:1 AAA | 17.2:1 AAA |
| background | muted-foreground | 9.0:1 AAA | 8.8:1 AAA |
| background | brand-text | 6.6:1 AA | 11.7:1 AAA |
| brand (aqua) | brand-foreground | 10.9:1 AAA | 11.2:1 AAA |
| pop-yellow | ink | 17.3:1 AAA | 17.3:1 AAA |
| pop-lime | ink | 14.4:1 AAA | 14.4:1 AAA |
| pop-orange | ink | 6.6:1 AA | 6.6:1 AA |
| pop-blue | white | 6.7:1 AA | 6.7:1 AA |
| danger | danger-foreground | 6.5:1 AA | 8.5:1 AAA |

Ratios from `npm run brain:tokens` on 18 December 2026. Re-run it after any token change.
