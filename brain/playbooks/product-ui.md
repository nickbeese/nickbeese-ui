# Playbook: product UI

Apps, tools, dashboards, settings, forms. Usually Dense mode.

1. **Start from the task.** Write the steps the person takes. Design the happy path, then every state (P3).
2. **Use the components.** button, input, select, checkbox, radio-group, switch, tabs, card, dialog, dropdown-menu, tooltip, toast, badge, avatar, table, alert. Need something else? Check `patterns/` first, then flag it in `memory/gaps.md`.
3. **Layout:** a clear page title (h1), one primary action top-right or at the end of the form, filters above the content they filter, a calm canvas.
4. **Tables:** tabular figures, right-aligned numbers, sortable headers as buttons, sticky header for long tables, a row action menu instead of many icons.
5. **Forms:** follow `patterns/forms.md`. Labels above fields, hints under labels, errors under hints, error summary on submit.
6. **Feedback:** INT-01 timings. Toasts for confirmation, inline alerts for problems.
7. **Empty states:** explain, invite, and allow a little personality (CT voice test).
8. **Check Dense sizes** (`modes/dense.md`) and that nothing loud has crept in.
