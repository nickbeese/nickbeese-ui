import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * The top of a dashboard page: one h1, an optional line of context, and the page's actions.
 * `meta` is for freshness ("Updated 08:12") so people know the numbers are current.
 */
function PageHeader({
  title,
  description,
  meta,
  actions,
  className,
}: {
  title: React.ReactNode
  description?: React.ReactNode
  meta?: React.ReactNode
  actions?: React.ReactNode
  className?: string
}) {
  return (
    <header data-slot="page-header" className={cn("mb-8 flex flex-wrap items-end justify-between gap-4 dense:mb-6", className)}>
      <div className="grid min-w-0 gap-1.5">
        <h1 className="m-0 font-display text-h1 font-bold">{title}</h1>
        {description && <p className="m-0 max-w-[65ch] text-muted-foreground">{description}</p>}
        {meta && <p className="m-0 text-small text-muted-foreground">{meta}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </header>
  )
}

/**
 * A group of blocks on a page, under a 2px ink rule with a caps label (the system's section style).
 * The label is a real h2, so the page outline makes sense.
 */
function DashboardSection({
  title,
  action,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & { title: string; action?: React.ReactNode }) {
  const id = React.useId()
  return (
    <section data-slot="dashboard-section" aria-labelledby={id} className={cn("mb-10 grid gap-4 dense:mb-8 dense:gap-3", className)} {...props}>
      <div className="flex min-h-control-sm items-center justify-between gap-3 border-t-2 border-foreground pt-3">
        <h2 id={id} className="font-label-caps m-0 text-xs text-muted-foreground">
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  )
}

export { DashboardSection, PageHeader }
