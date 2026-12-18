import * as React from "react"

import { useChartContext, type ChartTable } from "@/components/ui/chart-card"
import { chartVar, type ChartColor } from "@/lib/chart"
import { formatCompact } from "@/lib/format"
import { cn } from "@/lib/utils"

export interface Bar {
  label: string
  value: number
  /** The one bar the story is about: drawn in ink, the rest go muted. */
  highlight?: boolean
}

/** Turns bars into the ChartCard `table` prop. */
export function barTable(bars: Bar[], format: (n: number) => string = formatCompact, columns: [string, string] = ["Category", "Value"]): ChartTable {
  return { columns, rows: bars.map((b) => [b.label, format(b.value)]) }
}

/**
 * Horizontal bars for comparing categories. Sorted biggest first by default, starts at zero,
 * one number at each bar's tip, labels on the left in text colour (above the bar when the chart is narrower than 28rem).
 * Every value is printed, so no tooltip is needed.
 */
function BarChart({
  bars,
  format = formatCompact,
  sort = true,
  color = "series-1",
  label,
  className,
}: {
  bars: Bar[]
  format?: (value: number) => string
  sort?: boolean
  color?: ChartColor
  /** Accessible name for the list. Defaults to the ChartCard title. */
  label?: string
  className?: string
}) {
  const ctx = useChartContext()
  const rows = sort ? [...bars].sort((a, b) => b.value - a.value) : bars
  const max = Math.max(0, ...rows.map((b) => b.value)) || 1
  const anyHighlight = rows.some((b) => b.highlight)
  return (
    <div className="@container min-w-0">
    <ul
      data-slot="bar-chart"
      aria-label={label ?? ctx.title}
      aria-describedby={ctx.summaryId}
      className={cn("m-0 grid list-none grid-cols-1 items-center gap-x-4 gap-y-3 p-0 @md:grid-cols-[minmax(0,max-content)_minmax(0,1fr)] @md:gap-y-2.5 dense:@md:gap-y-2", className)}
    >
      {rows.map((b) => {
        const c: ChartColor = anyHighlight ? (b.highlight ? "ink" : "muted") : color
        const pct = Math.max(0, b.value) / max
        return (
          <li key={b.label} className="col-span-full grid grid-cols-subgrid items-center gap-y-1">
            <span className="max-w-48 text-small">{b.label}</span>
            <span className="flex min-w-0 items-center gap-2 border-l border-chart-axis">
              <span
                aria-hidden
                className="block h-5 min-w-px rounded-r-[4px] dense:h-4"
                style={{ width: `calc((100% - 4.5rem) * ${pct})`, background: chartVar(c) }}
              />
              <span className="text-small font-semibold tabular-nums">{format(b.value)}</span>
            </span>
          </li>
        )
      })}
    </ul>
    </div>
  )
}

export { BarChart }
