import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * A quote card: where it came from in caps, then the words in bold italic.
 * Works on canvas (white card) and stage (dark card). Quote real people only, as said.
 */
function PullQuote({ source, children, className }: { source: string; children: React.ReactNode; className?: string }) {
  return (
    <figure data-slot="pull-quote" className={cn("m-0 grid content-start gap-3 rounded-lg bg-canvas-card p-6 sm:p-7", className)}>
      <figcaption className="font-label-caps order-first text-xs text-muted-foreground">{source}</figcaption>
      <blockquote className="m-0 font-display text-body-lg font-semibold italic leading-snug">
        <p className="m-0">“{children}”</p>
      </blockquote>
    </figure>
  )
}

export { PullQuote }
