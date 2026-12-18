import * as React from "react"
import { Moon, Sun } from "lucide-react"

import { Band } from "@/components/ui/band"
import { BigNumber } from "@/components/ui/big-number"
import { Button } from "@/components/ui/button"
import { Card, CardEyebrow } from "@/components/ui/card"
import { ChapterDivider } from "@/components/ui/chapter-divider"
import { Accent, Cover } from "@/components/ui/cover"
import { LogoRow } from "@/components/ui/logo-row"
import { PhaseTimeline } from "@/components/ui/phase-timeline"
import { PullQuote } from "@/components/ui/pull-quote"
import { SectionFooter } from "@/components/ui/section-footer"
import { SectionHeader } from "@/components/ui/section-header"

// The showcase kit, laid out like Nick's portfolio deck. Company logos are left out on
// purpose (they're other companies' marks): components fall back to the name as a wordmark.
// This repo is public, so colleague names and business figures from the deck are left out too.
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

      <Cover title={<>Nick<br />Beese</>} lead={<>Principal Product Designer and <Accent>Accessibility leader</Accent></>}>
        <LogoRow items={career} />
      </Cover>

      <main id="main">
        <Band tone="canvas" aria-labelledby="why">
          <SectionHeader id="why" title="Why I joined ID.me" />
          <ol className="m-0 grid list-none gap-5 p-0 md:grid-cols-3">
            {["Modernize", "Fix + lead accessibility", "Mentor and grow the team"].map((t, i) => (
              <li key={t}>
                <Card variant="showcase" className="h-full min-h-56 content-between">
                  <CardEyebrow>{String(i + 1).padStart(2, "0")}</CardEyebrow>
                  <p className="m-0 font-display text-h1 font-bold leading-[1.05] tracking-[-.02em]">{t}</p>
                </Card>
              </li>
            ))}
          </ol>
          <SectionFooter name="ID.me" />
        </Band>

        <ChapterDivider
          title={<>Case study<br />01</>}
          facts={[
            { label: "My role", value: "Design lead, with a PM, 3 engineers, 1 QE and security" },
            { label: "Problem", value: "Video selfie had costly drop-offs" },
            { label: "What I did", value: "Cut 14 screens to 6, simplified the UX, and fixed devices and camera permissions" },
            { label: "Result", value: "Improved pass rates" },
          ]}
          name="ID.me"
          label="Video selfie module"
        />

        <Band tone="canvas" aria-labelledby="impact">
          <SectionHeader id="impact" kicker="Case study 01: Video selfie module" title="Delete + combine" />
          <div className="grid gap-5 md:grid-cols-2">
            <Card variant="showcase">
              <BigNumber label="Screens, desktop to smartphone" value="14 → 6" unit="screens" />
            </Card>
            <Card variant="showcase">
              <BigNumber label="Accessibility training" value="823" unit="people trained" />
            </Card>
          </div>
          <SectionFooter name="ID.me" label="Video selfie module" />
        </Band>

        <Band tone="stage" aria-labelledby="atv">
          <SectionHeader id="atv" kicker="Case study 02: tvOS app" title="Prime Video on Apple TV" />
          <div className="grid gap-4 md:grid-cols-3">
            <PullQuote source="MacRumors">Clunky navigation and horrible playback controls</PullQuote>
            <PullQuote source="MacRumors">The fast forward / back feature is so cumbersome it is basically useless.</PullQuote>
            <PullQuote source="MacRumors">You literally can’t even scrub through the video.</PullQuote>
          </div>
          <SectionFooter name="Prime Video" label="tvOS app" />
        </Band>

        <Band tone="canvas" aria-labelledby="phases">
          <SectionHeader id="phases" kicker="Case study 02: tvOS app" title="Phasing plan" />
          <PhaseTimeline
            label="Phasing plan"
            phases={[
              { title: "Phase 1 · Beta", status: "current", items: ["Sign-in and profiles", "Browse", "Detail page", "Playback navigation", "Search"] },
              { title: "Phase 2 · Launch", items: ["In-app purchases", "Accessibility and settings", "Live", "My Stuff", "Metadata", "SharePlay and picture in picture"] },
              { title: "Phase 3 · After launch", items: ["X-Ray", "In-app survey", "Out-of-app voice search", "Onboarding", "Feature parity in search"] },
            ]}
          />
          <SectionFooter name="Prime Video" label="tvOS app" />
        </Band>

        <Band as="footer" tone="stage" aria-labelledby="thanks" fill>
          <h2 id="thanks" className="m-0 mb-16 font-display text-[clamp(3rem,10vw,8.5rem)] font-extrabold uppercase leading-[.9] tracking-[-.035em]">
            Thank you.
          </h2>
          <LogoRow items={career} />
        </Band>
      </main>
    </>
  )
}
