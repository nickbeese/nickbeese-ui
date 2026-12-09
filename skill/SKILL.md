---
name: nickbeese-design-system
description: Nick's personal design system (nickbeese-ui). Use for ANY UI Nick asks for: artifacts, prototypes, pages, apps, components, decks with UI, or Figma work. Gives tokens, fonts, focus rings, icon and component rules.
---

# nickbeese-ui design system

Use this for every interface you make for Nick, unless he asks for a different look. Look and feel: premium, bold, playful. Loud colour used with confidence, big type, soft rectangles, a very high accessibility bar (WCAG 2.2 AA minimum, aim higher).

Source of truth: the nickbeese-ui GitHub repo (tokens/tokens.json). If this file and the repo disagree, the repo wins.

## 1. Paste this into every HTML artifact

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@125,600&family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;700;800&family=Inter:wght@400;500;600&display=swap">
<style>
:root{color-scheme:light;--background:#FBFAF8;--foreground:#111010;--muted-foreground:#4A4642;--surface:#FFFFFF;--surface-2:#F2EFEB;--border:#E3DED8;--border-strong:#76716C;--primary:#111010;--primary-hover:#34302D;--primary-foreground:#FFFFFF;--brand:#00DCC8;--brand-hover:#00C4B2;--brand-foreground:#111010;--brand-text:#00665D;--danger:#B3261E;--danger-foreground:#FFFFFF;--disabled:#E6E2DD;--disabled-foreground:#6E6964;--focus-inner:#FFFFFF;--focus-outer:#111010;--focus-halo:transparent;--overlay:rgba(17,16,16,.55);--pop-lime:#C5F035;--pop-lime-foreground:#111010;--pop-yellow:#F4FF1A;--pop-yellow-foreground:#111010;--pop-orange:#FF6A13;--pop-orange-foreground:#111010;--pop-blue:#1F3BFF;--pop-blue-foreground:#FFFFFF;--font-display:"Inter Tight", "Helvetica Neue", Arial, sans-serif;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--font-serif:"Instrument Serif", Georgia, "Times New Roman", serif;--font-label:Archivo, "Arial Black", sans-serif;--radius-sm:6px;--radius-md:12px;--radius-lg:16px;--radius-xl:24px;--radius-full:999px}
.dark{color-scheme:dark;--background:#0E0D0D;--foreground:#F4F1EC;--muted-foreground:#B4AEA7;--surface:#181716;--surface-2:#221F1E;--border:#2E2B29;--border-strong:#8A847E;--primary:#F4F1EC;--primary-hover:#FFFFFF;--primary-foreground:#0E0D0D;--brand:#00DCC8;--brand-hover:#4DEBDA;--brand-foreground:#0E0D0D;--brand-text:#2EE0CF;--danger:#FF8A7E;--danger-foreground:#0E0D0D;--disabled:#2A2726;--disabled-foreground:#9A948E;--focus-inner:#0E0D0D;--focus-outer:#FFFFFF;--focus-halo:#FFFFFF;--overlay:rgba(0,0,0,.7)}
@media (prefers-color-scheme:dark){:root:not(.light){color-scheme:dark;--background:#0E0D0D;--foreground:#F4F1EC;--muted-foreground:#B4AEA7;--surface:#181716;--surface-2:#221F1E;--border:#2E2B29;--border-strong:#8A847E;--primary:#F4F1EC;--primary-hover:#FFFFFF;--primary-foreground:#0E0D0D;--brand:#00DCC8;--brand-hover:#4DEBDA;--brand-foreground:#0E0D0D;--brand-text:#2EE0CF;--danger:#FF8A7E;--danger-foreground:#0E0D0D;--disabled:#2A2726;--disabled-foreground:#9A948E;--focus-inner:#0E0D0D;--focus-outer:#FFFFFF;--focus-halo:#FFFFFF;--overlay:rgba(0,0,0,.7)}}
body{margin:0;background:var(--background);color:var(--foreground);font:16px/1.55 var(--font-body);-webkit-font-smoothing:antialiased}
h1,h2,h3{font-family:var(--font-display);letter-spacing:-.02em;text-wrap:balance}
a{color:var(--brand-text);text-decoration-thickness:2px;text-underline-offset:3px}
:focus-visible{outline:2px solid transparent;box-shadow:0 0 0 3px var(--focus-inner),0 0 0 6px var(--focus-outer)}
@media (forced-colors:active){:focus-visible{outline:3px solid CanvasText;outline-offset:3px}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important}}
</style>
```

Dark mode follows the OS automatically. A toggle sets `class="dark"` or `class="light"` on `<html>`. Always check both themes.

In React artifacts, put the same block in a `<style>` tag inside the component and use `var(--token)` in inline styles or your own classes. In real apps, use the components from the repo instead (section 7).

## 2. Colour rules

- **Ink is the main action colour.** Primary buttons are `--primary` (near-black in light, off-white in dark).
- **Aqua `--brand` (#00DCC8) is the brand moment.** Use it as a fill (header band, one key button, avatar fallback, selection). Text on aqua is always dark (`--brand-foreground`). Never use aqua as text on light backgrounds; use `--brand-text` (#00665D light / #2EE0CF dark) for aqua-coloured text and links.
- **Loud colours** (same in both themes): lime #C5F035, neon yellow #F4FF1A, tangerine #FF6A13 (all with dark #111010 text), electric blue #1F3BFF (white text). Use for full-width bands, tags, loud buttons. One or two per view, not all at once.
- **NEVER pair white with yellow.** No white text, white borders, white icons or white focus rings on or next to neon yellow.
- **Red `--danger` is for errors only.** Never decorative, never a brand colour.
- **Pink is not used.** Not for focus, not for anything.
- `--muted-foreground` is the lightest text allowed. `--border` is decorative only; control borders use `--border-strong` (3:1+).
- Never rely on colour alone: add an icon, text, or shape change (errors get an icon and a message).

## 3. Type

| Role | Font | Use |
|---|---|---|
| Display / headings | Inter Tight 700–800 | h1 40px, h2 28px, h3 20px. Hero display 64/96px, uppercase, weight 800, tracking -0.035em, line-height .92 |
| Body | Inter 400/500/600 | 16px / 1.55. Long reading 18px. Small 14px (never smaller for body copy) |
| Accent | Instrument Serif italic | One or two words inside a big heading, normal case. Decoration only |
| Labels / eyebrows | Archivo 600, width 125%, uppercase, 0.06em tracking, 12px | Section labels, table headers, menu group labels |

All fonts are free (OFL) on Google Fonts. Do not use paid fonts (Maison Neue, Tobias, Engravers Gothic).

## 4. Shape, size, spacing

- Radius: 6px tags/badges, 12px buttons/inputs/menus, 16px cards, 24px dialogs/panels, full only for avatars, radios and switches. **No pill buttons.**
- Buttons: 44px small, 56px default, 68px large. Label Inter Tight weight 500 (not bold). Icon-only buttons 52px (44px minimum), always with `aria-label`.
- Inputs: 52px tall, 2px `--border-strong` border, `--surface` fill, darkens to ink on hover/focus, `--danger` border + message when invalid.
- Every tap target is at least 44×44px (checkbox/radio rows included: make the label the target).
- Cards: `--surface`, 1px `--border`, 16px radius, 28px padding. Dialogs: 2px ink border, 24px radius.
- Generous whitespace; sections separated by a 2px ink rule with a caps label.

## 5. Focus (non-negotiable)

- Two-tone ring, each stroke at least 3px: `box-shadow: 0 0 0 3px var(--focus-inner), 0 0 0 6px var(--focus-outer)`. Light mode = white inner + black outer. Dark = black inner + white outer.
- On bright fills (aqua, yellow, lime, tangerine): `box-shadow: 0 0 0 3px #111010, 0 0 0 6px var(--focus-halo)` (black ring hugging the fill, white halo in dark mode only).
- Use `:focus-visible`, keep `outline: 2px solid transparent` so Windows high-contrast still shows it, and never remove focus styles.
- Leave room so rings are never clipped (padding on scroll containers).

## 6. Icons

- Lucide only (`lucide-react` in React; inline Lucide SVG in HTML). 2px stroke, sizes 16/20/24/32, colour `currentColor`.
- 20px inside default buttons, 24px in large buttons and alerts.
- Decorative icons get `aria-hidden="true"`. Icon-only controls get an `aria-label`. Do not mix in other icon sets or emoji as icons.

## 7. Components (real apps)

The repo is a shadcn registry. In a React + Tailwind v4 app with shadcn set up:

```bash
npx shadcn@latest add <REGISTRY>/all.json      # theme + every component
npx shadcn@latest add <REGISTRY>/button.json   # or one at a time
```

`<REGISTRY>` = `https://raw.githubusercontent.com/<owner>/nickbeese-ui/main/public/r` (see the repo README for the exact URL).

Components: button, label, input, textarea, select, checkbox, radio-group, switch, tabs, card, dialog, dropdown-menu, tooltip, sonner (toasts), badge, avatar, table, alert.

- Button variants: `default` (ink), `brand` (aqua), `outline`, `ghost` (underlined), `danger`, `lime`, `yellow`, `orange`, `blue`. Sizes `sm`, `default`, `lg`, `icon`, `icon-sm`.
- Badge variants: `default` (outline), `solid`, `brand`, `danger`, `lime`, `yellow`, `orange`, `blue`.
- Alert variants: `default`, `brand`, `danger`.
- Tailwind classes map to tokens: `bg-brand`, `text-brand-foreground`, `bg-surface`, `bg-surface-2`, `text-muted-foreground`, `border-border-strong`, `bg-pop-yellow`, `rounded-md`, `font-display`, `text-h1`, `min-h-control`, `focus-visible:focus-ring`, `focus-visible:focus-ring-bright`, `font-label-caps`.
- Do not hard-code hex values in app code; use tokens.

## 8. Accessibility checklist (do it every time)

- Text contrast 4.5:1 (3:1 for 24px+ or 19px bold), UI parts and borders 3:1, in BOTH themes.
- Real elements: `<button>` for actions, `<a>` for navigation, `<label for>` on every field, `<fieldset><legend>` for radio groups, one `<h1>`, headings in order, `<main>`, a skip link on full pages.
- Errors: `aria-invalid="true"` + `aria-describedby` pointing at a message with an icon.
- Everything works by keyboard; tab order follows the visual order; dialogs trap focus and return it on close; Escape closes overlays.
- Toasts and tooltips are never the only place important info lives.
- Respect `prefers-reduced-motion`; no autoplaying motion over 5 seconds.
- Content reflows at 320px wide and at 200% zoom.
