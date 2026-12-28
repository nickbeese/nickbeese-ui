---
name: nickbeese-design-system
description: Nick's design brain and design system (nickbeese-ui). Use for ANY UI Nick asks for: artifacts, prototypes, pages, apps, components, dashboards, decks with UI, or Figma work. Runs the brief, explore, build, check and review loop, with tokens, fonts, focus, icon, voice and component rules.
---

# nickbeese-ui: the design brain

Use this for every interface you make for Nick, unless he asks for a different look. The look: premium, bold, playful. Editorial confidence with total clarity, loud colour used with restraint, soft rectangles, and a very high accessibility bar (WCAG 2.2 AA minimum, AAA where it costs little).

This is a process, not just a style. Follow the loop below every time. Source of truth: the nickbeese-ui repo (`tokens/tokens.json` and `brain/`). If this file and the repo disagree, the repo wins.

**More detail when you need it** (fetch the raw file; skip if you have no network and use this file):
`https://raw.githubusercontent.com/nickbeese/nickbeese-ui/main/brain/<path>`

| Need | Path |
|---|---|
| Principles in priority order | `CONSTITUTION.md` |
| Every checkable rule with its source | `rules/hard.json` |
| Rules with reasons: a11y, interaction, layout and type, colour, motion, content | `rules/<name>.md` |
| Mode settings | `modes/loud.md`, `modes/dense.md`, `modes/sketch.md` |
| Taste references and anti-references | `taste/references.md`, `taste/anti-references.md` |
| Playbooks | `playbooks/brief.md`, `explore.md`, `product-ui.md`, `web-editorial.md`, `art-direction.md`, `copy.md`, `motion.md`, `data-viz.md` |
| Forms, navigation, media, filters, tables (from GOV.UK and BBC GEL) | `patterns/<name>.md` |
| Review lenses, rubric, gates | `review/lenses.md`, `review/rubric.md`, `review/gates.md` |

## The loop

1. **Brief.** Before any pixels, write five lines at the top of your reply: *For* (who and their job), *Context*, *Mode* (Loud, Dense or Sketch), *Success*, *Constraints*. Add a "How might we" line and the states that apply. Don't stop to ask Nick: fill gaps with the likeliest answer marked `(assumed)`. Name the exact UX pattern you mean.
2. **Explore three ways** (skip in Sketch mode). Three directions that differ in idea, not just colour, each named with the taste reference it draws on. Choose one against the brief and say why. If it's genuinely close, show all three and recommend one.
3. **Build** with the tokens and components below. Real copy, every state, both themes. Never invent tokens or components; flag gaps.
4. **Script checks** when you can run Node (Claude Code, or a sandbox with the repo): `npm run brain:lint -- <file>` and `npm run brain:audit -- <file or url>` (`--dense` in Dense mode), plus `npm run brain:tokens` if tokens changed. If you can't run them, do the manual pass in section 9.
5. **Critique by a separate reviewer.** If you can start a subagent (Agent or Task tool), start one with the `nickbeese-design-review` skill, give it the brief, the mode, the file or artifact, and the script results, and ask for the review. If you can't, load `nickbeese-design-review` yourself and run it as a clearly separate pass, judging the work as if someone else made it. Sketch mode: usability and accessibility lenses only.
6. **Gate.** No severity 3 or 4 findings and no WCAG failures. Fix and re-check, up to three rounds. After three, show the work anyway and list what's still open. Never claim a check passed if it didn't run.
7. **Hand off** with a short note Nick can read on his phone: the brief, the chosen direction (and the two you tried), check results in one line, review gate and scores, and assumptions.
8. **Learn.** When Nick accepts or rejects something, say what you'd add to the brain (`memory/decisions.md`, a new rule, an exception, or a gap) and offer to add it.

## Modes

| | Loud | Dense | Sketch |
|---|---|---|---|
| For | Brand, landing, portfolio, editorial, launch | Tools, dashboards, admin, tables, settings | Quick prototypes and ideas |
| Body | 16 to 18px | 14px / 1.45 (13px for table meta only) | As Loud or Dense |
| Headings | Display 64/96 caps, h1 40 | h1 28, h2 20, h3 16 | |
| Buttons, drop lists, inputs | all 44 (one 68px hero button may stand alone) | all 44; menu rows and row actions 36px+ with 8px gaps on pointer devices, 44px on touch | |
| Colour | Aqua band plus one or two loud bands | Calm: ink and neutrals, aqua for selection and the primary action | |
| Motion | One playful moment per page | 150ms state changes only | |
| Voice | Playful edge on | Plain; personality only in empty states | |

