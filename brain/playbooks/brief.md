# Playbook: the brief

Every piece of work starts here. Five lines, written before any pixels, shown at the top of the hand-off.

```
For:        who it's for and the job they're trying to do
Context:    where and how it's used (device, time pressure, frequency)
Mode:       Loud | Dense | Sketch (see modes/)
Success:    what "good" looks like, ideally something you could test
Constraints: content, data, tech, deadlines, anything fixed
```

Rules:

- **Don't stop to ask.** If Nick's request leaves gaps, fill them with the most likely answer and mark it `(assumed)`. He can correct it in one word.
- **Disambiguate the pattern.** Name the UX pattern you mean ("a settings page for one account", not "a profile page") so the build doesn't drift. *Source:* NN/g AI prototyping study.
- **Write a "How might we".** One line that frames the problem as an opportunity: "How might we let a busy owner see overdue invoices at a glance?" *Source:* IDEO Design Kit.
- **List the states.** Which of empty, loading, error, partial, success, long text apply (P3).

Example:

```
For:        a freelance designer checking which invoices are overdue
Context:    laptop, a few times a week, often between other tasks (assumed)
Mode:       Dense
Success:    finds every overdue invoice and its amount in under 5 seconds
Constraints: uses the table, badge and button components; up to 200 invoices
HMW:        How might we make what's overdue impossible to miss without shouting?
States:     empty (no invoices), loading, error (sync failed), long names
```
