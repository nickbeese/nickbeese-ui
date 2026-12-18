import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * The deck's slide footer: a thin rule across the section, then a small logo and an
 * optional label ("Video selfie module"). Tells people which story they're in.
 * The logo is decorative; pass `name` so screen readers hear the organisation.
 */
function SectionFooter({
  logo,
  name,
  label,
  className,
}: {
  /** Inline SVG (fill="currentColor") or <img alt="">. Falls back to the name as a wordmark. */
  logo?: React.ReactNode
  name: string
  label?: React.ReactNode
  className?: string
}) {
  return (
    <div data-slot="section-footer" className={cn("mt-12 flex min-h-12 items-center gap-4 border-t border-foreground pt-4 sm:mt-16", className)}>
      {logo ? (
        <>
          <span aria-hidden="true" className="flex h-6 items-center [&_img]:max-h-6 [&_img]:w-auto [&_svg]:max-h-6 [&_svg]:w-auto">
            {logo}
          </span>
          <span className="sr-only">{name}</span>
        </>
      ) : (
        <span className="font-display text-body font-bold">{name}</span>
      )}
      {label && <span className="text-small font-semibold">{label}</span>}
    </div>
  )
}

export { SectionFooter }
