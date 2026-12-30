// Turns tokens/tokens.json into:
//   1. src/styles/tokens.css  – CSS variables (light, dark, auto) used by the demo and by Claude artifacts
//   2. the "theme" item inside registry.json – so `shadcn add` installs the same variables into new apps
// Run with: npm run tokens
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const t = JSON.parse(readFileSync(join(root, "tokens/tokens.json"), "utf8"));
const skip = (k) => k.startsWith("$");

// ---- colour variables -------------------------------------------------------
const light = {};
const dark = {};
for (const [name, v] of Object.entries(t.color)) {
  if (skip(name)) continue;
  light[name] = v.light;
  dark[name] = v.dark;
}
// data-viz colours (COL-06): chart-series-1..4, chart-ink, chart-muted, chart-grid, chart-axis
for (const [name, v] of Object.entries(t.chart ?? {})) {
  if (skip(name)) continue;
  light[`chart-${name}`] = v.light;
  dark[`chart-${name}`] = v.dark;
}
// shadcn-compatible aliases so stock shadcn components and blocks still look right
const aliases = {
  card: "var(--surface)",
  "card-foreground": "var(--foreground)",
  popover: "var(--surface)",
  "popover-foreground": "var(--foreground)",
  secondary: "var(--surface-2)",
  "secondary-foreground": "var(--foreground)",
  muted: "var(--surface-2)",
  accent: "var(--surface-2)",
  "accent-foreground": "var(--foreground)",
  destructive: "var(--danger)",
  "destructive-foreground": "var(--danger-foreground)",
  input: "var(--border-strong)",
  ring: "var(--focus-outer)",
};
// loud colours are the same in both themes
const pops = {};
for (const [name, v] of Object.entries(t.pop)) {
  if (skip(name)) continue;
  pops[`pop-${name}`] = v.value;
  pops[`pop-${name}-foreground`] = v.foreground;
}

// ---- non-colour variables ---------------------------------------------------
const theme = {};
for (const [k, v] of Object.entries(t.font)) if (!skip(k)) theme[`font-${k}`] = v;
for (const [k, v] of Object.entries(t.radius)) theme[`radius-${k}`] = v;
for (const [k, v] of Object.entries(t.text)) {
  theme[`text-${k}`] = v.size;
  theme[`text-${k}--line-height`] = v.lineHeight;
}
for (const [k, v] of Object.entries(t.size)) theme[`spacing-${k}`] = v;
theme["ease-ds"] = t.motion.ease;
theme["duration-fast"] = t.motion.fast;

// Dense mode: the same variable names, smaller values, scoped to .dense
const denseVars = {};
for (const [k, v] of Object.entries(t.dense?.text ?? {})) {
  denseVars[`text-${k}`] = v.size;
  denseVars[`text-${k}--line-height`] = v.lineHeight;
}
for (const [k, v] of Object.entries(t.dense?.size ?? {})) denseVars[`spacing-${k}`] = v;
// Tailwind's own text-sm / text-base / text-lg also shrink inside .dense, so stock classes follow along
for (const [tw, ours] of [["sm", "small"], ["base", "body"], ["lg", "body-lg"]]) {
  const v = t.dense?.text?.[ours];
  if (v) { denseVars[`text-${tw}`] = v.size; denseVars[`text-${tw}--line-height`] = v.lineHeight; }
}
const denseBase = { "font-size": "var(--text-body)", "line-height": "var(--text-body--line-height)" };

const decl = (obj, indent = "  ") =>
  Object.entries(obj).map(([k, v]) => `${indent}--${k}: ${v};`).join("\n");

// ---- focus rings (A11Y-04) ----------------------------------------------------
const w = parseFloat(t.size["focus-ring"]);
const ring = `0 0 0 ${w}px var(--focus-inner), 0 0 0 ${w * 2}px var(--focus-outer)`;
const ringField = `0 0 0 ${w}px var(--focus-outer)`;
const ringBright = `0 0 0 ${w}px #111010, 0 0 0 ${w * 2}px var(--focus-halo)`;

