"use client"

import * as React from "react"
import { Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { DialogFooter } from "@/components/ui/dialog"

/** Moves focus without scrolling the fields behind the footer. */
const focusQuietly = (el: HTMLButtonElement | null) => el?.focus({ preventScroll: true })

/**
 * The buttons at the bottom of an edit panel: Delete on the left, which asks first, and Save on the right (INT-15, INT-16).
 * Leave out `onDelete` when adding something new. `children` is the save button.
 * <DeleteFooter what="event" onDelete={remove}><Button>Save changes</Button></DeleteFooter>
 */
function DeleteFooter({
  what,
  onDelete,
  busy,
  children,
}: {
  /** The thing being deleted, as it reads in a sentence: "event". */
  what: string
  onDelete?: () => void
  busy?: boolean
  children: React.ReactNode
}) {
  const [asking, setAsking] = React.useState(false)
  const [kept, setKept] = React.useState(false)
  const question = React.useId()

  if (asking)
    return (
      <DialogFooter key="confirm" role="group" aria-labelledby={question} className="justify-start">
        <span id={question} className="basis-full font-semibold">
          Delete this {what} for good?
        </span>
        <Button
          type="button"
          variant="outline"
          disabled={busy}
          ref={focusQuietly}
          onClick={() => {
            setKept(true)
            setAsking(false)
          }}
        >
          Keep it
        </Button>
        <Button type="button" variant="danger" disabled={busy} onClick={onDelete}>
          <Trash2 aria-hidden /> Delete
        </Button>
      </DialogFooter>
    )

  return (
    <DialogFooter key="actions">
      {onDelete && (
        // After "Keep it", focus comes back here
        <Button type="button" variant="ghost" disabled={busy} ref={kept ? focusQuietly : undefined} onClick={() => setAsking(true)} className="-ml-3 mr-auto px-3">
          <Trash2 aria-hidden /> Delete
        </Button>
      )}
      {children}
    </DialogFooter>
  )
}

export { DeleteFooter }
