import * as React from "react"

import { cn } from "@/lib/utils"

/** Base control styles shared by Input, Textarea and Select. Never wider than 448px (LT-14): pass a narrower max-w-* when the answer is short. */
export const fieldStyles = [
  "w-full max-w-[448px] rounded-md border border-border-strong bg-surface text-base text-foreground",
  "transition-[border-color,box-shadow] duration-fast ease-ds",
  "placeholder:text-muted-foreground hover:border-foreground",
  "outline-none focus-visible:focus-field",
  "aria-invalid:border-danger",
  "disabled:cursor-not-allowed disabled:border-disabled disabled:bg-disabled disabled:text-disabled-foreground",
].join(" ")

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        fieldStyles,
        "min-h-input px-4 dense:px-3",
        "file:mr-3 file:border-0 file:bg-transparent file:font-semibold file:text-foreground",
        className
      )}
      {...props}
    />
  )
}

export { Input }
