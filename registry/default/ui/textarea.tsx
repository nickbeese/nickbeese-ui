import * as React from "react"

import { cn } from "@/lib/utils"
import { fieldStyles } from "@/components/ui/input"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(fieldStyles, "max-w-[672px] field-sizing-content min-h-32 px-4 py-3.5 leading-normal dense:min-h-24 dense:px-3 dense:py-2", className)}
      {...props}
    />
  )
}

export { Textarea }
