"use client"

import * as React from "react"
import { Toaster as Sonner, type ToasterProps } from "sonner"
import { CircleAlert, CircleCheck, Info, LoaderCircle, TriangleAlert } from "lucide-react"

/**
 * Toasts. Put <Toaster /> once near the root, then call `toast("Saved")` from "sonner".
 * Toasts disappear, so never put the only copy of important info (or an error that
 * needs action) in one. Use <Alert> for that.
 */
function Toaster({ theme = "system", ...props }: ToasterProps) {
  return (
    <Sonner
      theme={theme}
      className="toaster group"
      duration={6000}
      icons={{
        success: <CircleCheck className="size-5" aria-hidden />,
        info: <Info className="size-5" aria-hidden />,
        warning: <TriangleAlert className="size-5" aria-hidden />,
        error: <CircleAlert className="size-5" aria-hidden />,
        loading: <LoaderCircle className="size-5 animate-spin" aria-hidden />,
      }}
      style={
        {
          "--normal-bg": "var(--surface)",
          "--normal-text": "var(--foreground)",
          "--normal-border": "var(--foreground)",
          "--border-radius": "var(--radius-md)",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: "!border-2 !font-body !text-base !gap-3 !p-4",
          title: "!font-semibold",
          description: "!text-muted-foreground",
          error: "!text-danger",
          actionButton: "!bg-primary !text-primary-foreground !rounded-sm !min-h-9 !px-3 !font-medium",
          cancelButton: "!bg-surface-2 !text-foreground !rounded-sm !min-h-9 !px-3",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
