import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const alertVariants = cva(
  "relative grid w-full grid-cols-[0_1fr] items-start gap-y-1 rounded-md border px-5 py-4 text-base has-[>svg]:grid-cols-[24px_1fr] has-[>svg]:gap-x-3 [&>svg]:size-6 [&>svg]:translate-y-px [&>svg]:text-current dense:px-4 dense:py-3 dense:has-[>svg]:grid-cols-[20px_1fr] dense:[&>svg]:size-5",
  {
    variants: {
      variant: {
        /** Notices are not controls (BRAND-08): a tinted fill or a coloured edge, never a dark outline. */
        default: "border-transparent bg-surface-2 text-foreground",
        brand: "border-transparent bg-brand text-brand-foreground [&_[data-slot=alert-description]]:text-brand-foreground",
        /** Use TriangleAlert as the icon (A11Y-09). */
        danger: "border-border border-l-[6px] border-l-danger bg-surface text-danger [&_[data-slot=alert-description]]:text-foreground",
        success: "border-border border-l-[6px] border-l-success bg-surface text-success [&_[data-slot=alert-description]]:text-foreground",
        warning: "border-border border-l-[6px] border-l-warning bg-surface text-warning [&_[data-slot=alert-description]]:text-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

/**
 * Use role="alert" (default for danger) only for urgent messages that appear after a user action.
 * Static notices get role="status" or no role.
 */
function Alert({ className, variant, role, ...props }: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role={role ?? (variant === "danger" ? "alert" : "status")}
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="alert-title" className={cn("col-start-2 font-semibold leading-snug", className)} {...props} />
}

function AlertDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn("col-start-2 grid gap-1 text-muted-foreground [&_p]:leading-relaxed", className)}
      {...props}
    />
  )
}

export { Alert, AlertDescription, AlertTitle }
