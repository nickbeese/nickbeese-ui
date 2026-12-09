"use client"

import * as React from "react"
import { Switch as SwitchPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

/** On = ink track, thumb slides right. Position (not colour alone) shows the state. Pair with <Label htmlFor>. */
function Switch({ className, ...props }: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border-2 border-border-strong bg-surface-2 p-0.5",
        "transition-colors duration-fast hover:border-foreground",
        "data-[state=checked]:border-foreground data-[state=checked]:bg-foreground",
        "outline-none focus-visible:focus-ring",
        "disabled:cursor-not-allowed disabled:border-disabled disabled:bg-disabled",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block size-6 rounded-full bg-foreground shadow-sm transition-transform duration-fast ease-ds",
          "data-[state=checked]:translate-x-6 data-[state=checked]:bg-background"
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
