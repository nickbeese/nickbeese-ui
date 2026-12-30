import * as React from "react"
import { toast } from "sonner"
import { ArrowRight, Bell, CircleCheck, Heart, Info, Moon, MoreHorizontal, Plus, Search, Sun, Trash2, TriangleAlert } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { DeleteFooter } from "@/components/ui/delete-footer"
import { FieldError } from "@/components/ui/field-error"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Segmented } from "@/components/ui/segmented"
import { Toaster } from "@/components/ui/sonner"
import { StatusBadge } from "@/components/ui/status-badge"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid grid-cols-[minmax(0,1fr)] gap-5 border-t-2 border-foreground py-10">
      <h2 className="font-label-caps text-xs text-muted-foreground">{title}</h2>
      {children}
    </section>
  )
}

export function App() {
  const [dark, setDark] = React.useState(() => window.matchMedia("(prefers-color-scheme: dark)").matches)
  const [show, setShow] = React.useState<"open" | "done" | "all">("open")
  const [editing, setEditing] = React.useState(false)
  const [pinned, setPinned] = React.useState(true)
  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
    document.documentElement.classList.toggle("light", !dark)
  }, [dark])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:p-3">
        Skip to content
      </a>
      <header className="bg-brand text-brand-foreground">
        <div className="mx-auto flex max-w-5xl flex-wrap items-end justify-between gap-6 px-6 py-12">
          <h1 className="font-display text-[clamp(1.75rem,9vw,4rem)] font-extrabold uppercase leading-[.92] tracking-[-.035em]">
            nickbeese<span className="font-normal">-ui</span>{" "}
            <i className="font-serif font-normal normal-case tracking-normal">components</i>
          </h1>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="outline">
              <a href="#/dashboard">See the dashboard kit</a>
            </Button>
            <Button asChild variant="outline">
              <a href="./system.html">See the showcase</a>
            </Button>
            <Button variant="default" onClick={() => setDark((d) => !d)} aria-pressed={dark}>
              {dark ? <Sun aria-hidden /> : <Moon aria-hidden />}
              {dark ? "Light mode" : "Dark mode"}
            </Button>
          </div>
        </div>
      </header>

      <main id="main" className="mx-auto max-w-5xl px-6 pb-24">
        <Section title="Buttons">
          <div className="flex flex-wrap items-center gap-4">
            <Button>
              <Plus aria-hidden /> New project
            </Button>
            <Button variant="brand">
              Start <ArrowRight aria-hidden />
            </Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">
              <Trash2 aria-hidden /> Delete
            </Button>
            <Button disabled>Disabled</Button>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="yellow">Neon</Button>
            <Button variant="lime">Lime</Button>
            <Button variant="orange">Tangerine</Button>
            <Button variant="blue">Electric</Button>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button size="sm">Small</Button>
            <Button>Default</Button>
            <Button size="lg">Hero 68</Button>
            <Button size="icon" aria-label="Notifications">
              <Bell aria-hidden />
            </Button>
            <Button size="icon" variant="outline" aria-label="Search">
              <Search aria-hidden />
            </Button>
            <Button size="icon-sm" variant="ghost" aria-label="Favourite">
              <Heart aria-hidden />
            </Button>
          </div>
        </Section>

        <Section title="Form fields">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="grid content-start gap-2">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" placeholder="Nick Beese" autoComplete="name" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" aria-invalid="true" aria-describedby="email-error" defaultValue="nick@" />
              <FieldError id="email-error">Enter a full email address, like name@example.com</FieldError>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="role">Role</Label>
              <Select>
                <SelectTrigger id="role">
                  <SelectValue placeholder="Choose a role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="design">Designer</SelectItem>
                  <SelectItem value="eng">Engineer</SelectItem>
                  <SelectItem value="pm">Product manager</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="disabled">Disabled</Label>
              <Input id="disabled" disabled defaultValue="Can't edit" />
            </div>
            <div className="grid gap-2 md:col-span-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea id="bio" aria-describedby="bio-help" placeholder="A few words about you" />
              <p id="bio-help" className="m-0 text-sm text-muted-foreground">
                Shown on your profile.
              </p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="grid content-start gap-3">
              <Label htmlFor="terms" className="min-h-11 gap-3 font-medium">
                <Checkbox id="terms" defaultChecked /> Email me updates
              </Label>
              <Label htmlFor="terms2" className="min-h-11 gap-3 font-medium">
                <Checkbox id="terms2" /> Weekly digest
              </Label>
            </div>
            <fieldset className="grid gap-3">
              <legend className="mb-2 font-semibold">Plan</legend>
              <RadioGroup defaultValue="free">
                {["free", "pro", "team"].map((p) => (
                  <Label key={p} htmlFor={`plan-${p}`} className="min-h-11 gap-3 font-medium capitalize">
                    <RadioGroupItem id={`plan-${p}`} value={p} /> {p}
                  </Label>
                ))}
              </RadioGroup>
            </fieldset>
            <div className="grid content-start gap-3">
              <Label htmlFor="notify" className="min-h-11 justify-between gap-3 font-medium">
                Notifications <Switch id="notify" defaultChecked />
              </Label>
              <Label htmlFor="beta" className="min-h-11 justify-between gap-3 font-medium">
                Beta features <Switch id="beta" />
              </Label>
            </div>
          </div>
        </Section>

        <Section title="Tabs and filters">
          <Segmented
            legend="Show projects"
            options={[
              { value: "open", label: "To do" },
              { value: "done", label: "Done" },
              { value: "all", label: "Everything" },
            ]}
            value={show}
            onValueChange={setShow}
          />
          <Tabs defaultValue="overview">
            <TabsList aria-label="Project sections">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">Arrow keys move between tabs. The panel is focusable after them.</TabsContent>
            <TabsContent value="activity">Nothing new this week.</TabsContent>
            <TabsContent value="settings">Settings live here.</TabsContent>
          </Tabs>
        </Section>

        <Section title="Cards, badges, avatars">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { t: "Brand refresh", b: <Badge variant="brand">Live</Badge>, i: "NB" },
              { t: "Mobile app", b: <Badge variant="yellow">Draft</Badge>, i: "MA" },
              { t: "Old site", b: <StatusBadge status="danger">Blocked</StatusBadge>, i: "OS" },
            ].map((c) => (
              <Card key={c.t}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback>{c.i}</AvatarFallback>
                    </Avatar>
                    {c.b}
                  </div>
                  <CardTitle>{c.t}</CardTitle>
                  <CardDescription>Updated 2 days ago by the design team.</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button size="sm" variant="outline">
                    Open
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="solid">Solid</Badge>
            <Badge variant="brand">Brand</Badge>
            <Badge variant="lime">Lime</Badge>
            <Badge variant="yellow">Neon</Badge>
            <Badge variant="orange">Tangerine</Badge>
            <Badge variant="blue">Electric</Badge>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <StatusBadge status="success">Connected</StatusBadge>
            <StatusBadge status="warning">Due Friday</StatusBadge>
            <StatusBadge status="danger">Not syncing</StatusBadge>
            <StatusBadge status="progress">In review</StatusBadge>
            <StatusBadge status="closed">Cancelled</StatusBadge>
          </div>
        </Section>

        <Section title="Overlays">
          <div className="flex flex-wrap gap-4">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">Open dialog</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Delete project?</DialogTitle>
                  <DialogDescription>This removes the project and its files for everyone. You can't undo it.</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                  </DialogClose>
                  <DialogClose asChild>
                    <Button variant="danger" onClick={() => toast.success("Project deleted")}>
                      Delete
                    </Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Dialog open={editing} onOpenChange={setEditing}>
              <DialogTrigger asChild>
                <Button variant="outline">Edit event</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Edit event</DialogTitle>
                  <DialogDescription>Save stays in view while the fields scroll.</DialogDescription>
                </DialogHeader>
                {["Title", "Place", "Date", "Start time", "End time", "Bring"].map((l) => (
                  <div key={l} className="grid gap-2">
                    <Label htmlFor={`edit-${l}`}>{l}</Label>
                    <Input id={`edit-${l}`} />
                  </div>
                ))}
                <div className="grid gap-2">
                  <Label htmlFor="edit-notes">Notes</Label>
                  <Textarea id="edit-notes" />
                </div>
                <DeleteFooter
                  what="event"
                  onDelete={() => {
                    setEditing(false)
                    toast.success("Event deleted")
                  }}
                >
                  <Button
                    onClick={() => {
                      setEditing(false)
                      toast.success("Event saved")
                    }}
                  >
                    Save changes
                  </Button>
                </DeleteFooter>
              </DialogContent>
            </Dialog>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" aria-label="More actions">
                  <MoreHorizontal aria-hidden />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuLabel>Project</DropdownMenuLabel>
                <DropdownMenuItem>Rename</DropdownMenuItem>
                <DropdownMenuItem>Duplicate</DropdownMenuItem>
                <DropdownMenuCheckboxItem checked={pinned} onCheckedChange={(v) => setPinned(v === true)}>
                  Pinned
                </DropdownMenuCheckboxItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="danger">
                  <Trash2 aria-hidden /> Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="About these components">
                  <Info aria-hidden />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Built on Radix, so keyboard and screen readers work.</TooltipContent>
            </Tooltip>

            <Button onClick={() => toast("Saved", { description: "Your changes are live." })}>Show toast</Button>
          </div>
        </Section>

        <Section title="Alerts">
          <Alert>
            <Info aria-hidden />
            <AlertTitle>Heads up</AlertTitle>
            <AlertDescription>Default alert for neutral information.</AlertDescription>
          </Alert>
          <Alert variant="brand">
            <ArrowRight aria-hidden />
            <AlertTitle>New: dark mode</AlertTitle>
            <AlertDescription>Every component switches automatically.</AlertDescription>
          </Alert>
          <Alert variant="success">
            <CircleCheck aria-hidden />
            <AlertTitle>Changes saved</AlertTitle>
            <AlertDescription>Your settings apply from now on.</AlertDescription>
          </Alert>
          <Alert variant="warning">
            <TriangleAlert aria-hidden />
            <AlertTitle>Your session ends in 5 minutes</AlertTitle>
            <AlertDescription>Save your work to keep it.</AlertDescription>
          </Alert>
          <Alert variant="danger">
            <TriangleAlert aria-hidden />
            <AlertTitle>Payment failed</AlertTitle>
            <AlertDescription>Check your card details and try again.</AlertDescription>
          </Alert>
        </Section>

        <Section title="Table">
          <Table>
            <TableCaption>Recent invoices</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                ["INV-001", "Paid", "$250.00"],
                ["INV-002", "Pending", "$150.00"],
                ["INV-003", "Overdue", "$350.00"],
              ].map(([id, s, a]) => (
                <TableRow key={id}>
                  <TableCell className="font-medium">{id}</TableCell>
                  <TableCell>
                    {s === "Overdue" ? <StatusBadge status="warning">{s}</StatusBadge> : <Badge>{s}</Badge>}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{a}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Section>
      </main>
      <Toaster theme={dark ? "dark" : "light"} />
    </>
  )
}
