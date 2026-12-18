# Playbook: data visualisation

NYT is the reference: the chart states its finding in the title.

1. **Title = the finding,** with its number: "Overdue invoices doubled in March (12 to 24)".
2. **Pick the chart for the question:** change over time = line; comparison = bars (sorted); part of a whole = stacked bar (avoid pies beyond 3 parts); distribution = histogram or dots.
3. **Colours:** see COL-06. Series use `chart-series-1..4` in order. To tell one story, give that series `highlight` (ink) and the rest go `chart-muted`.
4. **Label directly** on the lines or bars instead of a legend where possible.
5. **Tabular figures,** units in the axis title, start bar axes at zero.
6. **Accessibility:** a text summary under the chart, a data table available, never colour alone (use direct labels or patterns), 3:1 for lines against the background.
7. **Dense dashboards:** stat tiles show the number, the change and the period in that order.
8. **Interaction:** line charts get a crosshair tooltip on hover and the same by keyboard (focus the chart, arrow keys read each point aloud). Bar charts print every value, so they need no tooltip.
9. **One axis.** Never two y-scales on one chart. Two measures of different size: two charts.

## Components

`ChartCard` is the frame: `title` (the finding), `description` (measure, unit, period), `legend` (2+ series), `summary` (the text alternative, linked to the chart) and `table` (a "Show the data" disclosure). Inside it: `LineChart` (change over time, `area` for one series, `reference` for a goal) or `BarChart` (sorted horizontal bars from zero). `lineTable()` and `barTable()` turn chart data into the table. `StatTile` + `Sparkline` for headline numbers. Number formats come from `lib/format.ts` so tiles, axes and tables agree.