// ---- shared CSS (utilities + base) -------------------------------------------
const sharedCss = `
/* Focus ring: a 2px gap, then a 2px ring. Never pink. */
@utility focus-ring {
  outline: 2px solid transparent;
  outline-offset: 2px;
  box-shadow: ${ring};
}
/* Fields: one solid line that hugs the edge, so it never reaches the label above. */
@utility focus-field {
  outline: 2px solid transparent;
  border-color: var(--focus-outer);
  box-shadow: ${ringField};
}
/* Inside a container that clips its edges: the ring is drawn inside the control, so none of it is cut off. */
@utility focus-ring-inset {
  outline: 2px solid var(--focus-outer);
  outline-offset: -4px;
}
/* For bright fills (yellow, lime, orange): ink ring hugging the fill,
   white halo outside in dark mode only. Keeps white away from yellow. */
@utility focus-ring-bright {
  outline: 2px solid transparent;
  outline-offset: 2px;
  box-shadow: ${ringBright};
}
@utility font-label-caps {
  font-family: var(--font-label);
  font-stretch: 125%;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

@layer base {
  * { border-color: var(--border); }
  html { -webkit-text-size-adjust: 100%; }
  body {
    background: var(--background);
    color: var(--foreground);
    font-family: var(--font-body);
    font-size: var(--text-body);
    line-height: var(--text-body--line-height);
    -webkit-font-smoothing: antialiased;
  }
  h1, h2, h3, h4 { font-family: var(--font-display); letter-spacing: -0.02em; text-wrap: balance; }
  a { color: var(--brand-text); text-decoration-line: underline; text-decoration-thickness: 2px; text-underline-offset: 3px; }
  :focus-visible { outline: 2px solid transparent; }
  a:focus-visible { box-shadow: ${ring}; border-radius: 4px; }
  ::selection { background: var(--brand); color: var(--brand-foreground); }
  @media (forced-colors: active) {
    :focus-visible { outline: 3px solid CanvasText !important; outline-offset: 3px; }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
  }
}
`;

// ---- 1. tokens.css -------------------------------------------------------------
const tokensCss = `/* GENERATED from tokens/tokens.json by scripts/build-tokens.mjs. Do not edit by hand. */

:root {
  color-scheme: light;
${decl(light)}
${decl(pops)}
${decl(aliases)}
${decl(theme)}
}

/* Dark mode: add class="dark" to <html>, or let the OS decide (unless class="light"). */
.dark {
  color-scheme: dark;
${decl(dark)}
}
@media (prefers-color-scheme: dark) {
  :root:not(.light) {
    color-scheme: dark;
${decl(dark, "    ")}
  }
}

/* Dense mode: class="dense" on <html> or any container. Same names, tool-sized values. */
.dense {
${decl(denseVars)}
${Object.entries(denseBase).map(([k, v]) => `  ${k}: ${v};`).join("\n")}
}
`;
writeFileSync(join(root, "src/styles/tokens.css"), tokensCss);
// Standalone copy with fonts, for plain HTML pages and Claude artifacts (no Tailwind needed)
mkdirSync(join(root, "public"), { recursive: true });
writeFileSync(
  join(root, "public/tokens.css"),
  `@import url("${t.font.$googleFontsUrl}");\n${tokensCss}${sharedCss.replace(/@utility ([\w-]+)/g, ".$1").replace(/@layer base \{([\s\S]*)\}\s*$/, "$1")}`
);

