#!/usr/bin/env node
// Renders a page and checks it against the brain's hard rules:
//   axe-core WCAG 2.2 AA scan (A11Y-01, A11Y-10), focus walk (A11Y-04, A11Y-06),
//   target sizes (A11Y-05), reflow at 320px and 200% zoom (A11Y-07), reduced motion (A11Y-08),
//   forced-colours focus fallback (A11Y-11), and a screenshot matrix: light + dark x desktop, 320px, 200% zoom.
// Needs Playwright (preinstalled in Claude's cloud sandbox, or `npm i -D playwright`) and axe-core (devDependency).
// Usage: node brain/review/scripts/audit-page.mjs <url-or-html-file> [--dense] [--out dir]
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
let chromium, axeSource;
try { ({ chromium } = require("playwright")); } catch { console.error("Playwright not found. Run: npm i -D playwright"); process.exit(2); }
try { axeSource = require("axe-core").source; } catch { console.error("axe-core not found. Run: npm i -D axe-core"); process.exit(2); }

const args = process.argv.slice(2);
const target = args.find((a) => !a.startsWith("--") && args[args.indexOf(a) - 1] !== "--out");
if (!target) { console.error("Usage: audit-page.mjs <url-or-html-file> [--dense] [--out dir]"); process.exit(2); }
const dense = args.includes("--dense");
const outDir = args.includes("--out") ? args[args.indexOf("--out") + 1] : join("brain/review/out", new Date().toISOString().replace(/[:.]/g, "-"));
const url = /^https?:\/\//.test(target) ? target : pathToFileURL(resolve(target)).href;
if (!/^https?:/.test(url) && !existsSync(resolve(target))) { console.error(`Not found: ${target}`); process.exit(2); }
mkdirSync(outDir, { recursive: true });

const minTarget = dense ? 36 : 44;
const findings = [];
const add = (level, id, msg, detail = "") => findings.push({ level, id, msg, detail });

const browser = await chromium.launch();
const setTheme = async (page, theme) => {
  await page.emulateMedia({ colorScheme: theme });
  await page.evaluate((t) => { document.documentElement.classList.remove("light", "dark"); document.documentElement.classList.add(t); }, theme);
  await page.waitForTimeout(150);
};

