import * as React from "react"

/** The data-viz colour roles from tokens.json (COL-06). Series 1 to 4 are assigned in this order, never cycled. */
export type ChartColor = "series-1" | "series-2" | "series-3" | "series-4" | "ink" | "muted"

export const SERIES_ORDER: ChartColor[] = ["series-1", "series-2", "series-3", "series-4"]

export const chartVar = (color: ChartColor) => `var(--chart-${color})`

/** Measures an element's width so charts draw at real pixel sizes (text never scales with the SVG). */
export function useElementWidth<T extends HTMLElement>(fallback = 600) {
  const ref = React.useRef<T>(null)
  const [width, setWidth] = React.useState(fallback)
  React.useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    setWidth(el.getBoundingClientRect().width || fallback)
    if (typeof ResizeObserver === "undefined") return
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [fallback])
  return [ref, width] as const
}

/** Round, readable axis ticks ("nice numbers"). Includes zero when the data is all positive and starts near it. */
export function niceTicks(min: number, max: number, count = 4): number[] {
  if (min === max) {
    max = min + 1
    min = Math.min(0, min)
  }
  const span = max - min
  const raw = span / count
  const mag = 10 ** Math.floor(Math.log10(raw))
  const norm = raw / mag
  const step = (norm >= 5 ? 10 : norm >= 2 ? 5 : norm >= 1 ? 2 : 1) * mag
  const lo = Math.floor(min / step) * step
  const hi = Math.ceil(max / step) * step
  const ticks: number[] = []
  for (let v = lo; v <= hi + step / 2; v += step) ticks.push(+v.toFixed(10))
  return ticks
}
