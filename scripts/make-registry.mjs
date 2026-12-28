// Writes registry.json (the list of installable items). Run once after adding a component:
//   node scripts/make-registry.mjs && npm run registry
import { writeFileSync, readFileSync, existsSync } from "node:fs"

const OWNER = process.env.GH_OWNER || "nickbeese"
const REPO = "nickbeese-ui"
export const BASE = `https://raw.githubusercontent.com/${OWNER}/${REPO}/main/public/r`
const u = (n) => `${BASE}/${n}.json`

// name: [npm dependencies, other items it needs, description]
const ui = {
  button: [["radix-ui", "class-variance-authority"], [], "Ink, aqua, outline, ghost, danger and loud colour buttons. 44px, plus a 68px hero size."],
  label: [["radix-ui"], [], "Form label."],
  input: [[], [], "44px text input with a thin border and a thin focus line."],
  textarea: [[], ["input"], "Auto-growing multi-line input."],
  select: [["radix-ui", "lucide-react"], ["input"], "Accessible select menu."],
  "field-error": [["lucide-react"], [], "What's wrong with a field, with a warning triangle."],
  checkbox: [["radix-ui", "lucide-react"], [], "24px checkbox with indeterminate state."],
  "radio-group": [["radix-ui"], [], "Radio buttons."],
  switch: [["radix-ui"], [], "On/off switch."],
  segmented: [[], [], "Pick one of a few options: bold with a dark line, never a solid fill."],
  tabs: [["radix-ui"], [], "Underlined tabs with keyboard support."],
  card: [[], [], "Content card."],
  dialog: [["radix-ui", "lucide-react"], [], "Centered panel with focus trap, 44px close button and main buttons that stay in view."],
  "delete-footer": [["lucide-react"], ["button", "dialog"], "Panel buttons: Delete that asks first, and Save. Always in view."],
  "dropdown-menu": [["radix-ui", "lucide-react"], [], "Menu with items, checkboxes, radios and submenus."],
  tooltip: [["radix-ui"], [], "Hint on hover/focus (supplementary info only)."],
  sonner: [["sonner", "lucide-react"], [], "Toast notifications (call toast() from 'sonner')."],
  badge: [["radix-ui", "class-variance-authority"], [], "Tags in outline, solid and loud colours."],
  avatar: [["radix-ui"], [], "Round avatar with aqua initials fallback."],
  table: [[], [], "Data table with caps headers and sideways scroll."],
  alert: [["class-variance-authority"], [], "Inline notice: default, brand, success, warning, danger."],
}

// Dashboard blocks (Dense by default). name: [npm deps, other items, description, extra lib items]
const dashboard = {
  "status-badge": [["lucide-react"], [], "Status with an icon and a word: success, warning, danger, progress, neutral.", []],
  sparkline: [[], [], "Tiny trend line for stat tiles.", ["chart-utils"]],
  "stat-tile": [["lucide-react"], [], "Headline number: label, value, change, period. StatGrid lays tiles out.", []],
  "chart-card": [[], ["table"], "Frame for a chart: finding as title, legend, text summary, 'Show the data' table.", ["chart-utils"]],
  "line-chart": [[], ["chart-card"], "SVG line chart with end labels, crosshair tooltip and arrow-key reading.", ["chart-utils", "format"]],
  "bar-chart": [[], ["chart-card"], "Sorted horizontal bars from zero, value at each tip.", ["chart-utils", "format"]],
  "dashboard-shell": [[], [], "App frame: skip link, top bar, side nav (strip on phones), main landmark. Dense by default.", []],
  "page-header": [[], [], "PageHeader (h1, context, freshness, actions) and DashboardSection (ink rule + caps h2).", []],
  "empty-state": [[], [], "What a block shows before there's data, with one action.", []],
  "activity-list": [[], [], "Newest-first feed with real <time> elements.", []],
}

// Showcase kit (Loud): portfolio, case study and deck-style pages. Grey canvas + white cards, dark stage bands.
const showcase = {
  band: [[], [], "Full-width band: canvas (grey, for white showcase cards), stage (always dark), page or brand.", []],
  cover: [[], ["band"], "Opening band: huge caps title, lead with a serif Accent, footer slot (LogoRow). Stage by default.", []],
  "logo-row": [[], [], "Career or client strip: rule, logos in currentColor, years under each. A real ordered list.", []],
  "fact-list": [[], [], "Label/value facts (role, team, years) as a <dl> under thin rules.", []],
  "section-header": [[], [], "Kicker in sentence case, then a big bold title (the deck's slide title).", []],
  "section-footer": [[], [], "Thin rule, small logo and the story's name (the deck's slide footer).", []],
  "big-number": [[], [], "Caps label, huge value, what it counts. For showcase cards.", []],
  "pull-quote": [[], [], "Quote card: source in caps, words in bold italic. White on canvas, dark on stage.", []],
  "phase-timeline": [[], [], "Plan in phases: line with a dot per phase, name, scope as outlined tags.", []],
  "chapter-divider": [[], ["band", "fact-list", "section-footer"], "Case study break: huge caps title, 'Label: value' brief, rule with logo and name. Stage by default.", []],
}