for (const theme of ["light", "dark"]) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: "networkidle" }).catch(() => page.goto(url));
  await setTheme(page, theme);

  // 1. Screenshots: desktop, 200% zoom (640 CSS px), 320px
  for (const [name, w, h] of [["desktop", 1280, 800], ["zoom200", 640, 400], ["w320", 320, 720]]) {
    await page.setViewportSize({ width: w, height: h });
    await page.waitForTimeout(100);
    await page.screenshot({ path: join(outDir, `${theme}-${name}.png`), fullPage: true });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 1) add("error", "A11Y-07", `Horizontal scrolling at ${name} (${theme})`, `${overflow}px wider than the viewport`);
  }
  await page.setViewportSize({ width: 1280, height: 800 });

  // 2. axe-core, WCAG 2.2 A + AA
  await page.addScriptTag({ content: axeSource });
  const axe = await page.evaluate(async () => {
    // eslint-disable-next-line no-undef
    const r = await axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] } });
    return r.violations.map((v) => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.slice(0, 5).map((n) => n.target.join(" ")), count: v.nodes.length }));
  });
  for (const v of axe) add(v.impact === "minor" ? "warn" : "error", v.id === "color-contrast" ? "A11Y-01" : "A11Y-10", `axe: ${v.help} (${theme}, ${v.count} element${v.count > 1 ? "s" : ""})`, v.nodes.join(", "));

  // 3. Target sizes (light only: geometry doesn't change with theme)
  if (theme === "light") {
    const small = await page.evaluate((min) => {
      const sel = "a[href], button, input:not([type=hidden]), select, textarea, [role=button], [role=link], [role=checkbox], [role=radio], [role=switch], [role=tab], [tabindex]:not([tabindex='-1'])";
      return [...document.querySelectorAll(sel)].filter((el) => {
        const r = el.getBoundingClientRect(), s = getComputedStyle(el);
        if (!r.width || !r.height || s.visibility === "hidden") return false;
        if (el.tagName === "A" && el.closest("p, li") && s.display === "inline") return false; // inline text links are exempt
        // A visually hidden native control is fine when its label is the target
        if (r.width <= 2 && r.height <= 2) return false; // visually hidden (e.g. a skip link before focus)
        const lab = el.id && document.querySelector(`label[for="${el.id}"]`) || el.closest("label");
        const lb = lab ? lab.getBoundingClientRect() : r;
        return Math.max(Math.min(r.width, r.height), Math.min(lb.width, lb.height)) < min;
      }).slice(0, 20).map((el) => {
        const r = el.getBoundingClientRect();
        return `${el.tagName.toLowerCase()}${el.id ? "#" + el.id : ""} "${(el.getAttribute("aria-label") || el.textContent || "").trim().slice(0, 30)}" ${Math.round(r.width)}x${Math.round(r.height)}`;
      });
    }, minTarget);
    // Under 24px on a control (not a link) fails WCAG 2.5.8 outright; anything else under the target is a warning
    // (2.5.8 allows small targets with enough spacing, which this script doesn't measure).
    for (const s of small) {
      const tiny = Math.min(...s.match(/(\d+)x(\d+)$/).slice(1).map(Number)) < 24 && !s.startsWith("a");
      add(tiny ? "error" : "warn", "A11Y-05", `Target smaller than ${minTarget}px`, s);
    }
  }

  // 4. Focus walk (transitions off so we read the final ring, not a frame mid-animation)
  await page.addStyleTag({ content: "*,*::before,*::after{transition:none!important;animation:none!important}" });
  await page.evaluate(() => { document.activeElement?.blur(); window.scrollTo(0, 0); });
  let last = null, same = 0;
  const seen = new Set();
  for (let i = 0; i < 80; i++) {
    await page.keyboard.press("Tab");
    const f = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const s = getComputedStyle(el);
      const spreads = [...s.boxShadow.matchAll(/(-?[\d.]+)px\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+(-?[\d.]+)px/g)].map((m) => +m[4]);
      const ringPx = Math.max(0, ...spreads);
      const outlinePx = s.outlineStyle !== "none" && !/rgba\(0, 0, 0, 0\)|transparent/.test(s.outlineColor) ? parseFloat(s.outlineWidth) : 0;
      const name = `${el.tagName.toLowerCase()}${el.id ? "#" + el.id : ""} "${(el.getAttribute("aria-label") || el.textContent || el.value || "").trim().slice(0, 30)}"`;
      const r = el.getBoundingClientRect();
      return { name, ringPx, outlinePx, key: `${name}@${Math.round(r.left)},${Math.round(r.top + window.scrollY)}` };
    });
    if (!f) break;
    if (f.key === last) { if (++same >= 3) { add("error", "A11Y-06", "Possible keyboard trap", f.name); break; } } else same = 0;
    last = f.key;
    if (seen.has(f.key)) break; // wrapped around
    seen.add(f.key);
    if (theme === "light" && f.ringPx < 3 && f.outlinePx < 3) add("error", "A11Y-04", "Focus indicator thinner than 3px (or missing)", `${f.name} ring ${f.ringPx}px, outline ${f.outlinePx}px`);
    if (i === 3) await page.screenshot({ path: join(outDir, `${theme}-focus-sample.png`) });
  }
  if (theme === "light") add("info", "A11Y-06", `Focus walk reached ${seen.size} elements`);

  // 5. Reduced motion
  if (theme === "light") {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.reload({ waitUntil: "networkidle" }).catch(() => {});
    await page.waitForTimeout(300);
    const moving = await page.evaluate(() => document.getAnimations().filter((a) => {
      const t = a.effect?.getTiming?.(); return a.playState === "running" && t && (t.duration > 20 || t.iterations === Infinity);
    }).length);
    if (moving) add("error", "A11Y-08", `${moving} animation(s) still running with reduced motion on`);
    // 6. Forced colours: headless Chromium applies the media query but doesn't repaint colours,
    // so check the CSS fallback instead: focused elements must show a 3px+ visible outline.
    await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
    await page.reload({ waitUntil: "networkidle" }).catch(() => {});
    await page.addStyleTag({ content: "*,*::before,*::after{transition:none!important}" });
    let thin = 0, checked = 0;
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press("Tab");
      const w = await page.evaluate(() => {
        const el = document.activeElement; if (!el || el === document.body) return null;
        const s = getComputedStyle(el); return s.outlineStyle === "none" ? 0 : parseFloat(s.outlineWidth);
      });
      if (w === null) break;
      checked++; if (w < 3) thin++;
    }
    if (thin) add("error", "A11Y-11", `Forced colours: ${thin} of ${checked} focused elements have no 3px outline fallback`);
  }
  await ctx.close();
}
await browser.close();

// Merge duplicates (same id + msg + detail)
const uniq = [...new Map(findings.map((f) => [`${f.level}|${f.id}|${f.msg}|${f.detail}`, f])).values()];
const errors = uniq.filter((f) => f.level === "error");
const md = [`# Page audit`, ``, `Target: ${target}  `, `Mode: ${dense ? "Dense" : "default"} (min target ${minTarget}px)  `, `Result: **${errors.length ? "FAIL" : "PASS"}**, ${errors.length} errors, ${uniq.filter((f) => f.level === "warn").length} warnings`, ``,
  `| Level | Rule | Finding | Detail |`, `|---|---|---|---|`, ...uniq.map((f) => `| ${f.level} | ${f.id} | ${f.msg} | ${f.detail.replace(/\|/g, "\\|")} |`), ``,
  `Screenshots: light/dark x desktop, zoom200, w320, plus a focus sample per theme`].join("\n");
writeFileSync(join(outDir, "report.md"), md);
writeFileSync(join(outDir, "report.json"), JSON.stringify({ target, dense, findings: uniq }, null, 2));
console.log(md);
console.log(`\nSaved to ${outDir}`);
process.exit(errors.length ? 1 : 0);
