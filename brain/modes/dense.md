# Mode: Dense

**For:** tools, dashboards, admin screens, tables, settings, anything used for hours.

| Setting | Value |
|---|---|
| Type | body 14px / 1.45, small 13px (labels and table meta only), h1 28, h2 20, h3 16 |
| Buttons | 36px default, 44px for primary actions, icon buttons 36px |
| Inputs | 40px |
| Table rows | 40px default, 32px compact (with 36px row hit area) |
| Targets | 36px minimum with 8px spacing on pointer devices; 44px on touch (A11Y-05) |
| Spacing | 4/8/12/16/24 mostly; sections 32 to 48px apart |
| Colour volume | calm: ink and neutrals; honey for selection and the single primary action; loud colours only for status or a highlight |
| Motion | 150ms state changes only (MO-02) |
| Voice | plain; personality only in empty states |

**How to turn it on.** These sizes are tokens (`dense` in `tokens/tokens.json`). Add `class="dense"` to `<html>` for a whole app, or to any container for one area. Inside it, `--text-body`, `--text-h1..h3`, `--spacing-control*`, `--spacing-input`, `--spacing-row*` and Tailwind's `text-sm`/`text-base`/`text-lg` switch to the values above, and components use the `dense:` variant for padding and icon sizes. `DashboardShell` is Dense by default. Popovers and menus render at the end of `<body>`, so put `dense` on `<html>` when the whole app is Dense.

**Building blocks:** `dashboard-shell`, `page-header` (with `DashboardSection`), `stat-tile` (with `StatGrid`), `sparkline`, `chart-card`, `line-chart`, `bar-chart`, `status-badge`, `empty-state`, `activity-list`. Install them all with `npx shadcn@latest add <REGISTRY>/dashboard.json`. Live example: the demo's `#/dashboard` page.

**Look to:** GOV.UK for clarity, NYT for data tables and graphics, Apple system apps for restraint.

**Watch for:** tiny grey text (A11Y-01 still applies at 13px), icon-only toolbars without labels or tooltips, cramped click targets.
