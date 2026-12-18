import * as React from "react"

import { useChartContext, type ChartTable } from "@/components/ui/chart-card"
import { chartVar, niceTicks, SERIES_ORDER, useElementWidth, type ChartColor } from "@/lib/chart"
import { formatCompact } from "@/lib/format"
import { cn } from "@/lib/utils"

export interface LineSeries {
  id: string
  label: string
  /** One value per x label. Use null for a gap. */
  values: (number | null)[]
  /** Leave empty to follow the fixed order (series-1, series-2, ...). */
  color?: ChartColor
  /** The one series the story is about: drawn in ink, the others go muted. */
  highlight?: boolean
}

export interface LineChartProps {
  /** X axis labels, in order: ["Jan", "Feb", ...]. */
  labels: string[]
  series: LineSeries[]
  height?: number
  /** Formats axis ticks, end labels and the tooltip. */
  format?: (value: number) => string
  /** A 10% wash under the line. Only for a single series. */
  area?: boolean
  /** A dashed target or average line, ended with its name and number. */
  reference?: { value: number; label: string }
  /** Start the y axis at zero (on by default when every value is positive). */
  zero?: boolean
  /** Accessible name for the plot. Defaults to the ChartCard title. */
  label?: string
  className?: string
}

/** Turns line data into the ChartCard `table` prop, so the numbers are always available as text. */
export function lineTable(labels: string[], series: LineSeries[], format: (n: number) => string = formatCompact, first = "Period"): ChartTable {
  return {
    columns: [first, ...series.map((s) => s.label)],
    rows: labels.map((l, i) => [l, ...series.map((s) => (s.values[i] == null ? "No data" : format(s.values[i] as number)))]),
  }
}

/**
 * Line chart for change over time. SVG, no dependencies.
 * 2px lines, 8px end dots with a surface ring, 1px solid gridlines, names at the line ends (legend below 480px),
 * hover crosshair with tooltip, and the same by keyboard: focus the chart, then use the arrow keys.
 */
