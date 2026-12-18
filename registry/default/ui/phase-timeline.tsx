import * as React from "react"

import { cn } from "@/lib/utils"

type Phase = {
  title: string
  /** done and current get a solid dot; next gets an open ring. Always also said in words for screen readers. */
  status?: "done" | "current" | "next"
  items?: string[]
}

const statusWord = { done: "done", current: "current phase", next: "planned" } as const

/**
 * A plan in phases: a line with a dot per phase, the phase name, and its scope as outlined tags.
 * Stacks on phones.
 */
function PhaseTimeline({ phases, label = "Phases", className }: { phases: Phase[]; label?: string; className?: string }) {
  return (
    <ol aria-label={label} data-slot="phase-timeline" className={cn("m-0 grid list-none gap-8 p-0 md:grid-cols-[repeat(auto-fit,minmax(0,1fr))] md:gap-6", className)}>
      {phases.map((p) => {
        const status = p.status ?? "next"
        return (
          <li key={p.title} className="group grid content-start gap-3">
            <div className="relative flex h-5 items-center" aria-hidden="true">
              <span className="absolute inset-x-0 top-1/2 border-t-2 border-foreground md:-right-6 md:group-last:right-0" />
              <span
                className={cn(
                  "relative size-5 rounded-full border-2 border-foreground",
                  status === "next" ? "bg-canvas" : "bg-foreground"
                )}
              />
            </div>
            <h3 className="m-0 font-display text-h3 font-bold">
              {p.title}
              <span className="sr-only"> ({statusWord[status]})</span>
            </h3>
            {p.items && p.items.length > 0 && (
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {p.items.map((item) => (
                  <li key={item} className="font-label-caps rounded-sm border-[1.5px] border-foreground px-2.5 py-1 text-[11px] leading-4">
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </li>
        )
      })}
    </ol>
  )
}

export { type Phase, PhaseTimeline }
