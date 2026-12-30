import * as React from "react"
import { toast } from "sonner"
import { ArrowRight, Bell, CalendarDays, Check, Info, MoreHorizontal, Plus, Search, Settings, Trash2, TriangleAlert } from "lucide-react"

import hard from "../brain/rules/hard.json"
import tokens from "../tokens/tokens.json"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { BarChart, barTable, type Bar } from "@/components/ui/bar-chart"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardTitle } from "@/components/ui/card"
import { ChartCard } from "@/components/ui/chart-card"
import { Checkbox } from "@/components/ui/checkbox"
import { Accent } from "@/components/ui/cover"
import { DeleteFooter } from "@/components/ui/delete-footer"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { EmptyState } from "@/components/ui/empty-state"
import { FieldError } from "@/components/ui/field-error"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { LineChart, lineTable, type LineSeries } from "@/components/ui/line-chart"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Segmented } from "@/components/ui/segmented"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Toaster } from "@/components/ui/sonner"
import { Sparkline } from "@/components/ui/sparkline"
import { StatGrid, StatTile } from "@/components/ui/stat-tile"
import { StatusBadge } from "@/components/ui/status-badge"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

const KITS: [string, string[]][] = [
  ["Core", ["Button", "Label", "Input", "Textarea", "Select", "Field error", "Checkbox", "Radio group", "Switch", "Segmented", "Tabs", "Card", "Dialog", "Delete footer", "Dropdown menu", "Tooltip", "Toast", "Badge", "Avatar", "Table", "Alert"]],
  ["Dashboard", ["Dashboard shell", "Page header", "Stat tile", "Sparkline", "Chart card", "Line chart", "Bar chart", "Status badge", "Empty state", "Activity list"]],
  ["Showcase", ["Band", "Cover", "Logo row", "Section header", "Section footer", "Chapter divider", "Big number", "Pull quote", "Phase timeline", "Fact list"]],
]
const COUNT = KITS.reduce((n, [, l]) => n + l.length, 0)

const lum = (hex: string) =>
  [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0)
const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}

const INK = tokens.color.foreground.light
const PAPER = tokens.color.surface.light
const RAMP: [string, string, string][] = [
  ["Ink", tokens.color.foreground.light, "Text and main buttons"],
  ["Soft ink", tokens.color["muted-foreground"].light, "Secondary text"],
  ["Line", tokens.color["border-strong"].light, "Edges of controls"],
  ["Calm grey", tokens.color.brand.light, "Quiet fills, tags, initials"],
  ["Canvas", tokens.color.canvas.light, "The ground cards sit on"],
  ["Paper", tokens.color.surface.light, "Cards and fields"],
]

