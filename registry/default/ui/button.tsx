import * as React from "react"
import { Slot } from "radix-ui"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  [
    "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-md border-2 border-transparent",
    "font-display font-medium leading-none tracking-normal no-underline",
    "transition-[background-color,color,box-shadow,transform] duration-fast ease-ds active:scale-[.97] motion-reduce:active:scale-100",
    "outline-none focus-visible:focus-ring",
    "disabled:pointer-events-none disabled:bg-disabled disabled:text-disabled-foreground disabled:border-transparent disabled:no-underline",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5 dense:[&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        /** Ink fill. The default, main action. */
        default: "bg-primary text-primary-foreground hover:bg-primary-hover",
        /** Honey fill, dark label. The brand moment: use once per view. */
        brand: "bg-brand text-brand-foreground hover:bg-brand-hover focus-visible:focus-ring-bright",
        outline: "border-foreground bg-transparent text-foreground hover:bg-surface-2",
        ghost:
          "bg-transparent px-4.5 text-foreground underline decoration-2 underline-offset-[5px] hover:bg-surface-2",
        /** Destructive actions only. */
        danger: "bg-danger text-danger-foreground hover:brightness-95",
        /** Loud colours for bands and marketing moments. */
        lime: "bg-pop-lime text-pop-lime-foreground hover:brightness-95 focus-visible:focus-ring-bright",
        yellow: "bg-pop-yellow text-pop-yellow-foreground hover:brightness-95 focus-visible:focus-ring-bright",
        orange: "bg-pop-orange text-pop-orange-foreground hover:brightness-95 focus-visible:focus-ring-bright",
        blue: "bg-pop-blue text-pop-blue-foreground hover:brightness-95",
      },
      size: {
        sm: "min-h-control-sm px-5.5 text-base dense:px-3.5",
        default: "min-h-control px-7.5 text-[18px] dense:px-4 dense:text-base",
        lg: "min-h-control-lg px-9.5 text-xl [&_svg:not([class*='size-'])]:size-6 dense:px-5 dense:text-base dense:[&_svg:not([class*='size-'])]:size-5",
        icon: "size-13 p-0 dense:size-control",
        "icon-sm": "size-control-sm p-0",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
)

export interface ButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  /** Render the child element (e.g. a link) with button styles. */
  asChild?: boolean
}

/**
 * Icon-only buttons MUST get an `aria-label`.
 */
function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button"
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
