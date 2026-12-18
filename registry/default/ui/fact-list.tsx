import * as React from "react"

import { cn } from "@/lib/utils"

type Fact = { label: string; value: React.ReactNode }

/**
 * Short facts as label/value pairs (role, team, years, outcome). A real <dl>.
 * Columns fit the space; each fact sits under a thin rule.
 */
function FactList({ facts, className }: { facts: Fact[]; className?: string }) {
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