const items = [
  {
    name: "utils",
    type: "registry:lib",
    title: "cn() helper",
    dependencies: ["clsx", "tailwind-merge"],
    files: [{ path: "registry/default/lib/utils.ts", type: "registry:lib" }],
  },
  {
    name: "format",
    type: "registry:lib",
    title: "Number formatting",
    description: "formatNumber, formatCompact, formatPercent, formatCurrency, formatSigned, formatMinutes.",
    files: [{ path: "registry/default/lib/format.ts", type: "registry:lib" }],
  },
  {
    name: "chart-utils",
    type: "registry:lib",
    title: "Chart helpers",
    description: "Chart colour roles, nice axis ticks and a width hook.",
    files: [{ path: "registry/default/lib/chart.ts", type: "registry:lib" }],
  },
  ...Object.entries(ui).map(([name, [deps, reg, description]]) => ({
    name,
    type: "registry:ui",
    title: name.replace(/(^|-)(\w)/g, (_, s, c) => (s ? " " : "") + c.toUpperCase()),
    description,
    dependencies: deps,
    registryDependencies: [u("theme"), u("utils"), ...reg.map(u)],
    files: [{ path: `registry/default/ui/${name}.tsx`, type: "registry:ui" }],
  })),
  ...Object.entries(dashboard).map(([name, [deps, reg, description, libs]]) => ({
    name,
    type: "registry:ui",
    title: name.replace(/(^|-)(\w)/g, (_, s, c) => (s ? " " : "") + c.toUpperCase()),
    description,
    dependencies: deps,
    registryDependencies: [u("theme"), u("utils"), ...libs.map(u), ...reg.map(u)],
    files: [{ path: `registry/default/ui/${name}.tsx`, type: "registry:ui" }],
  })),
  ...Object.entries(showcase).map(([name, [deps, reg, description, libs]]) => ({
    name,
    type: "registry:ui",
    title: name.replace(/(^|-)(\w)/g, (_, s, c) => (s ? " " : "") + c.toUpperCase()),
    description,
    dependencies: deps,
    registryDependencies: [u("theme"), u("utils"), ...libs.map(u), ...reg.map(u)],
    files: [{ path: `registry/default/ui/${name}.tsx`, type: "registry:ui" }],
  })),
  {
    name: "showcase",
    type: "registry:block",
    title: "Showcase kit",
    description: "Theme plus band, cover, logo-row, section-header, section-footer, fact-list, big-number, pull-quote, phase-timeline, chapter-divider and card (showcase variant).",
    registryDependencies: [u("theme"), u("utils"), u("card"), ...Object.keys(showcase).map(u)],
    files: [],
  },
  {
    name: "dashboard",
    type: "registry:block",
    title: "Dashboard kit",
    description: "Theme plus every dashboard block and the components they use.",
    registryDependencies: [u("theme"), u("utils"), u("format"), u("chart-utils"), ...Object.keys(dashboard).map(u)],
    files: [],
  },
  {
    name: "all",
    type: "registry:block",
    title: "Everything",
    description: "Theme plus every component, dashboard block and showcase block in one go.",
    registryDependencies: [u("theme"), u("utils"), u("format"), u("chart-utils"), ...Object.keys(ui).map(u), ...Object.keys(dashboard).map(u), ...Object.keys(showcase).map(u)],
    files: [],
  },
]

const prev = existsSync("registry.json") ? JSON.parse(readFileSync("registry.json", "utf8")) : { items: [] }
const theme = prev.items.find((i) => i.name === "theme")
writeFileSync(
  "registry.json",
  JSON.stringify(
    {
      $schema: "https://ui.shadcn.com/schema/registry.json",
      name: "nickbeese-ui",
      homepage: `https://github.com/${OWNER}/${REPO}`,
      items: theme ? [theme, ...items] : items,
    },
    null,
    2
  ) + "\n"
)
console.log(`registry.json: ${items.length + (theme ? 1 : 0)} items, base ${BASE}`)
