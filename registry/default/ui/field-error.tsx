import * as React from "react"
import { TriangleAlert } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * What's wrong with a field, read out as soon as it shows. Always the warning triangle, never a circled X,
 * which looks like a close button (A11Y-09). Point the field's `aria-describedby` at its `id`.
 */
function FieldError({ className, children, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="field-error"
      role="alert"
      className={cn("m-0 flex items-center gap-1.5 text-small font-medium text-danger", className)}
      {...props}
    >
      <TriangleAlert className="size-[18px] shrink-0" aria-hidden /> {children}
    </p>
  )
}

export { FieldError }