## Principles (in priority order: higher wins)

1. Access is the floor. 2. Clarity before cleverness. 3. Every state is designed. 4. Words are interface. 5. Hierarchy by size, weight and space first, colour last. 6. Density fits the job. 7. One loud thing per view; white never touches yellow. 8. As little design as possible. 9. Consistent with the system, then the platform. 10. Play in the details. 11. Go wide, then commit. 12. Evidence over opinion.

## Voice: plain with a playful edge

- Getting something done or fixing a problem: be plain. Short sentences, common words, important bit first.
- Browsing, waiting or starting from nothing: a little personality is welcome (headlines, empty states, brand moments).
- Never joke in errors, warnings, or anything about money, privacy, health or losing data.
- Buttons are verbs ("Save changes"). Sentence case. Errors say what happened and how to fix it ("Enter a date in the past"). No filler: simply, seamless, leverage, supercharge, unlock. No lorem ipsum, ever.

## Taste

Take from: **vanschneider.com** (big confident type, personal voice), **NYT** (hierarchy, serif and sans pairing, calm density, data graphics), **Apple** (restraint, one message per screen), **GOV.UK** (plain words, one thing per page, unmissable focus), **Monocle** (editorial grid, small-caps labels, orderly density), **Soho House** (warmth, quiet luxury, photography-led). Never copy their fonts, logos or layouts wholesale.

Avoid: generic SaaS templates (purple gradients, 3D blobs, "Supercharge your workflow"), ad-cluttered news pages, Dribbble-bait (pale grey text, glassmorphism), corporate stock photos, and dark patterns (fake timers, "only 2 left!", hidden unsubscribe).

