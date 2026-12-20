import * as React from "react"
import { Slot } from "radix-ui"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center gap-1.5 whitespace-nowrap rounded-sm border-[1.5px] px-2.5 py-0.5 text-[13px] font-semibold leading-5 [&>svg]:size-3.5 [&>svg]:pointer-events-none",
  {
    variants: {
      variant: {
        /** Outlined, inherits ink. The default tag. */
        default: "border-current text-foreground",
        solid: "border-transparent bg-primary text-primary-foreground",
        brand: "border-transparent bg-brand text-brand-foreground",
        danger: "border-current text-danger",
        /** Status: pair with an icon and a word (COL-05). */
        /** Done: solid ink with a white tick (Nick, 2026-12-20). */
        success: "border-transparent bg-success text-success-foreground",
        /** Needs attention soon: tangerine fill, ink text. Never warning-coloured text. */
        warning: "border-transparent bg-warning text-warning-foreground",
        lime: "border-transparent bg-pop-lime text-pop-lime-foreground",
        yellow: "border-transparent bg-pop-yellow text-pop-yellow-foreground",
        orange: "border-transparent bg-pop-orange text-pop-orange-foreground",
        blue: "border-transparent bg-pop-blue text-pop-blue-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"
  return <Comp data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
