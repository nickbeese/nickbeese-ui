// Writes registry.json (the list of installable items). Run once after adding a component:
//   node scripts/make-registry.mjs && npm run registry
import { writeFileSync, readFileSync, existsSync } from "node:fs"

const OWNER = process.env.GH_OWNER || "nickbeese"
const REPO = "nickbeese-ui"
export const BASE = `https://raw.githubusercontent.com/${OWNER}/${REPO}/main/public/r`
const u = (n) => `${BASE}/${n}.json`

// name: [npm dependencies, other items it needs, description]
const ui = {
  button: [["radix-ui", "class-variance-authority"], [], "Ink, aqua, outline, ghost, danger and loud colour buttons. 44/56/68px."],
  label: [["radix-ui"], [], "Form label."],
  input: [[], [], "52px text input with 2px border and two-tone focus ring."],
  textarea: [[], ["input"], "Auto-growing multi-line input."],
  select: [["radix-ui", "lucide-react"], ["input"], "Accessible select menu."],
  checkbox: [["radix-ui", "lucide-react"], [], "24px checkbox with indeterminate state."],
  "radio-group": [["radix-ui"], [], "Radio buttons."],
  switch: [["radix-ui"], [], "On/off switch."],
  tabs: [["radix-ui"], [], "Underlined tabs with keyboard support."],
  card: [[], [], "Content card."],
  dialog: [["radix-ui", "lucide-react"], [], "Modal dialog with focus trap and 44px close button."],
  "dropdown-menu": [["radix-ui", "lucide-react"], [], "Menu with items, checkboxes, radios and submenus."],
  tooltip: [["radix-ui"], [], "Hint on hover/focus (supplementary info only)."],
  sonner: [["sonner", "lucide-react"], [], "Toast notifications (call toast() from 'sonner')."],
  badge: [["radix-ui", "class-variance-authority"], [], "Tags in outline, solid and loud colours."],
  avatar: [["radix-ui"], [], "Round avatar with aqua initials fallback."],
  table: [[], [], "Data table with caps headers and sideways scroll."],
  alert: [["class-variance-authority"], [], "Inline notice: default, brand, danger."],
}

const items = [
  {
    name: "utils",
    type: "registry:lib",
    title: "cn() helper",
    dependencies: ["clsx", "tailwind-merge"],
    files: [{ path: "registry/default/lib/utils.ts", type: "registry:lib" }],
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
  {
    name: "all",
    type: "registry:block",
    title: "Everything",
    description: "Theme plus every component in one go.",
    registryDependencies: [u("theme"), u("utils"), ...Object.keys(ui).map(u)],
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
