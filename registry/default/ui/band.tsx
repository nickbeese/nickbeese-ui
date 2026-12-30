import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * A full-width band of a showcase page (portfolio, case study, deck-style story).
 * - canvas: grey canvas that white Cards sit on (variant="showcase").
 * - stage: always dark, in both themes. For covers and chapter dividers.
 *   Inside a stage band the text, border, link and focus tokens are re-pointed,
 *   so every component inside just works without per-element overrides.
 * - page: the normal page background.
 * - brand: a calm grey, one step deeper than the canvas.
 */
const tones = {
  canvas: "bg-canvas text-foreground",
  stage:
    "bg-stage text-stage-foreground [--foreground:var(--stage-foreground)] [--muted-foreground:var(--stage-muted)] [--border:var(--stage-muted)] [--border-strong:var(--stage-foreground)] [--brand-text:var(--stage-foreground)] [--primary:var(--stage-foreground)] [--primary-foreground:var(--stage)] [--primary-hover:var(--stage-muted)] [--focus-inner:var(--stage)] [--focus-outer:var(--stage-foreground)] [--canvas-card:var(--stage-card)]",
  page: "bg-background text-foreground",
  brand:
    "bg-brand text-brand-foreground [--foreground:var(--brand-foreground)] [--muted-foreground:var(--brand-foreground)] [--border:var(--brand-foreground)] [--border-strong:var(--brand-foreground)] [--focus-inner:var(--brand)] [--focus-outer:var(--brand-foreground)]",
} as const

type BandTone = keyof typeof tones

function Band({
  tone = "canvas",
  as: Tag = "section",
  fill = false,
  className,
  innerClassName,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "ref"> & {
  tone?: BandTone
  as?: "section" | "header" | "footer" | "div"
  /** Make the band at least one screen tall (covers). */
  fill?: boolean
  innerClassName?: string
}) {
  return (
    <Tag
      data-slot="band"
      data-tone={tone}
      className={cn(tones[tone], "px-5 py-16 sm:px-10 sm:py-24", fill && "flex min-h-svh flex-col justify-center", className)}
      {...props}
    >
      <div className={cn("mx-auto w-full max-w-[1280px]", innerClassName)}>{children}</div>
    </Tag>
  )
}

export { Band, type BandTone }
