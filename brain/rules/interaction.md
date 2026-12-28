# Interaction

How things behave. Grounded mostly in NN/g's 10 usability heuristics (H1 to H10).

**INT-01 Always say what is happening.** Any action over 100ms shows feedback; over 1s shows progress; over 10s shows progress with an estimate and a way to cancel. *Source:* H1 visibility of system status; NN/g response-time limits.

**INT-02 Use the user's words.** Labels, menus and errors use the words people use, not internal or technical names. *Source:* H2 match with the real world.

**INT-03 Undo for small things, confirm for deletes.** Prefer reversible actions with undo over "Are you sure?" dialogs. Deleting is the exception: it always asks first (INT-16), unless it is a quick list item with an Undo. *Source:* H3 user control and freedom; Nick, 2026-12-25.

**INT-04 Same thing, same look, same place.** One pattern per job across the product. Primary actions sit in the same position on every screen. *Source:* H4 consistency and standards.

**INT-05 Prevent errors before messaging them.** Constrain inputs (date pickers for dates, sensible defaults, disable impossible options with an explanation). *Source:* H5 error prevention.

**INT-06 Show, don't make them remember.** Keep context visible: selected filters, the step you are on, what you typed earlier. *Source:* H6 recognition rather than recall.

**INT-07 Shortcuts for the frequent, not instead of the obvious.** Keyboard shortcuts, bulk actions and saved views in Dense mode, always with a visible way to do the same thing. *Source:* H7 flexibility and efficiency.

**INT-08 Errors say what happened and how to fix it.** Plain words, no codes as the only message, no blame. *Source:* H9; GOV.UK error message pattern.

**INT-09 Help is in context.** Hint text under labels beats help pages. *Source:* H10.

**INT-10 One primary action per view.** Every screen has one obvious next step. Secondary actions are visibly secondary. *Source:* Refactoring UI; Apple HIG.

**INT-11 Forms ask only what they need.** Every field justifies itself. One thing per page for long or high-stakes forms; end with a "check your answers" page. *Source:* GOV.UK question pages and check answers patterns.

**INT-12 Empty states are invitations.** For a page or block that is the place to add the first thing (optional sections hide instead, INT-17), an empty state explains what will appear and offers the first action. It is a place for personality (see `content.md`). *Source:* NN/g empty states.

**INT-13 Dropdown chevrons sit on the right edge.** A 20px chevron-down, 12 to 16px in from the right, centred vertically, with 40px of right padding reserved so long values truncate before they reach it. It belongs to the control, not the text. Use the `Select` component, or the native-select recipe in the skill for HTML. *Source:* Nick, 2026-12-20; GOV.UK select; iOS and macOS pop-up buttons.

**INT-14 One height for controls.** Buttons, drop lists and fields are all 44px, in Loud and Dense, so any row of them lines up. The tokens do this; don't override heights. Set heights with the tokens or in px, because in a Dense app a rem is 14px and `min-h-11` comes out at 38.5px. *Source:* Nick, 2026-12-25.

**INT-15 Save is always in view.** On long forms people forget a button they can't see. In a panel, `DialogFooter` stays at the bottom while the fields scroll. On a page, keep a Save bar in view once something has changed. *Source:* Nick, 2026-12-25.

**INT-16 Delete is last, and asks first.** The delete for a whole thing goes at the very bottom of its page or panel, away from Save, never up in the header. It asks before it happens and names the thing ("Delete this event for good?"), with "Keep it" focused. `DeleteFooter` does this in panels. *Source:* Nick, 2026-12-23 and 2026-12-25.

**INT-17 Empty sections are hidden.** An optional section on a page with other things to show disappears when it has nothing in it. Keep a way to add to it elsewhere, and never hide an error or a section that is still loading as if it were empty. *Source:* Nick, 2026-12-25.