function Section({ id, title, intro, tone = "page", children }: { id: string; title: string; intro?: string; tone?: "page" | "canvas"; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className={cn("scroll-mt-4 px-5 py-16 sm:px-10 sm:py-24", tone === "canvas" ? "bg-canvas" : "bg-surface")}>
      <div className="mx-auto grid max-w-[1240px] grid-cols-[minmax(0,1fr)] gap-10">
        <div className="grid gap-3">
          <h2 id={`${id}-t`} className="m-0 font-display text-[clamp(2.25rem,5vw,4rem)] font-bold leading-none tracking-[-.03em]">{title}</h2>
          {intro && <p className="m-0 max-w-[56ch] text-body-lg text-muted-foreground">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}

/** A card with a plain name, for the component sheets. */
function Sheet({ name, className, children }: { name: string; className?: string; children: React.ReactNode }) {
  return (
    <Card variant="showcase" className={className}>
      <h3 className="m-0 text-small font-medium tracking-normal font-body text-muted-foreground">{name}</h3>
      {children}
    </Card>
  )
}

function Todo() {
  const [items, setItems] = React.useState([
    { id: "a", label: "Sketch three directions", done: true },
    { id: "b", label: "Write the real copy", done: true },
    { id: "c", label: "Check it by keyboard", done: false },
    { id: "d", label: "Try it at 320px", done: false },
  ])
  const left = items.filter((i) => !i.done).length
  return (
    <Card variant="showcase" className="gap-3">
      <CardTitle as="h2">Before it ships</CardTitle>
      <div className="grid">
        {items.map((i) => (
          <Label key={i.id} htmlFor={`todo-${i.id}`} className="min-h-11 cursor-pointer gap-3 font-medium">
            <Checkbox id={`todo-${i.id}`} checked={i.done} onCheckedChange={(v) => setItems((l) => l.map((x) => (x.id === i.id ? { ...x, done: v === true } : x)))} />
            <span className="strike" data-done={i.done}>{i.label}</span>
          </Label>
        ))}
      </div>
      <p className="m-0 text-small text-muted-foreground" role="status">
        {left === 0 ? "All done. Ship it." : `${left} ${left === 1 ? "check" : "checks"} left`}
      </p>
    </Card>
  )
}

const VIEWS = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
] as const
type View = (typeof VIEWS)[number]["value"]

function Hero() {
  const [view, setView] = React.useState<View>("week")
  return (
    <header className="bg-canvas px-5 pb-16 pt-14 sm:px-10 sm:pb-24 sm:pt-20">
      <div className="mx-auto grid max-w-[1240px] grid-cols-[minmax(0,1fr)] gap-10 sm:gap-14">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <h1 className="m-0 font-display text-[clamp(3.25rem,11vw,9.5rem)] font-extrabold leading-[.88] tracking-[-.05em]">
            My design <Accent className="tracking-[-.02em]">system</Accent>
          </h1>
          <p className="m-0 max-w-[38ch] text-body-lg text-muted-foreground">
            The type, color, components and rules I use for every interface I make. Everything here works, so press things.
          </p>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2 lg:grid-cols-[1fr_1.15fr_1fr]">
          <div className="grid gap-4 [grid-template-rows:1fr_auto]">
            <Todo />
            <Card variant="showcase" className="gap-4">
              <div className="flex items-center gap-3">
                <Avatar><AvatarFallback>NB</AvatarFallback></Avatar>
                <div>
                  <p className="m-0 font-semibold">Nick Beese</p>
                  <p className="m-0 text-small text-muted-foreground">Principal product designer</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge>Design</Badge><Badge>Systems</Badge><Badge>Accessibility</Badge>
              </div>
            </Card>
          </div>

          <div className="grid gap-4 [grid-template-rows:1fr_auto]">
            <div className="flex flex-col justify-between gap-8 rounded-lg bg-stage p-7 text-stage-foreground sm:p-8">
              <p aria-hidden className="m-0 font-display text-[clamp(9rem,20vw,16rem)] font-extrabold leading-[.75] tracking-[-.06em]">
                A<span className="font-serif font-normal italic tracking-normal">a</span>
              </p>
              <p className="m-0 max-w-[30ch] text-body text-stage-muted">Inter Tight does the talking. Instrument Serif gets one word at a time.</p>
            </div>
            <Card variant="showcase" className="gap-5">
              <Segmented legend="Calendar view" options={[...VIEWS]} value={view} onValueChange={(v) => setView(v as View)} />
              <div className="flex flex-wrap items-center gap-3">
                <Button onClick={() => toast("Event added", { description: `Showing it in your ${view} view.` })}><Plus aria-hidden /> Add event</Button>
                <Button variant="outline" size="icon" aria-label="Search"><Search aria-hidden /></Button>
                <Button variant="outline" size="icon" aria-label="Notifications"><Bell aria-hidden /></Button>
              </div>
            </Card>
          </div>

          <div className="grid gap-4 md:col-span-2 md:grid-cols-2 lg:col-span-1 lg:grid-cols-1 lg:[grid-template-rows:1fr_auto]">
            <Card variant="showcase" className="gap-4">
              <div className="grid gap-2">
                <Label htmlFor="hero-title">Title</Label>
                <Input id="hero-title" defaultValue="Design review" />
              </div>
              <div className="grid justify-items-start gap-2">
                <Label htmlFor="hero-when">When</Label>
                <Select defaultValue="thu">
                  <SelectTrigger id="hero-when"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="thu">Thursday, 10am</SelectItem>
                    <SelectItem value="fri">Friday, 2pm</SelectItem>
                    <SelectItem value="mon">Monday, 9am</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Label htmlFor="hero-remind" className="min-h-11 justify-between gap-3 font-medium">
                Remind me <Switch id="hero-remind" defaultChecked />
              </Label>
            </Card>
            <Card variant="showcase" className="gap-3">
              <dl className="m-0 grid grid-cols-2 gap-4">
                {[[COUNT, "Components"], [hard.rules.length, "Rules"]].map(([n, l]) => (
                  <div key={l} className="flex flex-col-reverse justify-end gap-1">
                    <dt className="text-small text-muted-foreground">{l}</dt>
                    <dd className="m-0 font-display text-[4rem] font-extrabold leading-none tracking-[-.04em] tabular-nums">{n}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          </div>
        </div>
      </div>
    </header>
  )
}

function Color() {
  return (
    <Section id="color" title="Black, white and warm grey" intro="Ink does the work, paper gives it room, and the greys stay warm. Size, weight and space set what matters first.">
      <ul className="m-0 grid list-none grid-cols-1 overflow-hidden rounded-xl border border-border p-0 md:grid-cols-6">
        {RAMP.map(([name, hex, use]) => {
          const onInk = contrast(hex, PAPER) > contrast(hex, INK)
          const text = onInk ? PAPER : INK
          return (
            <li key={name} className="flex min-h-28 flex-col justify-between gap-6 p-5 md:min-h-[26rem]" style={{ background: hex, color: text }}>
              <div>
                <p className="m-0 font-display text-h3 font-bold">{name}</p>
                <p className="m-0 text-small">{use}</p>
              </div>
              <p className="m-0 flex justify-between gap-2 text-small tabular-nums md:block">
                <span className="block font-semibold">{hex}</span>
                <span className="block">{contrast(hex, text).toFixed(1)}:1 {onInk ? "with white" : "with ink"}</span>
              </p>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

const FACES = [
  { name: "Inter Tight", use: "Headlines and buttons", cls: "font-display font-extrabold tracking-[-.045em]", sample: "Say it once, big" },
  { name: "Instrument Serif", use: "One or two words inside a headline", cls: "font-serif italic", sample: "a little warmth" },
  { name: "Inter", use: "Everything you read", cls: "font-body font-medium tracking-[-.02em]", sample: "Plain words" },
  { name: "Archivo", use: "Small labels", cls: "font-[family-name:var(--font-label)] font-semibold [font-stretch:125%]", sample: "Wide and sure" },
]
const SCALE = [["Display", "text-display font-display font-extrabold tracking-[-.035em]", tokens.text.display.size], ["Heading 1", "text-h1 font-display font-bold", tokens.text.h1.size], ["Heading 2", "text-h2 font-display font-bold", tokens.text.h2.size], ["Heading 3", "text-h3 font-display font-bold", tokens.text.h3.size], ["Body", "text-body", tokens.text.body.size], ["Small", "text-small", tokens.text.small.size]]

function Type() {
  return (
    <Section id="type" tone="canvas" title="Four typefaces, all free" intro="Each one has a single job.">
      <ul className="m-0 grid list-none gap-0 p-0">
        {FACES.map((f) => (
          <li key={f.name} className="grid items-baseline gap-x-8 gap-y-2 border-t-2 border-foreground py-6 md:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]">
            <p className={cn("m-0 text-[clamp(2.25rem,7.6vw,6.5rem)] leading-none", f.cls)}>{f.sample}</p>
            <p className="m-0"><span className="block font-semibold">{f.name}</span><span className="text-muted-foreground">{f.use}</span></p>
          </li>
        ))}
      </ul>
      <Card variant="showcase" className="gap-6">
        {SCALE.map(([n, cls, size]) => (
          <div key={n} className="flex flex-wrap items-baseline justify-between gap-x-6">
            <span className={cn(cls, n === "Display" && "text-[clamp(2.75rem,8vw,4rem)]")}>{n}</span>
            <span className="text-small tabular-nums text-muted-foreground">{size}</span>
          </div>
        ))}
      </Card>
    </Section>
  )
}

function Shape() {
  return (
    <Section id="shape" title="One height, soft corners" intro="Buttons, drop lists and fields are all 44px tall, so any row lines up. They are only as wide as they need to be.">
      <div className="relative py-10">
        <div aria-hidden className="absolute inset-x-0 top-10 hidden border-t border-dashed border-border-strong lg:block" />
        <div aria-hidden className="absolute inset-x-0 bottom-10 hidden border-t border-dashed border-border-strong lg:block" />
        <div className="flex flex-wrap items-center gap-3">
          <Button>Save changes</Button>
          <Button variant="brand">Duplicate</Button>
          <Button variant="outline">Cancel</Button>
          <Select defaultValue="all">
            <SelectTrigger aria-label="Show"><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="all">Everything</SelectItem><SelectItem value="mine">Just mine</SelectItem></SelectContent>
          </Select>
          <Input aria-label="Find a project" placeholder="Find a project" className="w-52" />
          <Button size="icon" variant="outline" aria-label="Settings"><Settings aria-hidden /></Button>
          <span className="text-small font-semibold tabular-nums">44px</span>
        </div>
      </div>
      <ul className="m-0 grid list-none grid-cols-2 gap-4 p-0 md:grid-cols-4">
        {[["6px", "Tags", "rounded-tl-sm"], ["12px", "Buttons and fields", "rounded-tl-md"], ["16px", "Cards", "rounded-tl-lg"], ["24px", "Panels", "rounded-tl-xl"]].map(([px, use, r]) => (
          <li key={px} className={cn("grid min-h-40 content-end border-l-2 border-t-2 border-foreground p-5", r)}>
            <span className="font-display text-h1 font-extrabold tracking-[-.03em]">{px}</span>
            <span className="text-small text-muted-foreground">{use}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function EditPanel() {
  const [open, setOpen] = React.useState(false)
  const close = (msg: string) => { setOpen(false); toast.success(msg) }
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild><Button variant="outline">Edit event</Button></DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit event</DialogTitle>
          <DialogDescription>Save stays in view while the fields scroll. Delete asks first.</DialogDescription>
        </DialogHeader>
        {[["Title", "Design review"], ["Place", "Studio"], ["Date", "Thursday"], ["Start time", "10am"], ["End time", "11am"]].map(([l, v]) => (
          <div key={l} className="grid gap-2"><Label htmlFor={`e-${l}`}>{l}</Label><Input id={`e-${l}`} defaultValue={v} /></div>
        ))}
        <div className="grid gap-2"><Label htmlFor="e-notes">Notes</Label><Textarea id="e-notes" /></div>
        <DeleteFooter what="event" onDelete={() => close("Event deleted")}><Button onClick={() => close("Event saved")}>Save changes</Button></DeleteFooter>
      </DialogContent>
    </Dialog>
  )
}

function Components() {
  const [show, setShow] = React.useState<"todo" | "done" | "all">("todo")
  return (
    <Section id="components" tone="canvas" title={`${COUNT} components`} intro="Built on Radix, so keyboards and screen readers work from the start. Here are the ones I reach for most.">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Sheet name="Buttons" className="lg:col-span-2">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Start a project <ArrowRight aria-hidden /></Button>
            <Button variant="brand">Preview</Button>
            <Button variant="outline">Share</Button>
            <Button variant="ghost">Skip</Button>
            <Button disabled>Sent</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3"><Button size="lg">See my work</Button></div>
        </Sheet>
        <Sheet name="Statuses">
          <div className="grid gap-3">
            <StatusBadge status="success">Connected</StatusBadge>
            <StatusBadge status="progress">In review</StatusBadge>
            <StatusBadge status="warning">Due Friday</StatusBadge>
            <StatusBadge status="danger">Not syncing</StatusBadge>
            <StatusBadge status="closed">Cancelled</StatusBadge>
          </div>
        </Sheet>
        <Sheet name="Fields">
          <div className="grid gap-2"><Label htmlFor="c-name">Full name</Label><Input id="c-name" autoComplete="off" /></div>
          <div className="grid gap-2">
            <Label htmlFor="c-mail">Email</Label>
            <Input id="c-mail" defaultValue="nick@" aria-invalid="true" aria-describedby="c-mail-e" autoComplete="off" />
            <FieldError id="c-mail-e">Enter a full email address, like name@example.com</FieldError>
          </div>
        </Sheet>
        <Sheet name="Choices">
          <fieldset className="m-0 border-0 p-0">
            <legend className="mb-1 font-semibold">Send updates</legend>
            <RadioGroup defaultValue="weekly">
              {["Daily", "Weekly", "Never"].map((p) => (
                <Label key={p} htmlFor={`r-${p}`} className="min-h-11 gap-3 font-medium"><RadioGroupItem id={`r-${p}`} value={p.toLowerCase()} /> {p}</Label>
              ))}
            </RadioGroup>
          </fieldset>
          <Label htmlFor="c-quiet" className="min-h-11 justify-between gap-3 font-medium">Quiet at night <Switch id="c-quiet" defaultChecked /></Label>
        </Sheet>
        <Sheet name="Tabs and filters">
          <Segmented legend="Show projects" options={[{ value: "todo", label: "To do" }, { value: "done", label: "Done" }, { value: "all", label: "All" }]} value={show} onValueChange={setShow} />
          <Tabs defaultValue="notes">
            <TabsList aria-label="Project"><TabsTrigger value="notes">Notes</TabsTrigger><TabsTrigger value="files">Files</TabsTrigger></TabsList>
            <TabsContent value="notes">Selected is bold with a dark line. Never a filled box that looks like a button.</TabsContent>
            <TabsContent value="files">No files yet.</TabsContent>
          </Tabs>
        </Sheet>
        <Sheet name="Messages" className="lg:col-span-2">
          <Alert role="note"><Info aria-hidden /><AlertTitle>Dark mode follows your device</AlertTitle><AlertDescription>Change it any time in settings.</AlertDescription></Alert>
          <Alert role="note" variant="danger"><TriangleAlert aria-hidden /><AlertTitle>Payment failed</AlertTitle><AlertDescription>Check your card details and try again.</AlertDescription></Alert>
        </Sheet>
        <Sheet name="Panels and menus">
          <div className="flex flex-wrap items-center gap-3">
            <EditPanel />
            <DropdownMenu>
              <DropdownMenuTrigger asChild><Button variant="outline" size="icon" aria-label="More actions"><MoreHorizontal aria-hidden /></Button></DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem>Rename</DropdownMenuItem><DropdownMenuItem>Duplicate</DropdownMenuItem>
                <DropdownMenuSeparator /><DropdownMenuItem variant="danger"><Trash2 aria-hidden /> Delete</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Tooltip>
              <TooltipTrigger asChild><Button variant="ghost" size="icon" aria-label="About panels"><Info aria-hidden /></Button></TooltipTrigger>
              <TooltipContent>Panels sit in the middle with 16px around them.</TooltipContent>
            </Tooltip>
            <Button variant="brand" onClick={() => toast("Saved", { description: "Your changes are live." })}>Show message</Button>
          </div>
          <p className="m-0 text-muted-foreground">Open the panel and try to delete the event. It asks first.</p>
        </Sheet>
        <Sheet name="Nothing here yet" className="md:col-span-2 lg:col-span-3">
          <EmptyState icon={CalendarDays} title="A clear week" description="Enjoy it. New events show up here." action={<Button variant="outline"><Plus aria-hidden /> Add event</Button>} />
        </Sheet>
      </div>
    </Section>
  )
}

/** The same panel, drawn twice: once on paper, once on ink. */
function ThemePanel({ dark }: { dark?: boolean }) {
  const id = dark ? "dk" : "lt"
  return (
    <div className={cn("grid justify-items-center bg-canvas px-5 py-16 text-foreground sm:px-10 sm:py-24", dark && "dark")}>
      <div className="grid w-full max-w-[30rem] gap-8">
        <h3 className="m-0 font-display text-[clamp(3rem,7vw,6rem)] font-extrabold leading-none tracking-[-.045em]">{dark ? "Dark" : "Light"}</h3>
        <Card variant="showcase" className="gap-5">
          <div className="flex items-center gap-3">
            <Avatar><AvatarFallback>SK</AvatarFallback></Avatar>
            <div className="min-w-0"><CardTitle as="h4" className="text-h3">Portfolio review</CardTitle><CardDescription>Thursday, 10am to 11am</CardDescription></div>
          </div>
          <div className="grid gap-2"><Label htmlFor={`${id}-n`}>Bring</Label><Input id={`${id}-n`} defaultValue="Two case studies" /></div>
          <Label htmlFor={`${id}-r`} className="min-h-11 gap-3 font-medium"><Checkbox id={`${id}-r`} defaultChecked /> Remind me the day before</Label>
          <div className="flex flex-wrap items-center gap-3"><Button>Save changes</Button><Button variant="outline">Cancel</Button></div>
          <StatusBadge status="success">Saved a minute ago</StatusBadge>
        </Card>
      </div>
    </div>
  )
}

function Themes() {
  return (
    <section id="themes" aria-labelledby="themes-t">
      <h2 id="themes-t" className="sr-only">Light and dark</h2>
      <div className="grid grid-cols-[minmax(0,1fr)] border-y border-foreground md:grid-cols-2"><ThemePanel /><ThemePanel dark /></div>
    </section>
  )
}

const weeks = ["Oct 26", "Nov 2", "Nov 9", "Nov 16", "Nov 23", "Nov 30", "Dec 7", "Dec 14"]
const visits: LineSeries[] = [
  { id: "case", label: "Case studies", values: [120, 134, 128, 160, 182, 214, 236, 262], highlight: true },
  { id: "about", label: "About", values: [90, 88, 95, 92, 101, 98, 104, 108] },
]
const asks: Bar[] = [
  { label: "Portfolio review", value: 9, highlight: true },
  { label: "Career change", value: 6 },
  { label: "Interview practice", value: 4 },
  { label: "Freelancing", value: 2 },
]

function Data() {
  return (
    <Section id="data" title="Calm when there is a lot to say" intro="Dense mode tightens the type for dashboards and tables, and keeps controls at 44px. The one line that matters is black, the rest step back.">
      <div className="dense grid grid-cols-[minmax(0,1fr)] gap-4 rounded-xl bg-canvas p-4 [--surface:var(--canvas-card)] sm:p-6">
        <StatGrid>
          <StatTile label="Visits this week" value="370" change={{ value: "+30", direction: "up", sentiment: "neutral" }} period="vs last week" trend={<Sparkline values={[210, 222, 223, 252, 283, 312, 340, 370]} />} />
          <StatTile label="Case studies read" value="262" change={{ value: "+26", direction: "up", sentiment: "neutral" }} period="vs last week" />
          <StatTile label="Calls booked" value="4" change={{ value: "Same", direction: "flat" }} period="as last week" />
        </StatGrid>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[3fr_2fr]">
          <ChartCard title="Case study visits have doubled (120 to 262)" description="Visits per week, last 8 weeks" summary="Case study visits rose from 120 to 262 a week. About page visits stayed near 100." legend={[{ label: "Case studies", color: "ink" }, { label: "About", color: "muted" }]} table={lineTable(weeks, visits, String, "Week starting")}>
            <LineChart labels={weeks} series={visits} format={String} />
          </ChartCard>
          <ChartCard title="Portfolio reviews are the top ask (9 of 21)" description="Mentoring requests by topic" summary="Portfolio reviews made up 9 of 21 requests." table={barTable(asks, String, ["Topic", "Requests"])}>
            <BarChart bars={asks} format={String} />
          </ChartCard>
        </div>
        <Card>
          <Table label="Projects" className="[&_th]:normal-case [&_th]:tracking-normal">
            <TableCaption className="sr-only">Projects</TableCaption>
            <TableHeader><TableRow><TableHead>Project</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Due</TableHead></TableRow></TableHeader>
            <TableBody>
              {([["Checkout redesign", "progress", "In review", "Jan 8"], ["Icon set", "success", "Done", "Dec 18"], ["Style audit", "warning", "Due soon", "Jan 2"]] as const).map(([p, s, w, d]) => (
                <TableRow key={p}><TableCell className="font-medium">{p}</TableCell><TableCell><StatusBadge status={s}>{w}</StatusBadge></TableCell><TableCell className="whitespace-nowrap text-right tabular-nums">{d}</TableCell></TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
        <p className="m-0 text-small text-muted-foreground">Sample data.</p>
      </div>
    </Section>
  )
}

function Focus() {
  const ring = "[box-shadow:0_0_0_2px_var(--focus-inner),0_0_0_4px_var(--focus-outer)]"
  return (
    <Section id="access" tone="canvas" title="You always know where you are" intro="Accessibility comes first and never loses a trade-off. Focus is thin, high contrast and never removed. Press Tab anywhere on this page to see it.">
      <Card variant="showcase" className="gap-8 sm:p-12">
        <div aria-hidden className="flex flex-wrap items-center gap-x-10 gap-y-8">
          <span className={cn("inline-flex min-h-control items-center rounded-md bg-primary px-5 font-display font-medium text-primary-foreground", ring)}>Save changes</span>
          <span className="inline-flex min-h-control w-52 items-center rounded-md border border-foreground bg-surface px-3.5 [box-shadow:0_0_0_2px_var(--focus-outer)]">Design review</span>
          <span className={cn("grid size-6 place-items-center rounded-sm bg-foreground text-background", ring)}><Check className="size-4" strokeWidth={3} /></span>
          <span className={cn("rounded-[4px] font-semibold underline decoration-2 underline-offset-[3px]", ring)}>Read the case study</span>
        </div>
        <dl className="m-0 grid gap-6 border-t border-border pt-8 sm:grid-cols-3">
          {[["44px", "Height of every button, drop list and field"], ["4.5:1", "Lowest contrast allowed for body text, in light and dark"], ["320px", "Narrowest screen every page has to fit"]].map(([n, t]) => (
            <div key={n} className="flex flex-col-reverse justify-end gap-1"><dt className="max-w-[30ch] text-muted-foreground">{t}</dt><dd className="m-0 font-display text-[3.5rem] font-extrabold leading-none tracking-[-.04em]">{n}</dd></div>
          ))}
        </dl>
        <p className="m-0 max-w-[62ch] text-muted-foreground">This page is only black and white, and every status and error still makes sense. That is on purpose: color is never the only signal, so each one has an icon and a word.</p>
      </Card>
    </Section>
  )
}

const RULES = [
  ["Only controls look like controls", "A status is an icon and a word. It never gets a box, so nobody tries to press it."],
  ["Save is always in view", "The fields scroll. The button stays put."],
  ["Delete goes last and asks first", "Right at the bottom, away from Save."],
  ["Nothing stretches full width", "Buttons fit their words. Fields stop at a comfortable width."],
  ["Selected is bold with a line", "Solid black is saved for buttons."],
  ["Errors get a warning triangle", "Never a circled X. That looks like close."],
]

function Rules() {
  return (
    <Section id="rules" title={`${hard.rules.length} rules it has to pass`} intro="Each rule has a reason and a source. Scripts check as many as they can, and a review covers the rest.">
      <ul className="m-0 grid list-none gap-x-10 p-0 md:grid-cols-2 lg:grid-cols-3">
        {RULES.map(([t, d]) => (
          <li key={t} className="grid content-start gap-2 border-t-2 border-foreground pb-10 pt-5">
            <h3 className="m-0 font-display text-h2 font-bold leading-[1.1]">{t}</h3>
            <p className="m-0 max-w-[38ch] text-muted-foreground">{d}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function Index() {
  return (
    <footer className="bg-stage px-5 py-16 text-stage-foreground [--focus-inner:var(--stage)] [--focus-outer:var(--stage-foreground)] [--brand-text:var(--stage-foreground)] sm:px-10 sm:py-24">
      <div className="mx-auto grid max-w-[1240px] grid-cols-[minmax(0,1fr)] gap-12">
        <h2 className="m-0 font-display text-[clamp(2.25rem,5vw,4rem)] font-bold leading-none tracking-[-.035em]">The whole set</h2>
        {KITS.map(([kit, list]) => (
          <div key={kit} className="grid gap-x-10 gap-y-3 border-t border-stage-muted pt-5 md:grid-cols-[10rem_minmax(0,1fr)]">
            <h3 className="m-0 font-body text-body font-medium tracking-normal text-stage-muted">{list.length} {kit.toLowerCase()}</h3>
            <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-1 p-0 font-display text-[clamp(1.25rem,2.4vw,1.875rem)] font-bold leading-tight tracking-[-.02em]">
              {list.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
        ))}
        <p className="m-0"><a className="inline-flex min-h-11 items-center font-semibold" href="https://github.com/nickbeese/nickbeese-ui">See the code on GitHub</a></p>
      </div>
    </footer>
  )
}

export function System() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:p-3">Skip to main content</a>
      <Hero />
      <main id="main">
        <Color />
        <Type />
        <Shape />
        <Components />
        <Themes />
        <Data />
        <Focus />
        <Rules />
      </main>
      <Index />
      <Toaster theme="light" />
    </>
  )
}
