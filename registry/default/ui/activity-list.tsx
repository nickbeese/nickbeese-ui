import * as React from "react"

import { cn } from "@/lib/utils"

export interface Activity {
  id: string
  /** What happened, in plain words: "Applied to Product Designer at Monzo". */
  title: React.ReactNode
  /** Machine-readable time (ISO) and how to show it ("08:12", "Yesterday"). */
  time: { iso: string; label: string }
  /** Which part of the app it came from: "Jobs", "Health". */
  source?: string
  icon?: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
  /** Optional trailing element, e.g. a <StatusBadge>. */
  status?: React.ReactNode
  href?: string
}

/** A newest-first feed of what changed. An ordered list with real <time> elements. */
function ActivityList({ items, className, label = "Recent activity" }: { items: Activity[]; className?: string; label?: string }) {
  return (
    <ol data-slot="activity-list" aria-label={label} className={cn("m-0 grid list-none p-0", className)}>
      {items.map((item) => {
        const Icon = item.icon
        return (
          <li key={item.id} className="flex items-start gap-3 border-b border-border py-3 last:border-b-0 dense:py-2.5">
            {Icon && (
              <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-md bg-surface-2 dense:size-7">
                <Icon className="size-4" aria-hidden />
              </span>
            )}
            <div className="grid min-w-0 flex-1 gap-0.5">
              <p className="m-0 break-words">
                {item.href ? <a href={item.href}>{item.title}</a> : item.title}
              </p>
              <p className="m-0 text-small text-muted-foreground">
                <time dateTime={item.time.iso}>{item.time.label}</time>
                {item.source && <> · {item.source}</>}
              </p>
            </div>
            {item.status && <div className="shrink-0">{item.status}</div>}
          </li>
        )
      })}
    </ol>
  )
}

export { ActivityList }
