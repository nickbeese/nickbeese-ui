import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Scrolls sideways on small screens. Add <TableCaption> (can be sr-only) so the table has a name.
 * Pass `label` to make the scroll area keyboard-focusable with a name (for wide tables).
 */
function Table({ className, label, ...props }: React.ComponentProps<"table"> & { label?: string }) {
  return (
    <div
      data-slot="table-container"
      className="relative w-full overflow-x-auto rounded-sm outline-none focus-visible:focus-ring"
      {...(label ? { tabIndex: 0, role: "region", "aria-label": label } : {})}
    >
      <table data-slot="table" className={cn("w-full caption-bottom border-collapse text-base", className)} {...props} />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return <thead data-slot="table-header" className={cn("[&_tr]:border-b-2 [&_tr]:border-foreground", className)} {...props} />
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={cn("[&_tr:last-child]:border-0", className)} {...props} />
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn("border-t-2 border-foreground bg-surface-2 font-semibold [&>tr]:last:border-b-0", className)}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn("border-b border-border transition-colors hover:bg-surface-2 data-[state=selected]:bg-surface-2", className)}
      {...props}
    />
  )
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      scope="col"
      className={cn("font-label-caps h-12 whitespace-nowrap px-3 text-left align-middle text-xs text-muted-foreground dense:h-10 dense:px-2.5", className)}
      {...props}
    />
  )
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return <td data-slot="table-cell" className={cn("h-row px-3 py-2 align-middle dense:px-2.5 dense:py-1.5", className)} {...props} />
}

function TableCaption({ className, ...props }: React.ComponentProps<"caption">) {
  return <caption data-slot="table-caption" className={cn("mt-4 text-sm text-muted-foreground dense:mt-3", className)} {...props} />
}

export { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow }
