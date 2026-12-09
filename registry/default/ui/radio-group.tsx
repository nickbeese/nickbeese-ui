"use client"

import * as React from "react"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function RadioGroup({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return <RadioGroupPrimitive.Root data-slot="radio-group" className={cn("grid gap-3", className)} {...props} />
}

function RadioGroupItem({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "peer grid size-6 shrink-0 cursor-pointer place-items-center rounded-full border-2 border-border-strong bg-surface",
        "transition-colors duration-fast hover:border-foreground data-[state=checked]:border-foreground",
        "outline-none focus-visible:focus-ring",
        "aria-invalid:border-danger",
        "disabled:cursor-not-allowed disabled:border-disabled disabled:bg-disabled",
        className
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator className="size-3 rounded-full bg-foreground" />
    </RadioGroupPrimitive.Item>
  )
}

export { RadioGroup, RadioGroupItem }
