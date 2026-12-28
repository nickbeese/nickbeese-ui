#!/usr/bin/env node
// Renders a page and checks it against the brain's hard rules:
//   axe-core WCAG 2.2 AA scan (A11Y-01, A11Y-10), focus walk (A11Y-04, A11Y-06),
//   target sizes (A11Y-05), reflow at 320px and 200% zoom (A11Y-07), reduced motion (A11Y-08),
//   forced-colours focus fallback (A11Y-11), selection states of radio groups and tabs (A11Y-12), cards on a ground (LT-13), and a screenshot matrix: light + dark x desktop, 320px, 200% zoom.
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

  // 3a. Cards need a ground (LT-13): a rounded panel whose fill is the same as what it sits on
  if (theme === "light" || theme === "dark") {
    const flat = await page.evaluate(() => {
      const rgb = (c) => { const m = c.match(/[\d.]+/g); return m ? m.slice(0, 4).map(Number) : [0, 0, 0, 0]; };
      const opaque = (c) => (c[3] ?? 1) > 0.5;
      const bgOf = (e) => { for (let n = e; n; n = n.parentElement) { const c = rgb(getComputedStyle(n).backgroundColor); if (opaque(c)) return c; } return [255, 255, 255, 1]; };
      const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
      const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
      const out = [];
      for (const el of document.querySelectorAll("body *")) {
        const s = getComputedStyle(el), r = el.getBoundingClientRect();
        if (r.width < 160 || r.height < 100 || parseFloat(s.borderTopLeftRadius) < 12) continue;
        if (/^(BUTTON|INPUT|SELECT|TEXTAREA|IMG|VIDEO|SVG|A)$/i.test(el.tagName)) continue;
        const own = rgb(s.backgroundColor);
        if (!opaque(own) || !el.parentElement) continue;
        const ground = bgOf(el.parentElement);
        const rr = ratio(own, ground);
        if (rr < 1.06) out.push(`${el.tagName.toLowerCase()}${el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/).join(".") : ""} "${(el.textContent || "").trim().slice(0, 24)}" fill vs ground ${rr.toFixed(2)}:1`);
      }
      return out.slice(0, 8);
    });
    for (const f of flat) add("error", "LT-13", `Card has no ground: same fill as the page behind it (${theme})`, f);
  }

  // 3b. Selection states (A11Y-12): segmented controls, radio groups, tabs, toggle buttons.
  // Puts every option into its selected state, at desktop, 390px and 320px, and checks that
  // (a) the selected option differs from the others by a fill or border at least 3:1 apart,
  // (b) no option's content wraps or spills out of its box, and saves a screenshot of each state.
  {
    const groups = await page.evaluate(() => {
      const out = [];
      const names = [...new Set([...document.querySelectorAll("input[type=radio][name]")].map((r) => r.name))];
      for (const n of names) out.push({ kind: "radio", key: n, opts: [...document.querySelectorAll(`input[type=radio][name="${n}"]`)].map((r) => r.id).filter(Boolean) });
      document.querySelectorAll("[role=tablist]").forEach((tl, i) => { tl.dataset.auditGroup = "tabs" + i; out.push({ kind: "tab", key: "tabs" + i, opts: [...tl.querySelectorAll("[role=tab]")].map((t, j) => (t.dataset.auditOpt = `tabs${i}-${j}`)) }); });
      return out.filter((g) => g.opts.length > 1 && g.opts.length <= 6);
    });
    for (const g of groups) {
      for (const [vp, w] of [["desktop", 1280], ["w390", 390], ["w320", 320]]) {
        await page.setViewportSize({ width: w, height: 844 });
        for (const id of g.opts) {
          const sel = g.kind === "radio" ? `#${id}` : `[data-audit-opt="${id}"]`;
          const res = await page.evaluate(async ({ sel, kind }) => {
            const el = document.querySelector(sel); if (!el) return null;
            if (kind === "radio") { el.checked = true; el.dispatchEvent(new Event("change", { bubbles: true })); }
            else { el.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, button: 0 })); el.focus(); el.click(); } // Radix tabs switch on mousedown
            await new Promise((r) => setTimeout(r, 220)); // let the state change and its 150ms transition finish
            const box = (e) => (kind === "radio" ? (e.id && document.querySelector(`label[for="${e.id}"]`)) || e.closest("label") || e : e);
            const peers = kind === "radio" ? [...document.querySelectorAll(`input[type=radio][name="${el.name}"]`)] : [...el.closest("[role=tablist]").querySelectorAll("[role=tab]")];
            const rgb = (c) => { const m = c.match(/[\d.]+/g); return m ? m.slice(0, 4).map(Number) : [0, 0, 0, 0]; };
            const bgOf = (e) => { for (let n = e; n; n = n.parentElement) { const c = rgb(getComputedStyle(n).backgroundColor); if ((c[3] ?? 1) > 0.5) return c; } return [255, 255, 255, 1]; };
            const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
            const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
            const edge = (e) => { const s = getComputedStyle(e); const w = parseFloat(s.borderTopWidth); const inset = /inset/.test(s.boxShadow); const line = rgb(s.borderBottomColor); const under = parseFloat(s.borderBottomWidth) >= 2 && s.borderBottomStyle !== "none" && (line[3] ?? 1) > 0.5; return { border: w >= 2 && s.borderTopStyle !== "none" ? rgb(s.borderTopColor) : under ? line : null, inset }; };
            const me = box(el), others = peers.filter((p) => p !== el).map(box);
            const myBg = bgOf(me);
            // Compare fills; a 2px+ border or underline on the selected option only also counts as the indicator
            const minRatio = Math.min(...others.map((o) => { const e1 = edge(me), e2 = edge(o); let r = ratio(myBg, bgOf(o)); if (e1.border && !e2.border) r = Math.max(r, ratio(e1.border, bgOf(o))); return r; }));
            // Wrap/spill: every visible child box inside the option, and all children on one line
            const issues = [];
            for (const b of [me, ...others]) {
              const r = b.getBoundingClientRect();
              const kids = [...b.querySelectorAll("*")].filter((k) => { const kr = k.getBoundingClientRect(); return kr.width > 2 && kr.height > 2 && getComputedStyle(k).position !== "absolute"; });
              if (kids.some((k) => { const kr = k.getBoundingClientRect(); return kr.top < r.top - 1 || kr.bottom > r.bottom + 1 || kr.left < r.left - 1 || kr.right > r.right + 1; })) issues.push(`"${b.textContent.trim().slice(0, 24)}" content spills out of its box`);
              const direct = [...b.children].filter((k) => k.getBoundingClientRect().height > 2 && getComputedStyle(k).position !== "absolute");
              const lh = parseFloat(getComputedStyle(b).lineHeight) || parseFloat(getComputedStyle(b).fontSize) * 1.3;
              const textLines = Math.round((b.scrollHeight - parseFloat(getComputedStyle(b).paddingTop) - parseFloat(getComputedStyle(b).paddingBottom)) / lh);
              const tops = direct.map((k) => { const kr = k.getBoundingClientRect(); return kr.top + kr.height / 2; });
              if ((tops.length > 1 && Math.max(...tops) - Math.min(...tops) > 6) || (!direct.length && textLines > 1 && r.height > 60)) issues.push(`"${b.textContent.trim().slice(0, 24)}" wraps onto two lines`);
            }
            return { label: me.textContent.trim().slice(0, 24), minRatio: Math.round(minRatio * 100) / 100, issues: [...new Set(issues)] };
          }, { sel, kind: g.kind });
          if (!res) continue;
          await page.waitForTimeout(60);
          if (vp === "w390") await page.screenshot({ path: join(outDir, `${theme}-state-${g.key}-${id}.png`.replace(/[^\w.-]/g, "_")) });
          if (theme === "light" || vp === "desktop") {
            if (res.minRatio < 3) add("error", "A11Y-12", `Selected state not distinct enough: "${res.label}" (${theme}, ${vp})`, `selected vs unselected fill/border ${res.minRatio}:1, needs 3:1 (WCAG 1.4.11)`);
            for (const i of res.issues) add("error", "A11Y-12", `Option layout breaks when "${res.label}" is selected (${theme}, ${vp})`, i);
          }
        }
        // put the first option back
        await page.evaluate(({ sel, kind }) => { const el = document.querySelector(sel); if (!el) return; if (kind === "radio") { el.checked = true; el.dispatchEvent(new Event("change", { bubbles: true })); } else el.click(); }, { sel: g.kind === "radio" ? `#${g.opts[0]}` : `[data-audit-opt="${g.opts[0]}"]`, kind: g.kind });
      }
    }
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.evaluate(() => window.scrollTo(0, 0));
  }

  // 4. Focus walk (transitions off so we read the final ring, not a frame mid-animation)
  // Start from a fresh page: the tab presses above leave the browser's focus starting point halfway down
  await page.reload({ waitUntil: "networkidle" }).catch(() => {});
  await setTheme(page, theme);
  await page.addStyleTag({ content: "*,*::before,*::after{transition:none!important;animation:none!important}" });
  let last = null, same = 0;
  const seen = new Set();
  for (let i = 0; i < 80; i++) {
    await page.keyboard.press("Tab");
    const f = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      // A visually hidden radio or checkbox shows its ring on its label
      const own = el.getBoundingClientRect();
      const s = getComputedStyle(own.width <= 2 && own.height <= 2 ? el.closest("label") ?? el : el);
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
    if (theme === "light" && f.ringPx < 2 && f.outlinePx < 2) add("error", "A11Y-04", "Focus indicator thinner than 2px (or missing)", `${f.name} ring ${f.ringPx}px, outline ${f.outlinePx}px`);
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
  `Screenshots: light/dark x desktop, zoom200, w320, a focus sample per theme, and every selection state at 390px`].join("\n");
writeFileSync(join(outDir, "report.md"), md);
writeFileSync(join(outDir, "report.json"), JSON.stringify({ target, dense, findings: uniq }, null, 2));
console.log(md);
console.log(`\nSaved to ${outDir}`);
process.exit(errors.length ? 1 : 0);
