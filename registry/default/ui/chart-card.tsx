import * as React from "react"

import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { chartVar, type ChartColor } from "@/lib/chart"
import { cn } from "@/lib/utils"

export interface ChartTable {
  columns: string[]
  rows: React.ReactNode[][]
}

export interface LegendItem {
  label: string
  color: ChartColor
  /** "line" for line charts, "box" for bars and areas. */
  kind?: "line" | "box"
}

/** Legend: a coloured mark beside text in text colour. Text never wears the series colour. */
function ChartLegend({ items, className }: { items: LegendItem[]; className?: string }) {
  if (items.length < 2) return null
  return (
    <ul data-slot="chart-legend" className={cn("m-0 flex list-none flex-wrap gap-x-5 gap-y-1 p-0 text-small", className)}>
      {items.map((item) => (
        <li key={item.label} className="inline-flex items-center gap-2">
          <span
            aria-hidden
            className={cn("inline-block shrink-0", item.kind === "box" ? "size-3 rounded-[3px]" : "h-[3px] w-4 rounded-full")}
            style={{ background: chartVar(item.color) }}
          />
          {item.label}
        </li>
      ))}
    </ul>
  )
}

/**
 * The frame every chart sits in (data-viz playbook):
 * - `title` states the finding, with its number: "Sleep improved for 3 weeks (6h 40m to 7h 12m)".
 * - `description` gives the measure, unit and period.
 * - `summary` is the plain-text takeaway for everyone, and is linked to the chart for screen readers.
 * - `table` adds a "Show the data" disclosure with the same numbers as a real table.
 * Pass the chart as children. Charts in this kit read the summary id from context.
 */
function ChartCard({
  title,
  description,
  legend,
  summary,
  table,
  actions,
  headingLevel = "h3",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  title: string
  description?: React.ReactNode
  legend?: LegendItem[]
  summary?: React.ReactNode
  table?: ChartTable
  actions?: React.ReactNode
  headingLevel?: "h2" | "h3" | "h4"
}) {
  const id = React.useId()
  const Heading = headingLevel
  return (
    <section
      data-slot="chart-card"
      aria-labelledby={`${id}-title`}
      className={cn("grid min-w-0 content-start gap-4 rounded-lg border border-border bg-surface p-6 text-foreground dense:gap-3 dense:p-4", className)}
      {...props}
    >
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="grid min-w-0 gap-1">
          <Heading id={`${id}-title`} className="m-0 font-display text-h3 font-bold">
            {title}
          </Heading>
          {description && <p className="m-0 text-small text-muted-foreground">{description}</p>}
        </div>
        {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
      </header>
      {legend && <ChartLegend items={legend} />}
      <ChartContext.Provider value={{ summaryId: summary ? `${id}-summary` : undefined, title }}>
        <div className="min-w-0">{children}</div>
      </ChartContext.Provider>
      {summary && (
        <p id={`${id}-summary`} className="m-0 max-w-[65ch] text-small text-muted-foreground">
          {summary}
        </p>
      )}
      {table && (
        <details className="group">
          <summary className="inline-flex min-h-control-sm cursor-pointer items-center rounded-md px-1 text-small font-semibold text-foreground underline decoration-2 underline-offset-4 outline-none focus-visible:focus-ring">
            <span className="group-open:hidden">Show the data</span>
            <span className="hidden group-open:inline">Hide the data</span>
          </summary>
          <div className="pt-2">
            <Table>
              <TableCaption className="sr-only">{title}</TableCaption>
              <TableHeader>
                <TableRow>
                  {table.columns.map((c, i) => (
                    <TableHead key={c} className={i ? "text-right" : undefined}>
                      {c}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {table.rows.map((row, r) => (
                  <TableRow key={r}>
                    {row.map((cell, i) =>
                      i ? (
                        <TableCell key={i} className="text-right tabular-nums">
                          {cell}
                        </TableCell>
                      ) : (
                        <TableHead key={i} scope="row" className="h-auto font-body text-small normal-case tracking-normal text-foreground [font-stretch:100%] font-normal">
                          {cell}
                        </TableHead>
                      )
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </details>
      )}
    </section>
  )
}

const ChartContext = React.createContext<{ summaryId?: string; title?: string }>({})
/** For chart components: the id of the card's summary and its title, to label the plot. */
export const useChartContext = () => React.useContext(ChartContext)

export { ChartCard, ChartLegend }
