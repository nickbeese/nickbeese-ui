---
version: alpha
name: nickbeese-ui
description: "Premium, bold, calm. Black and white, big type, soft rectangles, a very high accessibility bar."
colors:
  light:
    background: "#FBFAF8"
    foreground: "#111010"
    muted-foreground: "#4A4642"
    surface: "#FFFFFF"
    surface-2: "#F2EFEB"
    canvas: "#F4F3F1"
    canvas-card: "#FFFFFF"
    border: "#E3DED8"
    border-strong: "#76716C"
    primary: "#111010"
    primary-hover: "#34302D"
    primary-foreground: "#FFFFFF"
    brand: "#E3DED8"
    brand-hover: "#D5CFC8"
    brand-foreground: "#111010"
    brand-text: "#111010"
    danger: "#B3261E"
    danger-foreground: "#FFFFFF"
    success: "#1A6B35"
    success-foreground: "#FFFFFF"
    warning: "#8A4B00"
    warning-foreground: "#FFFFFF"
    disabled: "#E6E2DD"
    disabled-foreground: "#6E6964"
    focus-inner: "#FFFFFF"
    focus-outer: "#111010"
    focus-halo: "rgba(0,0,0,0)"
    overlay: "rgba(17,16,16,.55)"
    stage: "#111010"
    stage-foreground: "#F4F1EC"
    stage-muted: "#B4AEA7"
    stage-card: "#2F2D2C"
  dark:
    background: "#0E0D0D"
    foreground: "#F4F1EC"
    muted-foreground: "#B4AEA7"
    surface: "#181716"
    surface-2: "#221F1E"
    canvas: "#1C1A19"
    canvas-card: "#2A2725"
    border: "#2E2B29"
    border-strong: "#8A847E"
    primary: "#F4F1EC"
    primary-hover: "#FFFFFF"
    primary-foreground: "#0E0D0D"
    brand: "#3A3633"
    brand-hover: "#4A4642"
    brand-foreground: "#F4F1EC"
    brand-text: "#F4F1EC"
    danger: "#FF8A7E"
    danger-foreground: "#0E0D0D"
    success: "#6FD08C"
    success-foreground: "#0E0D0D"
    warning: "#FFB85C"
    warning-foreground: "#0E0D0D"
    disabled: "#2A2726"
    disabled-foreground: "#9A948E"
    focus-inner: "#0E0D0D"
    focus-outer: "#FFFFFF"
    focus-halo: "#FFFFFF"
    overlay: "rgba(0,0,0,.7)"
    stage: "#111010"
    stage-foreground: "#F4F1EC"
    stage-muted: "#B4AEA7"
    stage-card: "#2F2D2C"
  pop:
    lime: "#C5F035"
    lime-foreground: "#111010"
    yellow: "#F4FF1A"
    yellow-foreground: "#111010"
    orange: "#FF6A13"
    orange-foreground: "#111010"
    blue: "#1F3BFF"
    blue-foreground: "#FFFFFF"
typography:
  families:
    display: "\"Inter Tight\", \"Helvetica Neue\", Arial, sans-serif"
    body: "Inter, system-ui, -apple-system, \"Segoe UI\", sans-serif"
    serif: "\"Instrument Serif\", Georgia, \"Times New Roman\", serif"
    label: "Archivo, \"Arial Black\", sans-serif"
  scale:
    small: { size: 14px, lineHeight: 1.5 }
    body: { size: 16px, lineHeight: 1.55 }
    body-lg: { size: 18px, lineHeight: 1.6 }
    h3: { size: 20px, lineHeight: 1.2 }
    h2: { size: 28px, lineHeight: 1.1 }
    h1: { size: 40px, lineHeight: 1.05 }
    display: { size: 64px, lineHeight: 0.95 }
    display-lg: { size: 96px, lineHeight: 0.92 }
rounded:
  sm: 6px
  md: 12px
  lg: 16px
  xl: 24px
  full: 999px
spacing:
  control-sm: 44px
  control: 44px
  control-lg: 68px
  input: 44px
  focus-ring: 2px
  row: 48px
  row-compact: 40px
motion:
  fast: 150ms
  ease: "cubic-bezier(.2,.7,.2,1)"
charts:
  light:
    series-1: "#00918A"
    series-2: "#1F3BFF"
    series-3: "#D45A12"
    series-4: "#8B3FD9"
    ink: "#111010"
    muted: "#8C8680"
    grid: "#E3DED8"
    axis: "#76716C"
  dark:
    series-1: "#00B3A3"
    series-2: "#6F82FF"
    series-3: "#E8701F"
    series-4: "#B07AF0"
    ink: "#F4F1EC"
    muted: "#7A746E"
    grid: "#2E2B29"
    axis: "#8A847E"
