import * as React from "react"
import { CircleCheck, CircleDashed, CircleMinus, CircleX, Clock, TriangleAlert } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const config = {
  success: { variant: "success", Icon: CircleCheck },
  warning: { variant: "warning", Icon: TriangleAlert },
  /** Errors and failures only (BRAND-03). */
  danger: { variant: "danger", Icon: CircleX },
  progress: { variant: "default", Icon: Clock },
  /** Finished without success: rejected, cancelled, declined. An outcome, not an error, so never red. */
  closed: { variant: "default", Icon: CircleMinus },
  neutral: { variant: "default", Icon: CircleDashed },
} as const

export type Status = keyof typeof config

/**
 * A status always shows an icon AND a word (COL-05, A11Y-09). The word is the children.
 * `danger` is for errors and failures only. Outcomes like rejected or cancelled use `closed`.
 * <StatusBadge status="warning">Due Friday</StatusBadge>
 */
function StatusBadge({ status, className, children, ...props }: React.ComponentProps<"span"> & { status: Status }) {
  const { variant, Icon } = config[status]
  return (
    <Badge data-slot="status-badge" data-status={status} variant={variant} className={cn(className)} {...props}>
      <Icon aria-hidden strokeWidth={2} />
      {children}
    </Badge>
  )
}

export { StatusBadge }
