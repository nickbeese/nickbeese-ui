import * as React from "react"
import { CircleCheck, CircleDashed, CircleMinus, Clock, TriangleAlert } from "lucide-react"

import { cn } from "@/lib/utils"

const config = {
  success: { tone: "text-success", Icon: CircleCheck },
  warning: { tone: "text-warning", Icon: TriangleAlert },
  /** Errors and failures only (BRAND-03). */
  danger: { tone: "text-danger", Icon: TriangleAlert },
  progress: { tone: "text-foreground", Icon: Clock },
  /** Finished without success: rejected, cancelled, declined. An outcome, not an error, so never red. */
  closed: { tone: "text-muted-foreground", Icon: CircleMinus },
  neutral: { tone: "text-muted-foreground", Icon: CircleDashed },
} as const

export type Status = keyof typeof config

/**
 * A status always shows an icon AND a word (COL-05, A11Y-09). The word is the children.
 * Plain icon and word: no border, no fill, so a status never looks like a button (BRAND-08).
 * `danger` is for errors and failures only. Outcomes like rejected or cancelled use `closed`.
 * <StatusBadge status="warning">Due Friday</StatusBadge>
 */
function StatusBadge({ status, className, children, ...props }: React.ComponentProps<"span"> & { status: Status }) {
  const { tone, Icon } = config[status]
  return (
    <span
      data-slot="status-badge"
      data-status={status}
      className={cn("inline-flex w-fit shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold leading-5 [&>svg]:size-4", tone, className)}
      {...props}
    >
      <Icon aria-hidden strokeWidth={2} />
      {children}
    </span>
  )
}

export { StatusBadge }
