# Navigation

Adapted from GOV.UK Design System and BBC GEL Technical Guides (OGL v3.0). See README for attribution.

- **Skip link** first in the page, visible on focus, jumps to `<main>`.
- **Header:** logo/home link left, up to 5 top-level items, a menu button on small screens that is a real `<button>` with `aria-expanded`.
- **Site menu (GEL):** opens on click, not hover; Escape closes it and returns focus to the button; the current page is marked with `aria-current="page"` and a visual indicator that is not colour alone.
- **Tabs:** only for switching between views of the same thing. Arrow keys move between tabs, Tab moves into the panel. On small screens, tabs may become stacked sections. If people need to compare content, don't use tabs.
- **Breadcrumbs** for deep hierarchies; not a substitute for a back link in forms.
- **Pagination:** previous and next with page titles where meaningful; numbered links for long lists; the current page is not a link.
