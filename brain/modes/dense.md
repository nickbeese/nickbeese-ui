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
| Colour volume | calm: ink and neutrals; aqua for selection and the single primary action; loud colours only for status or a highlight |
| Motion | 150ms state changes only (MO-02) |
| Voice | plain; personality only in empty states |

These Dense sizes are not yet tokens. Until they are added to `tokens/tokens.json`, use them as literal values in Dense mode and note it in `memory/gaps.md`.

**Look to:** GOV.UK for clarity, NYT for data tables and graphics, Apple system apps for restraint.

**Watch for:** tiny grey text (A11Y-01 still applies at 13px), icon-only toolbars without labels or tooltips, cramped click targets.
