import * as React from "react"
import { ArrowRight, Moon, Sun, Tv } from "lucide-react"

import { Band } from "@/components/ui/band"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardEyebrow, CardTitle } from "@/components/ui/card"
import { ChapterDivider } from "@/components/ui/chapter-divider"
import { Accent, Cover } from "@/components/ui/cover"
import { FactList } from "@/components/ui/fact-list"
import { LogoRow } from "@/components/ui/logo-row"

// The showcase kit, laid out like a portfolio deck. Logos are left out on purpose
// (they're other companies' marks): LogoRow falls back to the name as a wordmark.
const career = [
  { name: "Hallmark", from: "2001", to: "2004" },
  { name: "BBC", from: "2004", to: "2014" },
  { name: "Prime Video", from: "2014", to: "2023" },
  { name: "ID.me", from: "2023", to: "2026" },
]

export function Showcase() {
  const [dark, setDark] = React.useState(() => window.matchMedia("(prefers-color-scheme: dark)").matches)
  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
    document.documentElement.classList.toggle("light", !dark)
  }, [dark])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:p-3">
        Skip to content
      </a>
      <div className="fixed right-4 top-4 z-40">
        <Button variant="outline" size="icon-sm" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} onClick={() => setDark(!dark)} className="bg-surface">
          {dark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
        </Button>
      </div>

      <Cover
        title={<>Nick<br />Beese</>}
        lead={<>Principal Product Designer and <Accent>Accessibility leader</Accent></>}
      >
        <LogoRow items={career} />
      </Cover>

      <main id="main">
        <Band tone="canvas" aria-labelledby="kit">
          <div className="mb-10 grid gap-3">
            <p className="font-label-caps m-0 text-xs text-muted-foreground">Showcase kit</p>
            <h2 id="kit" className="m-0 font-display text-h1 font-bold">Grey canvas, white cards, <Accent>dark</Accent> chapters</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            <Card variant="showcase">
              <CardEyebrow>Band · canvas</CardEyebrow>
              <CardTitle>The grey canvas</CardTitle>
              <CardDescription>Most of a story sits on the canvas, so white cards read as objects you can pick up. In dark mode the canvas sits a step lighter than the stage, so chapters still separate.</CardDescription>
            </Card>
            <Card variant="showcase">
              <CardEyebrow>Card · showcase</CardEyebrow>
              <CardTitle>White cards</CardTitle>
              <CardDescription>No border, 24px corners, generous padding. Lead with a caps eyebrow, then one idea per card.</CardDescription>
            </Card>
            <Card variant="showcase">
              <CardEyebrow>Band · stage</CardEyebrow>
              <CardTitle>Dark chapters</CardTitle>
              <CardDescription>The cover and chapter dividers stay dark in both themes. Text, links and focus rings switch automatically inside.</CardDescription>
            </Card>
          </div>
        </Band>

        <ChapterDivider
          number="03"
          logo={<Tv size={48} strokeWidth={2} />}
          title="Prime Video"
          summary="A chapter divider: number, logo (any SVG in currentColor; this one is a stand-in), the chapter's name, one line of summary and a few facts."
          facts={[
            { label: "Years", value: "2014 → 2023" },
            { label: "Chapter", value: "3 of 4" },
          ]}
        />

        <Band tone="canvas" aria-labelledby="layout">
          <div className="grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <Card variant="showcase" className="lg:row-span-2">
              <CardEyebrow>Layout</CardEyebrow>
              <h2 id="layout" className="m-0 font-display text-h1 font-bold">Mix card sizes for rhythm</h2>
              <p className="m-0 text-body-lg text-muted-foreground">
                A tall card carries the argument; the smaller cards hold facts and proof. Keep gaps at 20px so the canvas shows as clean gutters.
              </p>
            </Card>
            <Card variant="showcase">
              <CardEyebrow>Facts inside a card</CardEyebrow>
              <FactList
                facts={[
                  { label: "Corners", value: "24px" },
                  { label: "Padding", value: "40px (28 on phones)" },
                  { label: "Gap", value: "20px" },
                ]}
              />
            </Card>
            <Card variant="showcase">
              <CardEyebrow>Big number</CardEyebrow>
              <p className="m-0 font-display text-[clamp(2.5rem,6vw,4rem)] font-extrabold leading-none tracking-[-.03em] tabular-nums">16.9:1</p>
              <p className="m-0 text-muted-foreground">Contrast of text on the stage band. Muted text there is 8.6:1.</p>
            </Card>
          </div>
        </Band>

        <Band tone="stage" aria-labelledby="next">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="next" className="m-0 font-display text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-none tracking-[-.03em]">
              Thanks for <Accent>watching</Accent>
            </h2>
            <Button asChild>
              <a href="#/">See the components <ArrowRight aria-hidden="true" /></a>
            </Button>
          </div>
        </Band>
      </main>
    </>
  )
}
