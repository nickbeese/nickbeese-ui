#!/usr/bin/env node
// Static checks on source files (HTML, CSS, JSX/TSX) against the brain's hard rules.
// Deterministic, no dependencies. Errors exit 1; warnings don't.
// Usage: node brain/review/scripts/lint-source.mjs [files or folders...]   (default: registry demo)
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname, relative } from "node:path";

const exts = new Set([".html", ".htm", ".css", ".jsx", ".tsx", ".js", ".ts", ".vue", ".svelte"]);
const skipDirs = new Set(["node_modules", "dist", ".git", "public"]);
const generated = /src\/styles\/(tokens|theme)\.css$/;

const walk = (p, out = []) => {
  const s = statSync(p);
  if (s.isDirectory()) {
    for (const f of readdirSync(p)) if (!skipDirs.has(f)) walk(join(p, f), out);
  } else if (exts.has(extname(p)) && !generated.test(p)) out.push(p);
  return out;
};

const allowedFonts = new Set([
  "inter tight", "inter", "instrument serif", "archivo",
  "system-ui", "-apple-system", "blinkmacsystemfont", "segoe ui", "helvetica neue", "helvetica", "arial", "arial black",
  "georgia", "times new roman", "sans-serif", "serif", "monospace", "ui-monospace", "ui-sans-serif", "ui-serif",
  "sfmono-regular", "menlo", "consolas", "inherit", "initial", "unset",
]);

const rules = [
  { id: "SYS-01", level: "error", msg: "Hard-coded colour; use a token",
    test: (l) => /#[0-9a-f]{3,8}\b/i.test(l) && !/--[\w-]+\s*:/.test(l) && !/^\s*(\/\/|\/\*|\*)/.test(l) && !/&#/.test(l) },
  { id: "A11Y-04", level: "error", msg: "Focus outline removed without a focus ring",
    // A replacement indicator within 3 lines (focus ring, box-shadow, highlighted state) counts.
    test: (l, near) => (/outline\s*:\s*(none|0)\b/.test(l) || /(^|[\s"'`])outline-none\b/.test(l)) && !/focus-ring|box-shadow|shadow-\[|focus-visible:|data-\[highlighted\]/.test(near) },
  { id: "BRAND-01", level: "error", msg: "White paired with yellow",
    test: (l) => !/--[\w-]+\s*:/.test(l) && /(pop-yellow|#f4ff1a)/i.test(l) && /(text-white|border-white|ring-white|fill-white|stroke-white|#fff\b|#ffffff|\bwhite\b)/i.test(l) },
  { id: "BRAND-02", level: "error", msg: "Brand fill used as text colour; use brand-text (or brand-foreground on the fill)",
    test: (l) => /\btext-brand(?![-\w])/.test(l) || /(^|[^-])color\s*:\s*var\(--brand\)/.test(l) },
  { id: "BRAND-04", level: "error", msg: "Font family outside the approved list",
    test: (l) => {
      const m = /font-family\s*:\s*([^;}]+)/i.exec(l);
      if (!m || /var\(--/.test(m[1])) return false;
      return m[1].split(",").map((f) => f.trim().replace(/['"]/g, "").toLowerCase()).some((f) => f && !allowedFonts.has(f));
    } },
  { id: "BRAND-05", level: "error", msg: "Pill-shaped button or input; use radius tokens",
    test: (l) => /(<button|<Button|<input|<Input|\bbtn\b)/.test(l) && /rounded-full|border-radius\s*:\s*(999|9999)px/.test(l) },
  { id: "COPY-01", level: "error", msg: "Placeholder copy",
    test: (l) => /lorem ipsum|title here|text goes here|>\s*button\s*</i.test(l) },
  { id: "COPY-01", level: "warn", msg: "Vague link or button text ('click here', 'submit', 'OK')",
    test: (l) => />\s*(click here|here|submit|ok)\s*</i.test(l) },
  { id: "A11Y-10", level: "error", msg: "<img> without alt attribute",
    test: (l) => /<img\b(?![^>]*\balt=)[^>]*>/i.test(l) },
  { id: "A11Y-10", level: "warn", msg: "Click handler on a non-interactive element; use <button> or <a>",
    test: (l) => /<(div|span|li|td)\b[^>]*\bonClick=/i.test(l) || /<(div|span|li|td)\b[^>]*\bonclick=/i.test(l) },
  { id: "CT-06", level: "warn", msg: "Filler word (simply, seamless, leverage, supercharge, unlock)",
    test: (l) => />[^<]*\b(simply|seamless(ly)?|leverage|supercharge|unlock your)\b[^<]*</i.test(l) },
];

const fileRules = [
  { id: "A11Y-08", level: "error", msg: "Animation without a prefers-reduced-motion rule in the same file",
    test: (src, p) => /@keyframes|animation\s*:/.test(src) && !/prefers-reduced-motion/.test(src) && extname(p) !== ".tsx" },
];

const targets = process.argv.slice(2).length ? process.argv.slice(2) : ["registry", "demo"];
const files = targets.flatMap((t) => walk(t));
const findings = [];
for (const f of files) {
  const src = readFileSync(f, "utf8");
  const lines = src.split("\n");
  lines.forEach((line, i) => {
    if (/^\s*(\/\/|\/\*|\*|<!--)/.test(line)) return; // comments
    const near = lines.slice(Math.max(0, i - 3), i + 4).join("\n");
    for (const r of rules) {
      if (!r.test(line, near)) continue;
      // Allow a documented exception: `brain-ignore RULE-ID: reason` on this line or the line above.
      const ignore = new RegExp(`brain-ignore ${r.id}\\b`);
      if (ignore.test(line) || ignore.test(lines[i - 1] ?? "")) continue;
      findings.push({ ...r, file: relative(process.cwd(), f), line: i + 1, text: line.trim().slice(0, 120) });
    }
  });
  for (const r of fileRules) if (r.test(src, f)) findings.push({ ...r, file: relative(process.cwd(), f), line: 0, text: "" });
}

for (const x of findings) console.log(`${x.level.toUpperCase().padEnd(5)} ${x.id.padEnd(9)} ${x.file}:${x.line}  ${x.msg}${x.text ? `\n      ${x.text}` : ""}`);
const errors = findings.filter((x) => x.level === "error").length;
console.log(`\n${files.length} files, ${errors} errors, ${findings.length - errors} warnings`);
process.exit(errors ? 1 : 0);
