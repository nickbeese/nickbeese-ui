# Forms

Adapted from the GOV.UK Design System (OGL v3.0). See README for attribution.

## Question pages
- For long or high-stakes forms, ask **one question per page**. The question is the page heading (h1) and the label at the same time.
- Short, low-stakes forms (sign in, contact) can be a single page.
- Every page has a back link and one "Continue" button.

## Labels, hints, errors
- Labels sit above the field, always visible. Never use placeholder text as a label.
- Hint text sits between the label and the field, linked with `aria-describedby`.
- Fields are never full width (LT-14). Field width matches the expected answer (a postcode field is short).
- Mark optional fields "(optional)" rather than marking required ones with asterisks.

## Error messages
- Validate on submit, not while typing.
- Each error appears above the field, below the hint, with a warning triangle, the danger colour and a 4px danger bar on the left of the field group.
- Say what to do: "Enter your email address", "Enter a date in the past", "The amount must be £1 or more".
- Keep the person's input in the field so they can fix it.

## Error summary
- When there are errors, show an error summary at the top of the page, titled "There is a problem", listing each error as a link to its field.
- Move focus to the summary on submit. Prefix the page title with "Error: ".

## Dates
- For dates people know (birthdays), use three fields: day, month, year.
- For dates people pick (bookings), use a date picker with a typed-input fallback.

## Check your answers
- End multi-page forms with a page listing every answer with a "Change" link beside it. Then one clear submit button that says what happens ("Send application").

## Saving and deleting
- Save stays in view while the fields scroll (INT-15). Delete goes at the very bottom and asks first (INT-16).

## Confirmation
- After submitting, show a confirmation with what happens next and any reference number, in a big aqua panel (brand moment).