dense:
  scale:
    small: { size: 13px, lineHeight: 1.4 }
    body: { size: 14px, lineHeight: 1.45 }
    body-lg: { size: 16px, lineHeight: 1.5 }
    h3: { size: 16px, lineHeight: 1.3 }
    h2: { size: 20px, lineHeight: 1.2 }
    h1: { size: 28px, lineHeight: 1.1 }
  spacing:
    control-sm: 44px
    control: 44px
    control-lg: 44px
    input: 44px
    row: 40px
    row-compact: 32px
---
<!-- GENERATED from tokens/tokens.json by scripts/build-design-md.mjs. Edit tokens.json or this script, not this file. -->

# nickbeese-ui

## Overview
Nick's personal design system, used for every interface made for him. Premium, bold and playful, inspired by vanschneider.com, the New York Times, Apple, GOV.UK, Monocle and Soho House: editorial confidence with total clarity. The full rules, process and review kit live in `brain/` (start with `CONSTITUTION.md`). Accessibility is the floor: WCAG 2.2 AA always, AAA where it costs little.

## Colors
Ink (near-black / off-white) is the main action colour. The brand is black and white: big areas are white, warm grey or ink, and the `brand` fill is a calm grey `#E3DED8`. Links are ink and underlined. Loud colours (lime, neon yellow, tangerine, electric blue) are a budget: one or two per view, as bands, tags or a single loud button. Red is for errors only; success (green) and warning (amber) always come with an icon and a word. Charts use their own tested series order (deep aqua, electric blue, deep tangerine, violet). Pink is never used. **White never touches yellow.** Neutrals are warm. Light and dark themes are both designed.

## Typography
Inter Tight for headings (700 to 800), Inter for body (16px / 1.55), Archivo 600 at 125% width in caps for labels, Instrument Serif italic for one or two accent words inside big headings. All free (OFL). Dense tools use a smaller scale: add `class="dense"` (see `brain/modes/dense.md`).

## Layout
4px base, mostly multiples of 8. Editorial grid: 12 columns desktop, 4 mobile. Sections separated by a 2px ink rule with a caps label. 45 to 75 characters per line for reading. Reflows at 320px and 200% zoom.

## Elevation & Depth
Mostly flat. Cards use a 1px border, not shadows. Dialogs and menus use a 1px ink border and a soft shadow, centred with 16px around them. Dark mode surfaces get lighter as they rise.

## Shapes
Soft rectangles, never pills: 6px tags, 12px buttons and inputs, 16px cards, 24px dialogs; full radius only for avatars, radios and switches. Buttons, drop lists and inputs are all 44px tall with 1px outlines, as wide as their content and never full width; one 68px hero button may stand alone on a Loud page.

## Motion & Micro-interaction
150ms state changes, 200 to 250ms panels, ease `cubic-bezier(.2,.7,.2,1)`. Motion explains; one playful moment per flow in Loud mode. Reduced motion means no motion. No bounce easing in product UI.

## Voice & Content Strategy
Plain with a playful edge. Plain when people are getting something done or fixing a problem; personality in headlines, empty states and brand moments. Never joke in errors or about money or data. Buttons are verbs, sentence case, front-loaded. See `brain/rules/content.md`.

## Components
21 shadcn/ui-based components in `registry/default/ui/`: button, label, input, textarea, select, field-error, checkbox, radio-group, switch, segmented, tabs, card, dialog, delete-footer, dropdown-menu, tooltip, sonner (toasts), badge, avatar, table, alert. Plus a Dense dashboard kit: dashboard-shell, page-header, stat-tile, sparkline, chart-card, line-chart, bar-chart, status-badge, empty-state, activity-list. Install from the shadcn registry in `public/r/`. Focus: a 2px gap then a 2px ring (ink in light, white in dark); fields get one 2px line hugging the edge; on bright fills a 2px ink ring. Selected tabs and filters are bold with a 3px ink line, never a solid fill. Statuses are a plain icon and word. Errors use a warning triangle. Save stays in view; Delete is last and asks first. Finished items get a green tick and a strikethrough.

## Do's and Don'ts
- Do use tokens; don't hard-code colours.
- Do keep one loud thing per view; don't scatter the palette.
- Do write real copy; don't use lorem ipsum.
- Do design every state (empty, loading, error, long text, 320px, dark).
- Don't put white on yellow, use aqua backgrounds, or remove focus rings.
- Don't drift toward the anti-references: generic SaaS gradients, ad clutter, pale low-contrast UI, stock photos, dark patterns.
