"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export interface SegmentedOption<T extends string> {
  value: T
  label: string
}

/**
 * Pick one of a few options, for filters and view switches. The chosen one is bold with a dark line under it,
 * never a solid fill, so it can't be mistaken for a button (A11Y-12). As wide as its options, never full width.
 * Radio buttons underneath, so arrow keys and screen readers work as expected.
 */
function Segmented<T extends string>({
  legend,
  options,
  value,
  onValueChange,
  className,
}: {
  /** Says what is being chosen. Read by screen readers only. */
  legend: string
  options: SegmentedOption<T>[]
  value: T
  onValueChange: (value: T) => void
  className?: string
}) {
  const name = React.useId()
  return (
    <fieldset data-slot="segmented" className={cn("m-0 min-w-0 border-0 p-0", className)}>
      <legend className="sr-only">{legend}</legend>
      <div className="inline-flex max-w-full flex-wrap gap-x-5 border-b border-border">
        {options.map((o) => (
          <label
            key={o.value}
            className={cn(
              "-mb-px flex min-h-control cursor-pointer items-center border-b-[3px] border-transparent px-0.5 pt-[3px] text-base font-medium text-muted-foreground",
              "hover:border-border-strong hover:text-foreground",
              "has-[:checked]:border-foreground has-[:checked]:font-bold has-[:checked]:text-foreground",
              "has-[:focus-visible]:rounded-sm has-[:focus-visible]:focus-ring"
            )}
          >
            <input
              type="radio"
              id={`${name}-${o.value}`}
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onValueChange(o.value)}
              className="sr-only"
            />
            {/* The hidden bold copy holds the width, so nothing moves when the choice changes. */}
            <span
              data-label={o.label}
              className="grid whitespace-nowrap after:invisible after:h-0 after:overflow-hidden after:font-bold after:content-[attr(data-label)]"
            >
              {o.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export { Segmented }
