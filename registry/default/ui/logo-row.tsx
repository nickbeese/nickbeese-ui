import * as React from "react"

import { cn } from "@/lib/utils"

type LogoRowItem = {
  /** The organisation's name. Read by screen readers; the logo itself is hidden from them. */
  name: string
  /** An inline SVG (fill="currentColor") or <img alt=""> so it follows the band's text colour. Falls back to the name as a wordmark. */
  logo?: React.ReactNode
  from: string
  /** Leave out for "Now". */
  to?: string
}

/**
 * Career or client strip: a rule, then logos in equal columns with the years under each.
 * Logos take the band's text colour, so they work on stage, canvas and page.
 */
function LogoRow({ items, label = "Where I've worked", className }: { items: LogoRowItem[]; label?: string; className?: string }) {
  return (
    <ol
      aria-label={label}
      data-slot="logo-row"
      className={cn(
        "m-0 grid list-none grid-cols-2 gap-x-6 gap-y-8 border-t-2 border-current p-0 pt-6 sm:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]",
        className
      )}
    >
      {items.map((item) => (
        <li key={item.name + item.from} className="grid content-start gap-3">
          <span className="flex h-10 items-center [&_img]:max-h-10 [&_img]:w-auto [&_svg]:max-h-10 [&_svg]:w-auto" aria-hidden={item.logo ? true : undefined}>
            {item.logo ?? <span className="font-display text-h3 font-bold">{item.name}</span>}
          </span>
          {item.logo && <span className="sr-only">{item.name}</span>}
          <span className="font-label-caps text-xs text-muted-foreground tabular-nums">
            <time dateTime={item.from}>{item.from}</time>
            <span aria-hidden="true" className="font-body"> → </span>
            <span className="sr-only"> to </span>
            {item.to ? <time dateTime={item.to}>{item.to}</time> : "Now"}
          </span>
        </li>
      ))}
    </ol>
  )
}

export { LogoRow, type LogoRowItem }
