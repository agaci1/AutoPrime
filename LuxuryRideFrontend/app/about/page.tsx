"use client"

import type { ReactNode } from "react"
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Car,
  Users,
  Award,
  Clock,
  Shield,
  Sparkles,
  ArrowRight,
  ChevronRight,
} from "lucide-react"
import { cn } from "@/lib/utils"

const milestones = [
  { year: "2008", title: "The beginning", detail: "Family-run garage, ten curated vehicles." },
  { year: "2014", title: "National scale", detail: "Logistics hubs across three regions." },
  { year: "2019", title: "Sales floor", detail: "Certified pre-owned luxury retail launched." },
  { year: "2024", title: "Today", detail: "500+ units, concierge tech, bespoke financing." },
]

const serviceHighlights = [
  {
    title: "ISO-grade intake inspections",
    detail:
      "Every vehicle passes a 120-point checklist — powertrain diagnostics, ADAS calibration, paint depth mapping, and cabin air quality — before it joins the fleet or sales floor.",
  },
  {
    title: "White-glove handoff rituals",
    detail:
      "Concierge walkthroughs cover seat memory, charging or fuel protocols, and insurance paperwork so your first mile feels as considered as the last detail on the hood.",
  },
  {
    title: "Optional chauffeur & airport sync",
    detail:
      "Request a professional driver, curbside meet-and-greet, or synchronized flight tracking — we align vehicle prep with your arrival window, not the other way around.",
  },
]

const pillars = [
  {
    title: "Transparency",
    body: "No surprise fees — every kilometer, deductible, and service interval documented before you drive.",
    icon: Sparkles,
  },
  {
    title: "Condition-first",
    body: "Meticulous inspection checklists covering powertrain, ADAS calibration, cabin detail, and finish.",
    icon: Shield,
  },
  {
    title: "Human support",
    body: "A single point of contact for rentals, swaps, roadside, and financing — reachable in minutes.",
    icon: Users,
  },
]

