import * as React from "react"
import { ArrowDownRight, ArrowUpRight, ChevronRight, Minus } from "lucide-react"

import { cn } from "@/lib/utils"

export interface StatChange {
  /** The change as people should read it, with its sign: "+18m", "−3", "+12%". */
  value: string
  direction: "up" | "down" | "flat"
  /**
   * Is this change good news? good = ink (success), bad = tangerine warning chip with ink text, neutral = muted.
   * Red is never used here: danger means errors only (BRAND-03).
   */
  sentiment?: "good" | "bad" | "neutral"
}

const sentimentClass = {
  good: "text-success",
  bad: "rounded-sm bg-warning px-1.5 text-warning-foreground",
  neutral: "text-muted-foreground",
}
const directionWord = { up: "Up", down: "Down", flat: "No change" }
const DirectionIcon = { up: ArrowUpRight, down: ArrowDownRight, flat: Minus }

/**
 * A headline number. Reads in this order (data-viz playbook): label, number, change, period.
 * Put a <Sparkline> in `trend` for the shape over time. Pass `href` to make the whole tile a link.
 */
function StatTile({
  label,
  value,
  change,
  period,
  trend,
  href,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label: string
  value: React.ReactNode
  change?: StatChange
  /** What the change compares against: "vs last week", "this month". */
  period?: string
  trend?: React.ReactNode
  href?: string
}) {
  const Icon = change ? DirectionIcon[change.direction] : null
  const body = (
    <>
      <p className="m-0 flex items-center justify-between gap-2 text-small font-medium text-muted-foreground">
        {label}
        {href && <ChevronRight className="size-4 shrink-0 text-foreground" aria-hidden />}
      </p>
      <div className="flex items-end justify-between gap-3">
        <p className="m-0 font-display text-[40px] font-bold leading-none tracking-[-0.02em] tabular-nums dense:text-[28px]">{value}</p>
        {trend}
      </div>
      {(change || period) && (
        <p className="m-0 flex flex-wrap items-center gap-x-1.5 text-small">
          {change && Icon && (
            <span className={cn("inline-flex items-center gap-1 font-semibold", sentimentClass[change.sentiment ?? "neutral"])}>
              <Icon className="size-4" aria-hidden strokeWidth={2.5} />
              <span className="sr-only">{directionWord[change.direction]}</span>
              {change.value}
            </span>
          )}
          {period && <span className="text-muted-foreground">{period}</span>}
        </p>
      )}
    </>
  )
  const tile = "grid content-start gap-2 rounded-lg border border-border bg-surface p-6 text-foreground dense:gap-1.5 dense:p-4"
  if (href) {
    return (
      <div data-slot="stat-tile" className={cn("grid", className)} {...props}>
        <a
          href={href}
          className={cn(tile, "no-underline transition-colors duration-fast hover:border-foreground hover:bg-surface-2 outline-none focus-visible:focus-ring")}
        >
          {body}
        </a>
      </div>
    )
  }
  return (
    <div data-slot="stat-tile" className={cn(tile, className)} {...props}>
      {body}
    </div>
  )
}

/** Lays tiles out in a row that wraps: 1 column on phones, up to 4 on wide screens. */
function StatGrid({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="stat-grid"
      className={cn("grid grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))] gap-4 dense:gap-3", className)}
      {...props}
    />
  )
}

export { StatGrid, StatTile }