// Tailwind mapping (@theme inline) so classes like bg-brand, text-muted-foreground, rounded-md work
const colorNames = [...Object.keys(light), ...Object.keys(pops), ...Object.keys(aliases)];
const themeInline = `/* \`dense:\` variant: styles that apply inside a .dense container. */
@custom-variant dense (&:where(.dense, .dense *));

@theme inline {
${colorNames.map((n) => `  --color-${n}: var(--${n});`).join("\n")}
}
/* Non-colour tokens are plain values (a var() pointing at itself would be circular). */
@theme {
${decl(theme)}
}
`;
writeFileSync(join(root, "src/styles/theme.css"), `/* GENERATED. Tailwind v4 theme mapping. */\n${themeInline}\n${sharedCss}`);

const resolve = (obj, scheme) =>
  Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, v.replace(/^var\(--([\w-]+)\)$/, (_, n) => scheme[n])]))

// ---- 2. registry theme item ----------------------------------------------------
const scaled = (k) => k.startsWith("text-") || k.startsWith("spacing-")
const regTheme = Object.fromEntries(Object.entries(theme).map(([k, v]) => [k, scaled(k) ? `var(--scale-${k})` : v]))
const scaleDefaults = Object.fromEntries(Object.entries(theme).filter(([k]) => scaled(k)).map(([k, v]) => [`scale-${k}`, v]))
const regDense = {
  ...Object.fromEntries(
    Object.entries(denseVars).map(([k, v]) => [/^text-(sm|base|lg)(--|$)/.test(k) ? `--${k}` : `--scale-${k}`, v])
  ),
  ...denseBase,
}

const reg = JSON.parse(readFileSync(join(root, "registry.json"), "utf8"));
const themeItem = {
  name: "theme",
  type: "registry:theme",
  title: "Theme (tokens, fonts, focus ring)",
  description: "All colour, font, radius, size and focus tokens for light and dark mode. Install this first.",
  dependencies: ["tw-animate-css"],
  // Registry gets literal values for aliases: shadcn only maps values it recognises as colours.
  // shadcn writes `theme` into @theme inline (values baked into utilities), so the sizes Dense mode
  // changes point at --scale-* variables instead, which .dense can override at runtime.
  cssVars: {
    theme: regTheme,
    light: { ...light, ...pops, ...resolve(aliases, light), ...scaleDefaults },
    dark: { ...dark, ...resolve(aliases, dark) },
  },
  css: {
    "@utility focus-ring": {
      outline: "2px solid transparent",
      "outline-offset": "2px",
      "box-shadow": ring,
    },
    "@utility focus-field": {
      outline: "2px solid transparent",
      "border-color": "var(--focus-outer)",
      "box-shadow": ringField,
    },
    "@utility focus-ring-inset": {
      outline: "2px solid var(--focus-outer)",
      "outline-offset": "-4px",
    },
    "@utility focus-ring-bright": {
      outline: "2px solid transparent",
      "outline-offset": "2px",
      "box-shadow": ringBright,
    },
    "@utility font-label-caps": {
      "font-family": "var(--font-label)",
      "font-stretch": "125%",
      "font-weight": "600",
      "text-transform": "uppercase",
      "letter-spacing": "0.06em",
    },
    "@custom-variant dense (&:where(.dense, .dense *))": {},
    ".dense": regDense,
    "@layer base": {
      body: { "font-family": "var(--font-body)", "font-size": "var(--text-body)", "line-height": "var(--text-body--line-height)" },
      "h1, h2, h3, h4": { "font-family": "var(--font-display)", "letter-spacing": "-0.02em" },
      ":focus-visible": { outline: "2px solid transparent" },
      "a:focus-visible": {
        "box-shadow": ring,
        "border-radius": "4px",
      },
      "@media (forced-colors: active)": {
        ":focus-visible": { outline: "3px solid CanvasText !important", "outline-offset": "3px" },
      },
    },
  },
};
reg.items = [themeItem, ...reg.items.filter((i) => i.name !== "theme")];
writeFileSync(join(root, "registry.json"), JSON.stringify(reg, null, 2) + "\n");
console.log(`tokens: ${colorNames.length} colours, ${Object.keys(theme).length} other tokens → tokens.css, theme.css, registry.json`);
