import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * One headline number for a showcase card: caps label, huge value, then what it counts.
 * Use a few at most per section; put the method or source in a note nearby.
 */
function BigNumber({ label, value, unit, className }: { label: string; value: string; unit?: string; className?: string }) {
  return (
    <div data-slot="big-number" className={cn("grid content-start gap-4", className)}>
      <p className="font-label-caps m-0 text-xs text-muted-foreground">{label}</p>
      <p className="m-0 grid gap-1">
        <span className="font-display text-[clamp(3rem,7vw,6rem)] font-extrabold leading-[.9] tracking-[-.04em] tabular-nums">{value}</span>
        {unit && <span className="font-display text-h2 font-bold leading-tight">{unit}</span>}
      </p>
    </div>
  )
}

export { BigNumber }
