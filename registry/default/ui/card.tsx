import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * `variant="showcase"`: the white card on a grey canvas (Band tone="canvas"). No border,
 * 16px radius, 32px padding. On a stage band it turns dark (stage-card); for portfolio, case study and deck-style pages.
 */
function Card({ className, variant = "default", ...props }: React.ComponentProps<"div"> & { variant?: "default" | "showcase" }) {
  return (
    <div
      data-slot="card"
      data-variant={variant}
      className={cn(
        "grid gap-3.5 text-foreground",
        variant === "default" && "rounded-lg bg-surface border border-border p-7 dense:gap-3 dense:p-5",
        variant === "showcase" && "content-start gap-5 rounded-lg bg-canvas-card p-7 sm:p-8",
        className
      )}
      {...props}
    />
  )
}

/** Small caps label above a card title ("Case study", "2019"). */
function CardEyebrow({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="card-eyebrow" className={cn("font-label-caps m-0 text-xs text-muted-foreground", className)} {...props} />
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-header" className={cn("grid gap-1.5", className)} {...props} />
}

/** Renders an h3 by default; pass `asChild`-style element via `as` if a different level is right for the page. */
function CardTitle({
  className,
  as: Tag = "h3",
  ...props
}: React.ComponentProps<"h3"> & { as?: "h2" | "h3" | "h4" }) {
  return <Tag data-slot="card-title" className={cn("font-display text-2xl font-bold leading-tight dense:text-h3", className)} {...props} />
}

function CardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="card-description" className={cn("m-0 text-muted-foreground", className)} {...props} />
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn(className)} {...props} />
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-footer" className={cn("mt-1.5 flex flex-wrap items-center gap-3", className)} {...props} />
}

export { Card, CardContent, CardEyebrow, CardDescription, CardFooter, CardHeader, CardTitle }
