import * as React from "react"
import {
  BookOpen,
  Briefcase,
  CalendarDays,
  HeartPulse,
  House,
  LayoutDashboard,
  Moon,
  NotebookPen,
  Plus,
  RefreshCw,
  Sun,
  TriangleAlert,
  Users,
  Waves,
} from "lucide-react"

import { ActivityList, type Activity } from "@/components/ui/activity-list"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { BarChart, barTable, type Bar } from "@/components/ui/bar-chart"
import { Button } from "@/components/ui/button"
import { ChartCard } from "@/components/ui/chart-card"
import { DashboardShell, type NavItem } from "@/components/ui/dashboard-shell"
import { EmptyState } from "@/components/ui/empty-state"
import { LineChart, lineTable, type LineSeries } from "@/components/ui/line-chart"
import { DashboardSection, PageHeader } from "@/components/ui/page-header"
import { Sparkline } from "@/components/ui/sparkline"
import { StatGrid, StatTile } from "@/components/ui/stat-tile"
import { StatusBadge } from "@/components/ui/status-badge"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { formatMinutes } from "@/lib/format"

// Sample data only. The real modules get designed with their data in Phase 2.
const weeks = ["13 Oct", "20 Oct", "27 Oct", "3 Nov", "10 Nov", "17 Nov", "24 Nov", "1 Dec", "8 Dec", "15 Dec"]
const sleep: LineSeries[] = [{ id: "sleep", label: "Sleep", values: [404, 398, 410, 401, 395, 400, 412, 421, 428, 432] }]
const activity: LineSeries[] = [
  { id: "run", label: "Running", values: [20, 25, 18, 30, 28, 22, 35, 31, 38, 42], highlight: true },
  { id: "steps", label: "Walking", values: [52, 48, 55, 61, 58, 63, 60, 66, 71, 74] },
  { id: "gym", label: "Strength", values: [30, 30, 45, 30, 45, 45, 30, 45, 45, 60] },
]
const requests: Bar[] = [
  { label: "Portfolio review", value: 9, highlight: true },
  { label: "Career change into design", value: 6 },
  { label: "Interview practice", value: 4 },
  { label: "Design leadership", value: 3 },
  { label: "Freelancing", value: 2 },
]
const feed: Activity[] = [
  { id: "1", title: "Applied to Senior Product Designer at Wise", time: { iso: "2026-12-18T08:12", label: "08:12" }, source: "Jobs", icon: Briefcase },
  { id: "2", title: "Journal entry: “A slow start, a good finish”", time: { iso: "2026-12-18T07:40", label: "07:40" }, source: "Journal", icon: NotebookPen },
  { id: "3", title: "Mentoring call booked with Priya for Monday", time: { iso: "2026-12-17T18:05", label: "Yesterday" }, source: "Mentoring", icon: Users },
  { id: "4", title: "Loss adjuster visit moved to 6 January", time: { iso: "2026-12-17T11:20", label: "Yesterday" }, source: "Flood recovery", icon: Waves, status: <StatusBadge status="warning">Rescheduled</StatusBadge> },
]

