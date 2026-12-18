import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * The top of a showcase section (a deck slide's title): an optional kicker in plain
 * sentence case ("Case study 01: Video selfie module"), then a big bold title.
 */
function SectionHeader({
  kicker,
  title,
  as: Tag = "h2",
  id,
  className,
  children,
}: {
  kicker?: React.ReactNode
  title: React.ReactNode
  as?: "h1" | "h2" | "h3"
  id?: string
  className?: string
  /** Optional line of context under the title. */
  children?: React.ReactNode
}) {
  return (
    <div data-slot="section-header" className={cn("mb-8 grid gap-3 sm:mb-10", className)}>
      {kicker && <p className="m-0 text-body text-muted-foreground">{kicker}</p>}
      <Tag id={id} className="m-0 max-w-[22ch] font-display text-[clamp(2rem,4.6vw,3.75rem)] font-bold leading-[1.02] tracking-[-.03em] text-balance">
        {title}
      </Tag>
      {children && <div className="max-w-[60ch] text-body-lg text-muted-foreground">{children}</div>}
    </div>
  )
}

export { SectionHeader }
