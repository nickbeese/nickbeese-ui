"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Tabs({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return <TabsPrimitive.Root data-slot="tabs" className={cn("flex min-w-0 flex-col", className)} {...props} />
}

function TabsList({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(
        // padding + negative margin leaves room for the 6px focus ring without clipping
        "-mx-2.5 -mt-2.5 flex gap-1 overflow-x-auto overflow-y-hidden border-b-2 border-border px-2.5 pt-2.5",
        className
      )}
      {...props}
    />
  )
}

function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "-mb-0.5 inline-flex min-h-12 flex-none cursor-pointer items-center gap-2 rounded-t-md border-b-[3px] border-transparent px-4.5 dense:min-h-10 dense:px-3",
        "text-base font-medium text-muted-foreground transition-colors duration-fast",
        "hover:bg-surface-2 hover:text-foreground",
        "data-[state=active]:border-foreground data-[state=active]:font-semibold data-[state=active]:text-foreground",
        "outline-none focus-visible:relative focus-visible:z-10 focus-visible:focus-ring",
        "disabled:pointer-events-none disabled:text-disabled-foreground",
        "[&_svg]:size-5 [&_svg]:shrink-0",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("rounded-md px-1 pb-1 pt-5 outline-none focus-visible:focus-ring", className)}
      {...props}
    />
  )
}

export { Tabs, TabsContent, TabsList, TabsTrigger }
