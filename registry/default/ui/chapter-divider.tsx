import * as React from "react"

import { cn } from "@/lib/utils"

import { Band, type BandTone } from "@/components/ui/band"
import { type Fact, FactList } from "@/components/ui/fact-list"
import { SectionFooter } from "@/components/ui/section-footer"

/**
 * Chapter break in a long story (the deck's "CASE STUDY 01" slide): a huge caps title,
 * a few "Label: value" lines (role, problem, what I did, result), then the rule with a
 * logo and the chapter's name. The title is a real h2, so the page outline holds.
 * Stage (dark) by default.
 */
function ChapterDivider({
  title,
  facts,
  summary,
  logo,
  name,
  label,
  tone = "stage",
  className,
  ...props
}: Omit<React.ComponentProps<"section">, "title" | "ref"> & {
  title: React.ReactNode
  facts?: Fact[]
  summary?: React.ReactNode
  /** Decorative logo for the footer; `name` is what screen readers hear. */
  logo?: React.ReactNode
  name?: string
  /** The chapter's name in the footer ("Video selfie module"). */
  label?: React.ReactNode
  tone?: BandTone
}) {
  const id = React.useId()
  return (
    <Band tone={tone} aria-labelledby={id} className={cn("sm:py-32", className)} innerClassName="grid gap-8 sm:gap-10" {...props}>
      <h2 id={id} className="m-0 font-display text-[clamp(3rem,10vw,8.5rem)] font-extrabold uppercase leading-[.9] tracking-[-.035em] text-balance">
        {title}
      </h2>
      {summary && <p className="m-0 max-w-[55ch] text-body-lg">{summary}</p>}
      {facts && <FactList layout="inline" facts={facts} />}
      {name && <SectionFooter className="mt-2 sm:mt-4" logo={logo} name={name} label={label} />}
    </Band>
  )
}

export { ChapterDivider }
