import * as React from "react"

import { chartVar, type ChartColor } from "@/lib/chart"
import { cn } from "@/lib/utils"

/**
 * A tiny trend line for stat tiles. Decorative by default (the tile's number and change carry the meaning).
 * Pass `label` ("Rising for 3 weeks") to expose it to screen readers as an image.
 */
function Sparkline({
  values,
  color = "ink",
  width = 96,
  height = 32,
  label,
  className,
}: {
  values: number[]
  color?: ChartColor
  width?: number
  height?: number
  label?: string
  className?: string
}) {
  if (values.length < 2) return null
  const pad = 4
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const pts = values.map((v, i) => [
    pad + (i / (values.length - 1)) * (width - pad * 2),
    pad + (1 - (v - min) / span) * (height - pad * 2),
  ])
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join("")
  const [lx, ly] = pts[pts.length - 1]
  return (
    <svg
      data-slot="sparkline"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={cn("shrink-0 overflow-visible", className)}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <path d={d} fill="none" stroke={chartVar(color)} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={lx} cy={ly} r={4} fill={chartVar(color)} stroke="var(--surface)" strokeWidth={2} />
    </svg>
  )
}

export { Sparkline }
