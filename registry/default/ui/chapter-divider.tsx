import * as React from "react"

import { cn } from "@/lib/utils"

import { Band, type BandTone } from "@/components/ui/band"
import { type Fact, FactList } from "@/components/ui/fact-list"

/**
 * Chapter break in a long story (the deck's divider slide): number, logo, title,
 * a line of summary and a few facts. Its title is a real h2, so the page outline holds.
 * Stage (dark) by default; canvas or brand also work.
 */
function ChapterDivider({
  number,
  title,
  logo,
  summary,
  facts,
  tone = "stage",
  className,
  ...props
}: Omit<React.ComponentProps<"section">, "title" | "ref"> & {
  number?: string
  title: React.ReactNode
  /** Inline SVG or <img alt=""> in currentColor. Decorative: say the name in the title or facts. */
  logo?: React.ReactNode
  summary?: React.ReactNode
  facts?: Fact[]
  tone?: BandTone
}) {
  const id = React.useId()
  return (
    <Band tone={tone} aria-labelledby={id} className={cn("sm:py-32", className)} innerClassName="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16" {...props}>
      <div className="grid gap-6">
        {(number || logo) && (
          <div className="flex items-center gap-5">
            {number && <span className="font-display text-h2 font-bold leading-none tabular-nums text-muted-foreground">{number}</span>}
            {logo && (
              <span aria-hidden="true" className="flex h-12 items-center [&_img]:max-h-12 [&_img]:w-auto [&_svg]:max-h-12 [&_svg]:w-auto">
                {logo}
              </span>
            )}
          </div>
        )}
        <h2 id={id} className="m-0 font-display text-[clamp(2.5rem,7vw,5.5rem)] font-extrabold leading-[.95] tracking-[-.03em] text-balance">
          {title}
        </h2>
      </div>
      {(summary || facts) && (
        <div className="grid gap-8">
          {summary && <p className="m-0 max-w-[45ch] text-body-lg">{summary}</p>}
          {facts && <FactList facts={facts} />}
        </div>
      )}
    </Band>
  )
}

export { ChapterDivider }