export default function AboutPage() {
  const router = useRouter()
  const [authed, setAuthed] = useState(false)
  const vidRef = useRef<HTMLVideoElement>(null)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    setAuthed(!!localStorage.getItem("userAuth"))
  }, [])

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduceMotion(mq.matches)
    const sync = () => setReduceMotion(mq.matches)
    mq.addEventListener("change", sync)
    return () => mq.removeEventListener("change", sync)
  }, [])

  useEffect(() => {
    const vid = vidRef.current
    if (!vid || reduceMotion) return
    const p = vid.play()
    if (p && typeof p.catch === "function") p.catch(() => {})
  }, [reduceMotion])

  const handleLogout = () => {
    localStorage.removeItem("userAuth")
    setAuthed(false)
    router.push("/")
  }

  return (
    <div className="relative min-h-screen text-foreground">
      <Navigation isAuthenticated={authed} onLogout={handleLogout} />
      <div className="fixed inset-0 -z-10">
  <video
    ref={vidRef}
    className="h-full w-full object-cover"
    autoPlay
    muted
    loop
    playsInline
    poster="/hero-autoprime.png"
  >
    <source src="/videomakina.mp4" type="video/mp4" />
  </video>

  <div className="absolute inset-0 bg-black/65" />
</div>

      {/* Cinematic hero */}
      <section className="relative flex min-h-[92svh] items-end overflow-hidden">

        <div className="relative z-[1] mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 pb-20 pt-32 md:flex-row md:items-end md:justify-between md:pb-24 md:pt-40">
          <div className="max-w-2xl">
            <p className="mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.35em] text-primary">
              <span className="inline-block h-px w-8 bg-primary" />
              Since 2008
            </p>
            <h1 className="text-balance text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
              We craft{" "}
              <span className="bg-gradient-to-r from-primary via-amber-200 to-primary bg-clip-text text-transparent">
                motion
              </span>{" "}
              into memory.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/80 md:text-xl">
              AutoPrime pairs forensic vehicle care with hospitality-grade service — from your first inquiry to the
              moment you hand back the keys.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button
                asChild
                className="rounded-md bg-primary px-8 font-semibold text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90"
              >
                <Link href={authed ? "/rentals" : "/auth/login"}>
                  Explore fleet
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-md border-white/30 bg-white/5 text-white backdrop-blur-sm hover:bg-white/10 hover:text-white"
              >
                <Link href="/">Back to home</Link>
              </Button>
            </div>
          </div>

          <Reveal className="grid w-full max-w-sm grid-cols-2 gap-3 md:max-w-md">
            {[
              { k: "Fleet", v: "500+", d: "Curated units" },
              { k: "Clients", v: "50k+", d: "Trust us yearly" },
              { k: "Markets", v: "12", d: "Studios nationwide" },
              { k: "Support", v: "24/7", d: "Always-on team" },
            ].map((s) => (
              <div
                key={s.k}
                className="rounded-xl border border-white/10 bg-background/50 p-4 backdrop-blur-md transition-transform hover:-translate-y-0.5 hover:border-primary/35"
              >
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{s.k}</p>
                <p className="mt-2 text-2xl font-bold text-primary">{s.v}</p>
                <p className="text-xs text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Narrative */}
      <section className="border-y border-border bg-card py-20 px-4">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal>
            <h2 className="text-3xl font-bold md:text-4xl">Studio mindset, showroom presence.</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Engineers, detailers, and client partners share one playbook: obsess over tactile quality. Every chassis is
              imaged before delivery, telemetry-monitored across handovers, and supported by live humans — never bots —
              inside our command center.
            </p>
            <ServiceHighlightsAccordion items={serviceHighlights} />
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {pillars.map(({ title, body, icon: Icon }) => (
              <Reveal key={title}>
                <Card className="h-full border-border/80 bg-background/60 backdrop-blur-sm transition-all hover:border-primary/30">
                  <CardContent className="p-6">
                    <Icon className="mb-4 h-9 w-9 text-primary" strokeWidth={1.25} />
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-background py-20 px-4">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mb-12 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">Milestones at speed</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              A timeline of deliberate growth — each era marked by better cars, braver service, and deeper trust.
            </p>
          </Reveal>

          <div className="relative">
            <div
              aria-hidden
              className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-primary/60 via-border to-transparent md:block md:left-1/2 md:-translate-x-1/2"
            />
            <div className="space-y-10 md:space-y-16">
              {milestones.map((m, i) => (
                <Reveal key={m.year}>
                  <div
                    className={cn(
                      "relative grid gap-4 md:grid-cols-2 md:gap-12",
                      i % 2 === 1 ? "md:[&>div:first-child]:order-2" : "",
                    )}
                  >
                    <div className={cn("md:text-right", i % 2 === 1 ? "md:order-2 md:text-left" : "")}>
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{m.year}</p>
                      <h3 className="mt-2 text-2xl font-bold">{m.title}</h3>
                    </div>
                    <div
                      className={cn(
                        "rounded-2xl border border-border/80 bg-card/80 p-6 shadow-sm backdrop-blur-sm",
                        i % 2 === 1 ? "md:order-1" : "",
                      )}
                    >
                      <p className="text-muted-foreground">{m.detail}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Heritage grid */}
      <section className="border-t border-border bg-gradient-to-b from-card to-background py-20 px-4">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { icon: Car, t: "Premium fleet", d: "From grand tourers to executive EVs — each one stage-ready." },
              { icon: Award, t: "Award lineage", d: "Best rental experience & top certified sales — three years running." },
              { icon: Clock, t: "Always-on", d: "Dispatch, insurance, and roadside orchestrated in one thread." },
            ].map(({ icon: Icon, t, d }) => (
              <Reveal key={t}>
                <Card className="border-border/80 bg-background/70 transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5">
                  <CardContent className="p-8 text-center">
                    <Icon className="mx-auto mb-4 h-12 w-12 text-primary" strokeWidth={1.2} />
                    <h3 className="text-xl font-semibold">{t}</h3>
                    <p className="mt-3 text-sm text-muted-foreground">{d}</p>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-background px-4 py-20">
        <Reveal className="mx-auto max-w-4xl rounded-3xl border border-primary/25 bg-gradient-to-br from-primary/15 via-card to-background p-10 text-center shadow-2xl shadow-black/40 md:p-14">
          <Shield className="mx-auto mb-6 h-10 w-10 text-primary" />
          <h2 className="text-3xl font-bold md:text-4xl">Ready when you are.</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Tell us the occasion — we’ll route the right car, detailer, and paperwork before you arrive.
          </p>
          <Button
            asChild
            className="mt-8 rounded-md bg-primary px-10 font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <Link href={authed ? "/contact" : "/auth/login"}>Speak with concierge</Link>
          </Button>
        </Reveal>
      </section>
    </div>
  )
}

function ServiceHighlightsAccordion({
  items,
}: {
  items: { title: string; detail: string }[]
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <ul className="mt-10 space-y-2">
      {items.map((item, index) => {
        const isOpen = openIndex === index

        return (
          <li key={item.title}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="group flex w-full items-center gap-3 rounded-lg py-2 text-left text-sm font-medium transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary transition-colors group-hover:bg-primary/25">
                <ChevronRight
                  className={cn("h-4 w-4 transition-transform duration-300 ease-out", isOpen && "rotate-90")}
                  aria-hidden
                />
              </span>
              {item.title}
            </button>

            <div
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-500 ease-out",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="min-h-0 overflow-hidden">
                <p
                  className={cn(
                    "pl-11 pb-3 pt-1 text-sm leading-relaxed text-muted-foreground transition-opacity duration-500",
                    isOpen ? "opacity-100" : "opacity-0",
                  )}
                >
                  {item.detail}
                </p>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setShow(true)
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700 ease-out",
        show ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
        className,
      )}
    >
      {children}
    </div>
  )
}
