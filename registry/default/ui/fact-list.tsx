import * as React from "react"

import { cn } from "@/lib/utils"

type Fact = { label: string; value: React.ReactNode }

/**
 * Short facts as label/value pairs (role, team, years, outcome). A real <dl>.
 * - grid: columns that fit the space, each fact under a thin rule.
 * - inline: one fact per line, "Label: value" with the label bold (the deck's case study brief).
 */
function FactList({ facts, layout = "grid", className }: { facts: Fact[]; layout?: "grid" | "inline"; className?: string }) {
  if (layout === "inline") {
    return (
      <dl data-slot="fact-list" className={cn("m-0 grid max-w-[75ch] gap-1.5", className)}>
        {facts.map((f) => (
          <div key={f.label}>
            <dt className="inline font-semibold">{f.label}: </dt>
            <dd className="m-0 inline">{f.value}</dd>
          </div>
        ))}
      </dl>
    )
  }
  return (
    <dl data-slot="fact-list" className={cn("m-0 grid grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] gap-x-6 gap-y-5", className)}>
      {facts.map((f) => (
        <div key={f.label} className="grid content-start gap-1.5 border-t border-border pt-3">
          <dt className="font-label-caps text-xs text-muted-foreground">{f.label}</dt>
          <dd className="m-0 font-display text-body-lg font-medium leading-snug">{f.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export { type Fact, FactList }
