import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * What a block shows when there's nothing in it yet. Says what will appear here and how to get it there.
 * This is one of the few places in Dense mode where a little personality is welcome.
 */
function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: {
  icon?: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
  title: string
  description?: React.ReactNode
  /** Usually one <Button>. Start its label with a verb. */
  action?: React.ReactNode
  className?: string
}) {
  return (
    <div
      data-slot="empty-state"
      className={cn("grid justify-items-start gap-3 rounded-lg border-2 border-dashed border-border-strong p-8 dense:gap-2 dense:p-6", className)}
    >
      {Icon && (
        <span className="grid size-12 place-items-center rounded-md bg-surface-2 dense:size-10">
          <Icon className="size-6 dense:size-5" aria-hidden />
        </span>
      )}
      <p className="m-0 font-display text-h3 font-bold">{title}</p>
      {description && <p className="m-0 max-w-[55ch] text-muted-foreground">{description}</p>}
      {action && <div className="pt-1">{action}</div>}
    </div>
  )
}

export { EmptyState }