function LineChart({ labels, series, height = 240, format = formatCompact, area, reference, zero, label, className }: LineChartProps) {
  const [ref, width] = useElementWidth<HTMLDivElement>()
  const ctx = useChartContext()
  const [active, setActive] = React.useState<number | null>(null)
  const [announce, setAnnounce] = React.useState("")

  const anyHighlight = series.some((s) => s.highlight)
  const colors = series.map((s, i) => s.color ?? (anyHighlight ? (s.highlight ? "ink" : "muted") : SERIES_ORDER[i] ?? "muted"))

  const all = series.flatMap((s) => s.values.filter((v): v is number => v != null))
  if (reference) all.push(reference.value)
  const dataMin = Math.min(...all)
  const dataMax = Math.max(...all)
  const ticks = niceTicks(zero ?? dataMin >= 0 ? Math.min(0, dataMin) : dataMin, dataMax)
  const yMin = ticks[0]
  const yMax = ticks[ticks.length - 1]

  const showEndLabels = width >= 480 && series.length <= 4
  const longest = Math.max(...series.map((s) => s.label.length))
  const tickWidth = Math.max(...ticks.map((t) => format(t).length)) * 7.5 + 12
  const m = { top: 12, right: showEndLabels ? Math.min(140, longest * 7.5 + 20) : 12, bottom: 28, left: tickWidth }
  const iw = Math.max(10, width - m.left - m.right)
  const ih = height - m.top - m.bottom
  const x = (i: number) => m.left + (labels.length < 2 ? iw / 2 : (i / (labels.length - 1)) * iw)
  const y = (v: number) => m.top + (1 - (v - yMin) / (yMax - yMin || 1)) * ih

  const paths = series.map((s) => {
    let d = ""
    s.values.forEach((v, i) => {
      if (v == null) return
      d += `${d && s.values[i - 1] != null ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`
    })
    return d
  })
  const lastIndex = (s: LineSeries) => {
    for (let i = s.values.length - 1; i >= 0; i--) if (s.values[i] != null) return i
    return -1
  }

  // keep end labels apart: nudge into order, at least 16px between
  const ends = series
    .map((s, i) => ({ i, y: lastIndex(s) >= 0 ? y(s.values[lastIndex(s)] as number) : -999 }))
    .sort((a, b) => a.y - b.y)
  for (let k = 1; k < ends.length; k++) if (ends[k].y - ends[k - 1].y < 16) ends[k].y = ends[k - 1].y + 16
  const endY = Object.fromEntries(ends.map((e) => [e.i, e.y]))

  const step = Math.max(1, Math.ceil(labels.length / Math.max(2, Math.floor(iw / 64))))

  const describe = (i: number) =>
    `${labels[i]}: ${series.map((s) => `${s.label} ${s.values[i] == null ? "no data" : format(s.values[i] as number)}`).join(", ")}`

  const move = (i: number | null, speak = false) => {
    setActive(i)
    if (speak && i != null) setAnnounce(describe(i))
  }
  const onPointer = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = e.clientX - rect.left
    const i = Math.round(((px - m.left) / iw) * (labels.length - 1))
    move(Math.max(0, Math.min(labels.length - 1, i)))
  }
  const onKey = (e: React.KeyboardEvent) => {
    const last = labels.length - 1
    const cur = active ?? -1
    const next =
      e.key === "ArrowRight" ? Math.min(last, cur + 1) :
      e.key === "ArrowLeft" ? Math.max(0, cur < 0 ? last : cur - 1) :
      e.key === "Home" ? 0 : e.key === "End" ? last : null
    if (e.key === "Escape") return move(null)
    if (next == null) return
    e.preventDefault()
    move(next, true)
  }

  const tipLeft = active != null ? x(active) : 0
  const tipOnLeft = tipLeft > width * 0.6

  return (
    <div ref={ref} data-slot="line-chart" className={cn("relative w-full", className)}>
      <div
        tabIndex={0}
        role="group"
        aria-roledescription="chart"
        aria-label={`${label ?? ctx.title ?? "Line chart"}. Use the left and right arrow keys to read each point.`}
        aria-describedby={ctx.summaryId}
        onKeyDown={onKey}
        onBlur={() => move(null)}
        className="rounded-sm outline-none focus-visible:focus-ring"
      >
        <svg width={width} height={height} className="block overflow-visible" aria-hidden onPointerMove={onPointer} onPointerLeave={() => move(null)}>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={m.left} x2={m.left + iw} y1={y(t)} y2={y(t)} stroke={t === yMin ? "var(--chart-axis)" : "var(--chart-grid)"} strokeWidth={1} shapeRendering="crispEdges" />
              <text x={m.left - 8} y={y(t)} dy="0.32em" textAnchor="end" className="fill-muted-foreground text-[12px] tabular-nums">
                {format(t)}
              </text>
            </g>
          ))}
          {labels.map((l, i) =>
            (i % step === 0 && labels.length - 1 - i >= step) || i === labels.length - 1 ? (
              <text key={l + i} x={x(i)} y={height - 8} textAnchor={i === 0 && labels.length > 1 ? "start" : i === labels.length - 1 && labels.length > 1 ? "end" : "middle"} className="fill-muted-foreground text-[12px]">
                {l}
              </text>
            ) : null
          )}
          {reference && (
            <g>
              <line x1={m.left} x2={m.left + iw} y1={y(reference.value)} y2={y(reference.value)} stroke="var(--muted-foreground)" strokeWidth={1.5} strokeDasharray="6 4" />
              <text x={m.left + iw} y={y(reference.value) - 6} textAnchor="end" className="fill-muted-foreground text-[12px]">
                {reference.label} {format(reference.value)}
              </text>
            </g>
          )}
          {area && series.length === 1 && paths[0] && (
            <path
              d={`${paths[0]}L${x(lastIndex(series[0])).toFixed(1)},${y(yMin)}L${x(series[0].values.findIndex((v) => v != null)).toFixed(1)},${y(yMin)}Z`}
              fill={chartVar(colors[0])}
              fillOpacity={0.1}
            />
          )}
          {series.map((s, i) => (
            <path key={s.id} d={paths[i]} fill="none" stroke={chartVar(colors[i])} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          ))}
          {series.map((s, i) => {
            const li = lastIndex(s)
            if (li < 0) return null
            return (
              <g key={s.id}>
                <circle cx={x(li)} cy={y(s.values[li] as number)} r={4} fill={chartVar(colors[i])} stroke="var(--surface)" strokeWidth={2} />
                {showEndLabels && (
                  <text x={x(li) + 10} y={endY[i]} dy="0.32em" className="fill-foreground text-[12px] font-semibold">
                    {s.label}
                  </text>
                )}
              </g>
            )
          })}
          {active != null && (
            <g>
              <line x1={x(active)} x2={x(active)} y1={m.top} y2={m.top + ih} stroke="var(--foreground)" strokeWidth={1} />
              {series.map((s, i) =>
                s.values[active] == null ? null : (
                  <circle key={s.id} cx={x(active)} cy={y(s.values[active] as number)} r={5} fill={chartVar(colors[i])} stroke="var(--surface)" strokeWidth={2} />
                )
              )}
            </g>
          )}
        </svg>
      </div>
      {active != null && (
        <div
          aria-hidden
          className="pointer-events-none absolute top-2 z-10 grid min-w-36 gap-1 rounded-md border-2 border-foreground bg-surface px-3 py-2 text-small shadow-lg"
          style={tipOnLeft ? { right: width - tipLeft + 12 } : { left: tipLeft + 12 }}
        >
          <span className="font-semibold">{labels[active]}</span>
          {series.map((s, i) => (
            <span key={s.id} className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2">
                <span aria-hidden className="h-[3px] w-3 rounded-full" style={{ background: chartVar(colors[i]) }} />
                {s.label}
              </span>
              <span className="font-semibold tabular-nums">{s.values[active] == null ? "No data" : format(s.values[active] as number)}</span>
            </span>
          ))}
        </div>
      )}
      <span className="sr-only" aria-live="polite">
        {announce}
      </span>
    </div>
  )
}

export { LineChart }