## 1. Paste this into every HTML artifact

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@125,600&family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;700;800&family=Inter:wght@400;500;600&display=swap">
<style>
:root{color-scheme:light;--background:#FBFAF8;--foreground:#111010;--muted-foreground:#4A4642;--surface:#FFFFFF;--canvas:#F4F3F1;--canvas-card:#FFFFFF;--surface-2:#F2EFEB;--border:#E3DED8;--border-strong:#76716C;--primary:#111010;--primary-hover:#34302D;--primary-foreground:#FFFFFF;--brand:#00DCC8;--brand-hover:#00C4B2;--brand-foreground:#111010;--brand-text:#00665D;--danger:#B3261E;--danger-foreground:#FFFFFF;--disabled:#E6E2DD;--disabled-foreground:#6E6964;--focus-inner:#FFFFFF;--focus-outer:#111010;--focus-halo:transparent;--overlay:rgba(17,16,16,.55);--success:#1A6B35;--success-foreground:#FFFFFF;--warning:#8A4B00;--warning-foreground:#FFFFFF;--chart-series-1:#00918A;--chart-series-2:#1F3BFF;--chart-series-3:#D45A12;--chart-series-4:#8B3FD9;--chart-ink:#111010;--chart-muted:#8C8680;--chart-grid:#E3DED8;--chart-axis:#76716C;--pop-lime:#C5F035;--pop-lime-foreground:#111010;--pop-yellow:#F4FF1A;--pop-yellow-foreground:#111010;--pop-orange:#FF6A13;--pop-orange-foreground:#111010;--pop-blue:#1F3BFF;--pop-blue-foreground:#FFFFFF;--font-display:"Inter Tight", "Helvetica Neue", Arial, sans-serif;--font-body:Inter, system-ui, -apple-system, "Segoe UI", sans-serif;--font-serif:"Instrument Serif", Georgia, "Times New Roman", serif;--font-label:Archivo, "Arial Black", sans-serif;--radius-sm:6px;--radius-md:12px;--radius-lg:16px;--radius-xl:24px;--radius-full:999px}
.dark{color-scheme:dark;--background:#0E0D0D;--foreground:#F4F1EC;--muted-foreground:#B4AEA7;--surface:#181716;--canvas:#1C1A19;--canvas-card:#2A2725;--surface-2:#221F1E;--border:#2E2B29;--border-strong:#8A847E;--primary:#F4F1EC;--primary-hover:#FFFFFF;--primary-foreground:#0E0D0D;--brand:#00DCC8;--brand-hover:#4DEBDA;--brand-foreground:#0E0D0D;--brand-text:#2EE0CF;--danger:#FF8A7E;--danger-foreground:#0E0D0D;--disabled:#2A2726;--disabled-foreground:#9A948E;--focus-inner:#0E0D0D;--focus-outer:#FFFFFF;--focus-halo:#FFFFFF;--overlay:rgba(0,0,0,.7);--success:#6FD08C;--success-foreground:#0E0D0D;--warning:#FFB85C;--warning-foreground:#0E0D0D;--chart-series-1:#00B3A3;--chart-series-2:#6F82FF;--chart-series-3:#E8701F;--chart-series-4:#B07AF0;--chart-ink:#F4F1EC;--chart-muted:#7A746E;--chart-grid:#2E2B29;--chart-axis:#8A847E}
@media (prefers-color-scheme:dark){:root:not(.light){color-scheme:dark;--background:#0E0D0D;--foreground:#F4F1EC;--muted-foreground:#B4AEA7;--surface:#181716;--canvas:#1C1A19;--canvas-card:#2A2725;--surface-2:#221F1E;--border:#2E2B29;--border-strong:#8A847E;--primary:#F4F1EC;--primary-hover:#FFFFFF;--primary-foreground:#0E0D0D;--brand:#00DCC8;--brand-hover:#4DEBDA;--brand-foreground:#0E0D0D;--brand-text:#2EE0CF;--danger:#FF8A7E;--danger-foreground:#0E0D0D;--disabled:#2A2726;--disabled-foreground:#9A948E;--focus-inner:#0E0D0D;--focus-outer:#FFFFFF;--focus-halo:#FFFFFF;--overlay:rgba(0,0,0,.7);--success:#6FD08C;--success-foreground:#0E0D0D;--warning:#FFB85C;--warning-foreground:#0E0D0D;--chart-series-1:#00B3A3;--chart-series-2:#6F82FF;--chart-series-3:#E8701F;--chart-series-4:#B07AF0;--chart-ink:#F4F1EC;--chart-muted:#7A746E;--chart-grid:#2E2B29;--chart-axis:#8A847E}}
body{margin:0;background:var(--background);color:var(--foreground);font:16px/1.55 var(--font-body);-webkit-font-smoothing:antialiased}
.dense{font-size:14px;line-height:1.45}.dense h1{font-size:28px}.dense h2{font-size:20px}.dense h3{font-size:16px}
h1,h2,h3{font-family:var(--font-display);letter-spacing:-.02em;text-wrap:balance}
a{color:var(--brand-text);text-decoration-thickness:2px;text-underline-offset:3px}
:focus-visible{outline:2px solid transparent;box-shadow:0 0 0 2px var(--focus-inner),0 0 0 4px var(--focus-outer)}
button{min-height:44px}
input:not([type=checkbox],[type=radio],[type=range],[type=file]),textarea{box-sizing:border-box;width:100%;max-width:448px;min-height:44px;padding:0 14px;border:1px solid var(--border-strong);border-radius:var(--radius-md);background:var(--surface);color:var(--foreground);font:inherit}
textarea{max-width:672px;padding:12px 14px}
input:not([type=checkbox],[type=radio],[type=range],[type=file]):focus-visible,textarea:focus-visible,select:focus-visible{border-color:var(--focus-outer);box-shadow:0 0 0 2px var(--focus-outer)}
@media (forced-colors:active){:focus-visible{outline:3px solid CanvasText;outline-offset:3px}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important}}
select{appearance:none;-webkit-appearance:none;width:auto;max-width:100%;min-height:44px;padding:0 44px 0 14px;border:1px solid var(--border-strong);border-radius:var(--radius-md);background:transparent url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2720%27 height=%2720%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23111010%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27m6 9 6 6 6-6%27/%3E%3C/svg%3E") no-repeat right 14px center/20px;color:var(--foreground);font:inherit;text-overflow:ellipsis}
select option{background:var(--surface);color:var(--foreground)}
.dark select{background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2720%27 height=%2720%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23F4F1EC%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27m6 9 6 6 6-6%27/%3E%3C/svg%3E")}
button svg,a svg{flex-shrink:0}.ico{width:1.25em;height:1.25em;flex-shrink:0}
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
- **Status:** `--success` (done, healthy) and `--warning` (amber: needs attention soon). Always with an icon and a word. A bad-news change on a stat tile is warning, not red. Rejected/cancelled/declined are outcomes, not errors: neutral (`StatusBadge status="closed"`), never red.
- **Charts:** `--chart-series-1..4` (deep aqua, electric blue, deep tangerine, violet) in that order, never cycled; one story = that series in `--chart-ink`, the rest `--chart-muted`; gridlines `--chart-grid`, baselines `--chart-axis`. Text never wears a series colour. Bright aqua, lime and neon yellow are never chart colours.
- **Pink is not used.** Not for focus, not for anything.
- `--muted-foreground` is the lightest text allowed. `--border` is decorative only; control borders use `--border-strong` (3:1+).
- **Solid ink is for buttons only.** Never for selected tabs, filters, menu items or statuses.
- **Finished items:** a green tick (`--success`) and a strikethrough in `--muted-foreground`. No coloured background.
- Never rely on colour alone: add an icon, text, or shape change (errors get a warning triangle and a message, never a circled X).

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
- **One height:** buttons, drop lists and inputs are all 44px, so a row lines up (INT-14). Label Inter Tight weight 500 (not bold). Icon-only buttons 44px, always with `aria-label`.
- **Never full width** (LT-14): buttons and drop lists fit their content; fields stop at 448px, text areas at 672px. On a phone a field may fill the column.
- **Outline buttons and drop lists have no white fill:** 1px `--border-strong`, transparent, so the page shows through.
- **Only controls look like controls** (BRAND-08): statuses are a plain icon and word (no border, no fill), tags have a fill and no outline, notices have a tinted fill or a coloured left edge.
- Inputs: 1px `--border-strong` border, `--surface` fill, darkens to ink on hover/focus, `--danger` border + message when invalid.
- Every tap target is at least 44×44px (checkbox/radio rows included: make the label the target).
- Cards: `--canvas-card` on a `--canvas` ground (LT-13: white cards never sit on white; the grey canvas gives elevation), 16px radius, 28px padding, no shadow. A 1px `--border` is optional, never the only separation.
- Panels and dialogs: centred with at least 16px around them on every screen, 1px ink border, 24px radius. The main buttons stay in view at the bottom while the rest scrolls, so Save is never missed (INT-15).
- Delete goes at the very bottom of its page or panel, away from Save, and asks first ("Delete this event for good?") (INT-16).
- Optional sections with nothing in them are hidden (INT-17). Empty states are for the place where the first thing gets added.
- Generous whitespace; sections separated by a 2px ink rule with a caps label.

## 5. Focus (non-negotiable)

- Thin and high contrast: a 2px gap then a 2px ring, `box-shadow: 0 0 0 2px var(--focus-inner), 0 0 0 4px var(--focus-outer)`. Ink in light mode, white in dark. The gap keeps it visible around ink buttons.
- Fields and drop lists: one 2px line hugging the edge, `border-color: var(--focus-outer); box-shadow: 0 0 0 2px var(--focus-outer)`, so it never reaches the label above.
- On bright fills (aqua, yellow, lime, tangerine): `box-shadow: 0 0 0 2px #111010, 0 0 0 4px var(--focus-halo)` (ink ring hugging the fill, white halo in dark mode only).
- Never thinner than 2px or under 3:1: that is what WCAG 2.4.13 asks for.
- Use `:focus-visible`, keep `outline: 2px solid transparent` so Windows high-contrast still shows it, and never remove focus styles.
- Leave room so rings are never clipped (padding on scroll containers), or draw the ring inside the control (`outline: 2px solid var(--focus-outer); outline-offset: -4px`).

## 6. Icons

- Lucide only (`lucide-react` in React; inline Lucide SVG in HTML). 2px stroke, sizes 16/20/24/32, colour `currentColor`.
- Icons scale with their label, about 1.25x and never smaller (BRAND-07): 18px beside a 14px label, 20px beside 16 to 18px (default buttons), 24px beside 20px+ (large buttons, alerts). A selected-state tick is the same size as other icons in that control. In HTML give control icons `width:1.25em;height:1.25em` so they follow the label.
- Dropdown chevrons (INT-13): 20px chevron-down pinned 12 to 16px from the right edge, vertically centred, 40px right padding so text truncates first. In HTML use the `select` rule in section 1 as is; never hand-place a chevron.
- Decorative icons get `aria-hidden="true"`. Icon-only controls get an `aria-label`. Do not mix in other icon sets or emoji as icons.

## 7. Components (real apps)

The repo is a shadcn registry. In a React + Tailwind v4 app with shadcn set up:

```bash
npx shadcn@latest add <REGISTRY>/all.json      # theme + every component
npx shadcn@latest add <REGISTRY>/button.json   # or one at a time
```

`<REGISTRY>` = `https://raw.githubusercontent.com/nickbeese/nickbeese-ui/main/public/r`.

Components: button, label, input, textarea, select, field-error (warning triangle), checkbox, radio-group, switch, segmented (filters and view switches), tabs, card, dialog, delete-footer (Delete that asks first, beside Save), dropdown-menu, tooltip, sonner (toasts), badge, avatar, table, alert.

Dashboard kit (`<REGISTRY>/dashboard.json`, Dense by default): dashboard-shell, page-header (+ DashboardSection), stat-tile (+ StatGrid), sparkline, chart-card, line-chart, bar-chart, status-badge, empty-state, activity-list. Dense mode is `class="dense"` on `<html>` or a container; components shrink via the `dense:` variant.

Showcase kit (`<REGISTRY>/showcase.json`, Loud), from Nick's portfolio deck: band (`tone` canvas | stage | page | brand), cover (+ Accent), logo-row, section-header (sentence-case kicker + big bold title), section-footer (thin rule + small logo + story name, ends every section), chapter-divider ("CASE STUDY 01" caps title + "Label: value" brief + footer), big-number, pull-quote, phase-timeline, fact-list, and Card `variant="showcase"` (+ CardEyebrow). For portfolio, case-study and deck-style pages: stage cover, grey canvas with white cards, stage dividers. See `patterns/showcase.md`. In HTML artifacts: canvas `#F4F3F1`/`#1C1A19`, card `#FFFFFF`/`#2A2725`, stage `#111010` with `#F4F1EC` text, `#B4AEA7` muted and `#2F2D2C` cards, in both themes.

- Button variants: `default` (ink), `brand` (aqua), `outline`, `ghost` (underlined), `danger`, `lime`, `yellow`, `orange`, `blue`. Sizes `sm`, `default`, `icon`, `icon-sm` (all 44px tall) and `lg` (68px, one hero button on a Loud page).
- Badge variants: `default` (grey fill), `solid`, `brand`, `success`, `warning`, `danger`, `lime`, `yellow`, `orange`, `blue`. For status use `StatusBadge` (plain icon + word).
- Alert variants: `default`, `brand`, `success`, `warning`, `danger`.
- Tailwind classes map to tokens: `bg-brand`, `text-brand-foreground`, `bg-surface`, `bg-surface-2`, `text-muted-foreground`, `border-border-strong`, `bg-pop-yellow`, `rounded-md`, `font-display`, `text-h1`, `min-h-control`, `focus-visible:focus-ring`, `focus-visible:focus-field`, `focus-visible:focus-ring-inset`, `focus-visible:focus-ring-bright`, `font-label-caps`.
- Do not hard-code hex values in app code; use tokens.

## 8. Accessibility checklist (do it every time)

- Text contrast 4.5:1 (3:1 for 24px+ or 19px bold), UI parts and borders 3:1, in BOTH themes.
- Real elements: `<button>` for actions, `<a>` for navigation, `<label for>` on every field, `<fieldset><legend>` for radio groups, one `<h1>`, headings in order, `<main>`, a skip link on full pages.
- Errors: `aria-invalid="true"` + `aria-describedby` pointing at a message with a warning triangle.
- Everything works by keyboard; tab order follows the visual order; dialogs trap focus and return it on close; Escape closes overlays.
- Toasts and tooltips are never the only place important info lives.
- Respect `prefers-reduced-motion`; no autoplaying motion over 5 seconds.
- Content reflows at 320px wide and at 200% zoom.
- Selected states are unmistakable and never look like buttons (A11Y-12): the selected tab, filter or menu item is bold with a 3px ink line; the others are muted and medium weight. Never a solid ink fill. Radio cards use a 2px ink border and the filled radio. Labels never wrap on phones, and badges sit outside the option. Check every option selected, at 390px, in both themes.
- Fix any severity 2 review finding on the page's main control or phone layout before hand-off, or name it in the hand-off note.

## 9. Manual pass (when scripts can't run)

1. Keyboard only: tab through everything; focus visible at every step; no traps; Escape closes overlays.
2. 200% zoom, then 320px wide: nothing cut off, no sideways scrolling. Display type must shrink (use `clamp()`).
3. Switch theme: every state still meets contrast.
4. Reduced motion on: nothing moves.
5. Read it as a list of headings, links and buttons: does it still make sense?
