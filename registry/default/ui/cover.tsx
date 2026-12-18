import * as React from "react"

import { cn } from "@/lib/utils"

import { Band, type BandTone } from "@/components/ui/band"

/**
 * The opening of a portfolio, case study or deck-style page: a huge caps title,
 * one line of lead (use <Accent> for a serif italic word or two), then an optional
 * footer such as a LogoRow. Stage (dark) by default.
 */
function Cover({
  title,
  lead,
  eyebrow,
  tone = "stage",
  children,
  className,
}: {
  title: React.ReactNode
  lead?: React.ReactNode
  eyebrow?: React.ReactNode
  tone?: BandTone
  /** Sits under a rule at the bottom of the cover: a LogoRow, FactList or links. */
  children?: React.ReactNode
  className?: string
}) {
  return (
    <Band as="header" tone={tone} fill className={className} innerClassName="grid gap-10 sm:gap-14">
      <div className="grid gap-6 sm:gap-10">
        {eyebrow && <p className="font-label-caps m-0 text-xs text-muted-foreground">{eyebrow}</p>}
        <h1 className="m-0 font-display text-[clamp(3.5rem,16vw,14rem)] font-extrabold uppercase leading-[.9] tracking-[-.035em] text-balance">
          {title}
        </h1>
        {lead && (
          <p className="m-0 max-w-[40ch] font-display text-[clamp(1.5rem,3.2vw,2.75rem)] font-bold leading-[1.1] tracking-[-.02em]">
            {lead}
          </p>
        )}
      </div>
      {children}
    </Band>
  )
}

/** One or two words in Instrument Serif italic inside a big heading. Decoration only. */
function Accent({ className, ...props }: React.ComponentProps<"em">) {
  return <em data-slot="accent" className={cn("font-serif font-normal italic tracking-normal", className)} {...props} />
}

export { Accent, Cover }
