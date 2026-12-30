// Builds brain/DESIGN.md from tokens/tokens.json, in Google Labs' open DESIGN.md format
// (YAML tokens in the front matter + prose sections), so any agent or tool can read Nick's identity.
// Run with: npm run tokens (called automatically)
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const t = JSON.parse(readFileSync(join(root, "tokens/tokens.json"), "utf8"));
const skip = (k) => k.startsWith("$");
const q = (v) => JSON.stringify(v);

const lines = [];
lines.push("---", 'version: alpha', 'name: nickbeese-ui', 'description: "Premium, bold, calm. Black and white, big type, soft rectangles, a very high accessibility bar."');
lines.push("colors:", "  light:");
for (const [k, v] of Object.entries(t.color)) if (!skip(k)) lines.push(`    ${k}: ${q(v.light)}`);
lines.push("  dark:");
for (const [k, v] of Object.entries(t.color)) if (!skip(k)) lines.push(`    ${k}: ${q(v.dark)}`);
lines.push("  pop:");
for (const [k, v] of Object.entries(t.pop)) if (!skip(k)) lines.push(`    ${k}: ${q(v.value)}`, `    ${k}-foreground: ${q(v.foreground)}`);
lines.push("typography:", "  families:");
for (const [k, v] of Object.entries(t.font)) if (!skip(k)) lines.push(`    ${k}: ${q(v)}`);
lines.push("  scale:");
for (const [k, v] of Object.entries(t.text)) lines.push(`    ${k}: { size: ${v.size}, lineHeight: ${v.lineHeight} }`);
lines.push("rounded:");
for (const [k, v] of Object.entries(t.radius)) lines.push(`  ${k}: ${v}`);
lines.push("spacing:");
for (const [k, v] of Object.entries(t.size)) lines.push(`  ${k}: ${v}`);
lines.push("motion:", `  fast: ${t.motion.fast}`, `  ease: ${q(t.motion.ease)}`);
lines.push("charts:", "  light:");
for (const [k, v] of Object.entries(t.chart ?? {})) if (!skip(k)) lines.push(`    ${k}: ${q(v.light)}`);
lines.push("  dark:");
for (const [k, v] of Object.entries(t.chart ?? {})) if (!skip(k)) lines.push(`    ${k}: ${q(v.dark)}`);
lines.push("dense:", "  scale:");
for (const [k, v] of Object.entries(t.dense?.text ?? {})) lines.push(`    ${k}: { size: ${v.size}, lineHeight: ${v.lineHeight} }`);
lines.push("  spacing:");
for (const [k, v] of Object.entries(t.dense?.size ?? {})) lines.push(`    ${k}: ${v}`);
lines.push("---", "");

const body = `<!-- GENERATED from tokens/tokens.json by scripts/build-design-md.mjs. Edit tokens.json or this script, not this file. -->

# nickbeese-ui

## Overview
Nick's personal design system, used for every interface made for him. Premium, bold and playful, inspired by vanschneider.com, the New York Times, Apple, GOV.UK, Monocle and Soho House: editorial confidence with total clarity. The full rules, process and review kit live in \`brain/\` (start with \`CONSTITUTION.md\`). Accessibility is the floor: WCAG 2.2 AA always, AAA where it costs little.

## Colors
Ink (near-black / off-white) is the main action colour. The brand is black and white: big areas are white, warm grey or ink, and the \`brand\` fill is a calm grey \`${t.color.brand.light}\`. Links are ink and underlined. Loud colours (lime, neon yellow, tangerine, electric blue) are a budget: one or two per view, as bands, tags or a single loud button. Red is for errors only; success (green) and warning (amber) always come with an icon and a word. Charts use their own tested series order (deep aqua, electric blue, deep tangerine, violet). Pink is never used. **White never touches yellow.** Neutrals are warm. Light and dark themes are both designed.

## Typography
Inter Tight for headings (700 to 800), Inter for body (16px / 1.55), Archivo 600 at 125% width in caps for labels, Instrument Serif italic for one or two accent words inside big headings. All free (OFL). Dense tools use a smaller scale: add \`class=\"dense\"\` (see \`brain/modes/dense.md\`).

## Layout
4px base, mostly multiples of 8. Editorial grid: 12 columns desktop, 4 mobile. Sections separated by a 2px ink rule with a caps label. 45 to 75 characters per line for reading. Reflows at 320px and 200% zoom.

## Elevation & Depth
Mostly flat. Cards use a 1px border, not shadows. Dialogs and menus use a 1px ink border and a soft shadow, centred with 16px around them. Dark mode surfaces get lighter as they rise.

## Shapes
Soft rectangles, never pills: 6px tags, 12px buttons and inputs, 16px cards, 24px dialogs; full radius only for avatars, radios and switches. Buttons, drop lists and inputs are all 44px tall with 1px outlines, as wide as their content and never full width; one 68px hero button may stand alone on a Loud page.

## Motion & Micro-interaction
150ms state changes, 200 to 250ms panels, ease \`${t.motion.ease}\`. Motion explains; one playful moment per flow in Loud mode. Reduced motion means no motion. No bounce easing in product UI.

## Voice & Content Strategy
Plain with a playful edge. Plain when people are getting something done or fixing a problem; personality in headlines, empty states and brand moments. Never joke in errors or about money or data. Buttons are verbs, sentence case, front-loaded. See \`brain/rules/content.md\`.

## Components
21 shadcn/ui-based components in \`registry/default/ui/\`: button, label, input, textarea, select, field-error, checkbox, radio-group, switch, segmented, tabs, card, dialog, delete-footer, dropdown-menu, tooltip, sonner (toasts), badge, avatar, table, alert. Plus a Dense dashboard kit: dashboard-shell, page-header, stat-tile, sparkline, chart-card, line-chart, bar-chart, status-badge, empty-state, activity-list. Install from the shadcn registry in \`public/r/\`. Focus: a 2px gap then a 2px ring (ink in light, white in dark); fields get one 2px line hugging the edge; on bright fills a 2px ink ring. Selected tabs and filters are bold with a 3px ink line, never a solid fill. Statuses are a plain icon and word. Errors use a warning triangle. Save stays in view; Delete is last and asks first. Finished items get a green tick and a strikethrough.

## Do's and Don'ts
- Do use tokens; don't hard-code colours.
- Do keep one loud thing per view; don't scatter the palette.
- Do write real copy; don't use lorem ipsum.
- Do design every state (empty, loading, error, long text, 320px, dark).
- Don't put white on yellow, use aqua backgrounds, or remove focus rings.
- Don't drift toward the anti-references: generic SaaS gradients, ad clutter, pale low-contrast UI, stock photos, dark patterns.
`;
writeFileSync(join(root, "brain/DESIGN.md"), lines.join("\n") + body);
console.log("design.md: brain/DESIGN.md");
