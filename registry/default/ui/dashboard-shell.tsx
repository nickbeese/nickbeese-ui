import * as React from "react"

import { cn } from "@/lib/utils"

export interface NavItem {
  label: string
  href: string
  /** A Lucide icon component. Always shown with its label. */
  icon?: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
  current?: boolean
  /** A count or short status after the label, e.g. "3". Give it words for screen readers with `badgeLabel`. */
  badge?: React.ReactNode
  badgeLabel?: string
}

/**
 * The frame for a dashboard app: skip link, top bar, side navigation (a strip under the top bar on small screens)
 * and the main landmark. Dense by default: pass dense={false} for the roomier scale.
 */
function DashboardShell({
  brand,
  nav,
  actions,
  dense = true,
  className,
  children,
}: {
  /** App name or logo, linked home. */
  brand: React.ReactNode
  nav: NavItem[]
  /** Right side of the top bar: search, theme toggle, account menu. */
  actions?: React.ReactNode
  dense?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <div data-slot="dashboard-shell" className={cn("min-h-dvh bg-background text-foreground", dense && "dense", className)}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:px-4 focus:py-3 focus:font-semibold focus:focus-ring"
      >
        Skip to main content
      </a>
      <header className="sticky top-0 z-30 flex min-h-14 items-center justify-between gap-4 border-b border-border bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/85 lg:px-6">
        <div className="min-w-0 font-display text-body-lg font-bold">{brand}</div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </header>
      <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
        {/* the border sits on the full-height column, so it runs the length of long pages */}
        <div className="border-b border-border lg:border-b-0 lg:border-r">
        <nav aria-label="Main" className="lg:sticky lg:top-14 lg:max-h-[calc(100dvh-3.5rem)] lg:overflow-y-auto">
          <ul className="m-0 flex list-none flex-wrap gap-1 p-2 lg:flex-col lg:flex-nowrap lg:p-3">
            {nav.map((item) => (
              <li key={item.href} className="shrink-0">
                <DashboardNavLink item={item} />
              </li>
            ))}
          </ul>
        </nav>
        </div>
        <main id="main" tabIndex={-1} className="min-w-0 px-4 py-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  )
}

function DashboardNavLink({ item }: { item: NavItem }) {
  const Icon = item.icon
  return (
    <a
      href={item.href}
      aria-current={item.current ? "page" : undefined}
      className={cn(
        "relative flex min-h-control-sm items-center gap-2.5 rounded-md px-3 font-medium text-foreground no-underline",
        "transition-colors duration-fast hover:bg-surface-2 outline-none focus-visible:focus-ring",
        "aria-[current=page]:bg-surface-2 aria-[current=page]:font-semibold",
        // current marker: a 3px ink bar (shape, not just colour)
        "after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:rounded-full after:bg-transparent aria-[current=page]:after:bg-foreground",
        "lg:after:inset-x-auto lg:after:inset-y-2 lg:after:left-0 lg:after:h-auto lg:after:w-[3px]"
      )}
    >
      {Icon && <Icon className="size-5 shrink-0 dense:size-4" aria-hidden />}
      <span className="whitespace-nowrap">{item.label}</span>
      {item.badge != null && (
        <span className="ml-auto rounded-sm bg-foreground px-1.5 text-[12px] font-semibold leading-5 text-background tabular-nums">
          {item.badge}
          {item.badgeLabel && <span className="sr-only"> {item.badgeLabel}</span>}
        </span>
      )}
    </a>
  )
}

export { DashboardShell }