export function Dashboard() {
  const [dark, setDark] = React.useState(() => document.documentElement.classList.contains("dark") || window.matchMedia("(prefers-color-scheme: dark)").matches)
  const [dense, setDense] = React.useState(true)
  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
    document.documentElement.classList.toggle("light", !dark)
  }, [dark])

  const nav: NavItem[] = [
    { label: "Today", href: "#/dashboard", icon: LayoutDashboard, current: true },
    { label: "Journal", href: "#/dashboard/journal", icon: BookOpen },
    { label: "Health", href: "#/dashboard/health", icon: HeartPulse },
    { label: "Jobs", href: "#/dashboard/jobs", icon: Briefcase, badge: 3, badgeLabel: "need a reply" },
    { label: "Mentoring", href: "#/dashboard/mentoring", icon: Users },
    { label: "Flood recovery", href: "#/dashboard/flood", icon: House },
    { label: "Components", href: "#/", icon: CalendarDays },
  ]

  return (
    <DashboardShell
      dense={dense}
      brand={<a href="#/dashboard" className="inline-flex min-h-control-sm min-w-control-sm items-center text-foreground no-underline">HQ</a>}
      nav={nav}
      actions={
        <>
          <Button size="sm" variant="outline" onClick={() => setDense((d) => !d)} aria-pressed={dense}>
            Dense mode
          </Button>
          <Button size="icon-sm" variant="ghost" onClick={() => setDark((d) => !d)} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}>
            {dark ? <Sun aria-hidden /> : <Moon aria-hidden />}
          </Button>
        </>
      }
    >
      <PageHeader
        title={<>Good <i className="font-serif font-normal tracking-normal">morning</i>, Nick</>}
        description="Thursday 18 December. Sample data: this page shows the dashboard kit, not your real numbers."
        meta="Updated 08:15"
        actions={
          <>
            <Button size="sm" variant="outline">
              <RefreshCw aria-hidden /> Refresh
            </Button>
            <Button size="sm">
              <Plus aria-hidden /> Add journal entry
            </Button>
          </>
        }
      />

      <DashboardSection title="This week">
        <StatGrid>
          <StatTile
            label="Sleep, nightly average"
            value={formatMinutes(432)}
            change={{ value: "+18m", direction: "up", sentiment: "good" }}
            period="vs last week"
            trend={<Sparkline values={sleep[0].values as number[]} />}
          />
          <StatTile label="Job applications" value="6" change={{ value: "+2", direction: "up", sentiment: "neutral" }} period="this month" href="#/dashboard/jobs" />
          <StatTile label="Journal streak" value="12 days" change={{ value: "Best yet", direction: "flat" }} />
          <StatTile label="Flood tasks overdue" value="2" change={{ value: "+1", direction: "up", sentiment: "bad" }} period="since Monday" />
        </StatGrid>
        <Alert variant="warning">
          <TriangleAlert aria-hidden />
          <AlertTitle>Insurance form due Friday</AlertTitle>
          <AlertDescription>The contents claim needs receipts for anything over £500.</AlertDescription>
        </Alert>
      </DashboardSection>

      <DashboardSection title="Trends">
        <div className="grid gap-4 xl:grid-cols-2">
          <ChartCard
            title="Sleep is up 28 minutes in 4 weeks (6h 44m to 7h 12m)"
            description="Average per night, by week, last 10 weeks"
            summary="Sleep dipped through October and early November, then rose four weeks in a row to its highest point, 7 hours 12 minutes."
            table={lineTable(weeks, sleep, formatMinutes, "Week starting")}
          >
            <LineChart labels={weeks} series={sleep} format={formatMinutes} area zero={false} reference={{ value: 420, label: "Goal" }} />
          </ChartCard>
          <ChartCard
            title="Running time has doubled since October (20 to 42 minutes)"
            description="Minutes per week, by activity"
            legend={[{ label: "Running", color: "ink" }, { label: "Walking and strength", color: "muted" }]}
            summary="Running grew most, from 20 to 42 minutes a week. Walking (52 to 74) and strength (30 to 60) grew too, shown in grey for context."
            table={lineTable(weeks, activity, (n) => `${n} min`, "Week starting")}
          >
            <LineChart labels={weeks} series={activity} format={(n) => `${n}`} />
          </ChartCard>
          <ChartCard
            title="Portfolio reviews are the top mentoring ask (9 of 24)"
            description="Mentoring requests by topic, last 90 days"
            summary="Portfolio reviews made up 9 of 24 requests, more than any other topic."
            table={barTable(requests, String, ["Topic", "Requests"])}
          >
            <BarChart bars={requests} format={String} />
          </ChartCard>
          <section aria-labelledby="empty-demo" className="grid content-start gap-3">
            <h3 id="empty-demo" className="sr-only">Mentoring calls</h3>
            <EmptyState
              icon={Users}
              title="No mentoring calls this week"
              description="A quiet week. When someone books a slot, the call shows up here with their questions."
              action={<Button size="sm" variant="outline"><Plus aria-hidden /> Offer new slots</Button>}
            />
          </section>
        </div>
      </DashboardSection>

      <div className="grid gap-x-8 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <DashboardSection title="Job applications" action={<a href="#/dashboard/jobs" className="inline-flex min-h-control-sm items-center text-small font-semibold">See all jobs</a>}>
          <Table label="Job applications">
            <TableCaption className="sr-only">Job applications, newest first</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Role</TableHead>
                <TableHead className="hidden sm:table-cell">Company</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Applied</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                ["Senior Product Designer", "Wise", <StatusBadge status="progress">Applied</StatusBadge>, "18 Dec"],
                ["Design Lead", "Monzo", <StatusBadge status="success">Interview</StatusBadge>, "11 Dec"],
                ["Principal Designer", "GOV.UK", <StatusBadge status="warning">Reply needed</StatusBadge>, "4 Dec"],
                ["Product Designer", "Octopus", <StatusBadge status="closed">Not progressed</StatusBadge>, "27 Nov"],
              ].map(([role, co, status, date]) => (
                <TableRow key={String(role) + String(co)}>
                  <TableCell className="font-medium">
                    {role}
                    <span className="block font-normal text-muted-foreground sm:hidden">{co}</span>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">{co}</TableCell>
                  <TableCell>{status}</TableCell>
                  <TableCell className="text-right tabular-nums">{date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </DashboardSection>
        <DashboardSection title="Recent activity">
          <ActivityList items={feed} />
        </DashboardSection>
      </div>
    </DashboardShell>
  )
}
