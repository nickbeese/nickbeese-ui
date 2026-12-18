# Filter, sort and data tables

Adapted from BBC GEL and the GOV.UK Design System (OGL v3.0). See README for attribution.

## Filter and sort
- Filters sit above or beside the results they affect. Show how many results match.
- Applying a filter updates the results and announces the new count in a polite live region. Don't move focus.
- Active filters are visible as removable tags, with a "Clear all".
- Sort is a single select labelled "Sort by".

## Data tables
- Real `<table>` markup with `<th scope>` headers and a `<caption>` (can be visually hidden).
- Sortable columns: the header contains a button; `aria-sort` on the `<th>` reflects the state.
- Numbers right-aligned in tabular figures. Long text wraps, never truncates without a way to read it.
- On small screens, let the table scroll horizontally inside a focusable, labelled region, or reflow rows into cards.
