import * as React from "react"

import { cn } from "@/lib/utils"
import { fieldStyles } from "@/components/ui/input"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(fieldStyles, "field-sizing-content min-h-32 px-4 py-3.5 leading-normal", className)}
      {...props}
    />
  )
}

export { Textarea }
