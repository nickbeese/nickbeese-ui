#!/usr/bin/env node
// Checks tokens/tokens.json against the brain's hard rules (A11Y-01..04, BRAND-01, BRAND-02, SYS-03).
// Deterministic, no dependencies. Exit code 1 if any check fails.
// Usage: node brain/review/scripts/check-tokens.mjs [--json]
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "../../..");
const t = JSON.parse(readFileSync(join(root, "tokens/tokens.json"), "utf8"));
const asJson = process.argv.includes("--json");

const hex = (h) => {
  const m = /^#([0-9a-f]{6})$/i.exec(h.trim());
  if (!m) return null;
  return [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16));
};
const lum = (rgb) => {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a, b) => {
  const [l1, l2] = [lum(hex(a)), lum(hex(b))].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};

const pop = Object.fromEntries(Object.entries(t.pop).filter(([k]) => !k.startsWith("$")));
const val = (name, theme) => {
  if (name.startsWith("pop-")) {
    const [, key, fg] = /^pop-(\w+)(-foreground)?$/.exec(name);
    return fg ? pop[key].foreground : pop[key].value;
  }
  if (name === "white") return "#FFFFFF";
  if (name === "ink") return "#111010";
  return t.color[name]?.[theme];
};

// [id, fg, bg, min, label]
const pairs = [
  ["A11Y-01", "foreground", "background", 4.5, "Body text on page"],
  ["A11Y-01", "foreground", "surface", 4.5, "Body text on card"],
  ["A11Y-01", "foreground", "surface-2", 4.5, "Body text on subtle panel"],
  ["A11Y-01", "muted-foreground", "background", 4.5, "Muted text on page"],
  ["A11Y-01", "muted-foreground", "surface", 4.5, "Muted text on card"],
  ["A11Y-01", "muted-foreground", "surface-2", 4.5, "Muted text on subtle panel"],
  ["A11Y-01", "primary-foreground", "primary", 4.5, "Primary button label"],
  ["A11Y-01", "primary-foreground", "primary-hover", 4.5, "Primary button label (hover)"],
  ["A11Y-01", "brand-foreground", "brand", 4.5, "Text on aqua"],
  ["A11Y-01", "brand-foreground", "brand-hover", 4.5, "Text on aqua (hover)"],
  ["A11Y-01", "brand-text", "background", 4.5, "Aqua text / links on page"],
  ["A11Y-01", "brand-text", "surface", 4.5, "Aqua text / links on card"],
  ["A11Y-01", "danger", "background", 4.5, "Error text on page"],
  ["A11Y-01", "danger-foreground", "danger", 4.5, "Text on danger button"],
  ["A11Y-01", "pop-lime-foreground", "pop-lime", 4.5, "Text on lime"],
  ["A11Y-01", "pop-yellow-foreground", "pop-yellow", 4.5, "Text on yellow"],
  ["A11Y-01", "pop-orange-foreground", "pop-orange", 4.5, "Text on tangerine"],
  ["A11Y-01", "pop-blue-foreground", "pop-blue", 4.5, "Text on blue"],
  ["A11Y-03", "border-strong", "background", 3, "Control border on page"],
  ["A11Y-03", "border-strong", "surface", 3, "Control border on card"],
  ["A11Y-04", "focus-outer", "background", 3, "Focus ring outer stroke on page"],
  ["A11Y-04", "focus-outer", "surface", 3, "Focus ring outer stroke on card"],
];

const results = [];
for (const theme of ["light", "dark"]) {
  for (const [id, fg, bg, min, label] of pairs) {
    const a = val(fg, theme), b = val(bg, theme);
    if (!hex(a ?? "") || !hex(b ?? "")) { results.push({ id, theme, label, pass: false, note: `unparseable ${fg}=${a} / ${bg}=${b}` }); continue; }
    const r = contrast(a, b);
    results.push({ id, theme, label, fg, bg, ratio: +r.toFixed(2), min, pass: r >= min, aaa: r >= 7 });
  }
  // Bright-fill focus ring: 3px ink ring against the bright fill must be >= 3:1
  for (const fill of ["brand", "pop-lime", "pop-yellow", "pop-orange"]) {
    const r = contrast("#111010", val(fill, theme));
    results.push({ id: "A11Y-04", theme, label: `Ink focus ring against ${fill}`, ratio: +r.toFixed(2), min: 3, pass: r >= 3 });
  }
}

// BRAND-01: nothing white on yellow
const yellowFg = pop.yellow.foreground.toUpperCase();
results.push({ id: "BRAND-01", theme: "both", label: "Yellow foreground is not white", pass: !["#FFFFFF", "#FFF"].includes(yellowFg), note: yellowFg });
// BRAND-02: brand-foreground is dark (luminance below 0.2)
for (const theme of ["light", "dark"]) {
  const l = lum(hex(t.color["brand-foreground"][theme]));
  results.push({ id: "BRAND-02", theme, label: "Text on aqua is dark", pass: l < 0.2, note: `luminance ${l.toFixed(3)}` });
}
// A11Y-04: focus ring width
const ring = parseFloat(t.size["focus-ring"]);
results.push({ id: "A11Y-04", theme: "both", label: "Focus ring stroke >= 3px", pass: ring >= 3, note: t.size["focus-ring"] });
// SYS-03: every colour token has both themes
for (const [name, v] of Object.entries(t.color)) {
  if (name.startsWith("$")) continue;
  if (!v.light || !v.dark) results.push({ id: "SYS-03", theme: "both", label: `${name} has light and dark`, pass: false });
}

const failed = results.filter((r) => !r.pass);
if (asJson) {
  console.log(JSON.stringify({ passed: results.length - failed.length, failed: failed.length, results }, null, 2));
} else {
  for (const r of results) {
    const mark = r.pass ? (r.aaa ? "PASS AAA" : "PASS    ") : "FAIL    ";
    const ratio = r.ratio ? `${r.ratio.toFixed(2)}:1 (min ${r.min})` : r.note ?? "";
    console.log(`${mark} ${r.id.padEnd(8)} ${r.theme.padEnd(5)} ${r.label.padEnd(36)} ${ratio}`);
  }
  console.log(`\n${results.length - failed.length} passed, ${failed.length} failed`);
}
process.exit(failed.length ? 1 : 0);
