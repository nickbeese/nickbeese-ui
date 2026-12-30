# nickbeese-ui

Nick's personal design system: colours, fonts, focus rings and ready-made React components, in light and dark mode. Bold, playful, premium, and built to a very high accessibility bar.

**Live preview of every component:** run it locally (below) or see the GitHub Pages demo once it's switched on.

## What's in here (plain English)

| Folder | What it is |
|---|---|
| `tokens/tokens.json` | **The one file to edit.** Every colour, font, size and corner radius lives here. |
| `scripts/` | Small scripts that turn `tokens.json` into CSS other code can use. |
| `src/styles/` | The generated CSS (don't edit by hand; run `npm run tokens`). |
| `registry/default/ui/` | The 21 components (button, input, dialog…) plus 10 dashboard blocks (stat tile, charts, app shell…) and 10 showcase blocks (cover, chapter divider, big number, phase timeline…). Built on shadcn/ui + Radix, restyled with our tokens. |
| `public/r/` | The "registry": one JSON file per component, so any new app can install them with one command. |
| `public/tokens.css` | One stylesheet with every token + fonts, for plain HTML pages. |
| `brain/` | **The design brain:** principles, rules with sources, modes, taste, playbooks, patterns, the review kit and check scripts. Start with [`brain/README.md`](brain/README.md). |
| `skills/` | Two Claude skills: `nickbeese-design-system` (the front door for any UI) and `nickbeese-design-review` (the reviewer). |
| `demo/` | The preview page showing every component (`#/`) a sample dashboard (`#/dashboard`) and a showcase page (`#/showcase`). |

## Use it in a new app

Needs a React app with Tailwind v4 and shadcn set up (`npx shadcn@latest init`). Then:

```bash
# everything: theme + all components
npx shadcn@latest add https://raw.githubusercontent.com/nickbeese/nickbeese-ui/main/public/r/all.json

# or just what you need (the theme comes along automatically)
npx shadcn@latest add https://raw.githubusercontent.com/nickbeese/nickbeese-ui/main/public/r/button.json

# the dashboard kit: theme + app shell, stat tiles, charts, status badges, empty states, activity feed
npx shadcn@latest add https://raw.githubusercontent.com/nickbeese/nickbeese-ui/main/public/r/dashboard.json
# the showcase kit: grey canvas + white cards, dark cover and case-study dividers, slide headers and footers, big numbers, quotes, phase timeline
npx shadcn@latest add https://raw.githubusercontent.com/nickbeese/nickbeese-ui/main/public/r/showcase.json
```

**Dense mode** (tools and dashboards): add `class="dense"` to `<html>` or any container. Text, buttons, inputs and table rows shrink to the Dense sizes (14px body, 44px buttons and inputs). `DashboardShell` turns it on for you.

Add the fonts once, in your `index.html` `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@125,600&family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;700;800&family=Inter:wght@400;500;600&display=swap">
```

Dark mode: add `class="dark"` to `<html>`.

Tip: save a shortcut in your app's `components.json` so you can type `npx shadcn add @nick/button`:

```json
"registries": { "@nick": "https://raw.githubusercontent.com/nickbeese/nickbeese-ui/main/public/r/{name}.json" }
```

## Use it in a plain HTML page

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/nickbeese/nickbeese-ui@main/public/tokens.css">
```

Then use `var(--brand)`, `var(--font-display)` and so on.

## Change the design

1. Edit `tokens/tokens.json`.
2. Run `npm run registry` (rebuilds the CSS and the registry files).
3. Commit and push. Apps pick up changes when you re-run `shadcn add`.

Adding a new component: put it in `registry/default/ui/`, add a line to `scripts/make-registry.mjs`, then run `node scripts/make-registry.mjs && npm run registry`.

## Work on it locally

```bash
npm install
npm run dev        # opens the preview page
npm run build      # checks types, rebuilds registry + demo
```

## Rules that matter

- **The brand is black and white.** Warm greys for calm areas, ink (black/off-white) for main buttons. No aqua backgrounds.
- **Never pair white with yellow.**
- **Red is for errors only. Pink isn't used.**
- **Focus rings:** thin: a 2px gap and a 2px ring, or one 2px line around a field. Never removed.
- **Controls:** buttons, drop lists and fields are all 44px tall, never full width. Solid ink is for buttons only.
- **Free fonts only:** Inter Tight, Inter, Instrument Serif, Archivo.
- **Icons:** Lucide, 2px stroke, 16/20/24/32.
- Tap targets at least 44px. Text contrast 4.5:1 in both themes.

Full rules: [`brain/`](brain/README.md) and [`skills/nickbeese-design-system/SKILL.md`](skills/nickbeese-design-system/SKILL.md).

## Check your work

```bash
npm run brain:check                  # contrast + brand rules on tokens, static lint on registry and demo
npm run brain:audit -- <url|file>    # render a page: axe WCAG 2.2 AA, focus rings, targets, reflow, screenshots
```

## Credits

Components adapted from [shadcn/ui](https://ui.shadcn.com) (MIT) on [Radix](https://www.radix-ui.com) (MIT). Icons by [Lucide](https://lucide.dev) (ISC). Fonts from Google Fonts (SIL OFL). Patterns in `brain/patterns/` adapt GOV.UK Design System and BBC GEL guidance under the Open Government Licence v3.0.
