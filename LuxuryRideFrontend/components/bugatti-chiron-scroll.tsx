"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

export function BugattiChironScroll() {
  const sectionRef = useRef<HTMLElement>(null)
  const [progress, setProgress] = useState(0)
  const [isWide, setIsWide] = useState(false)

  useEffect(() => {
    const m = window.matchMedia("(min-width: 768px)")
    const mq = () => setIsWide(m.matches)
    mq()
    m.addEventListener("change", mq)
    return () => m.removeEventListener("change", mq)
  }, [])

  useEffect(() => {
    const el = sectionRef.current

    const update = () => {
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 1
      const travel = Math.max(el.offsetHeight - vh, 1)
      const y = Math.min(Math.max(-rect.top, 0), travel)
      setProgress(y / travel)
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)

    let ro: ResizeObserver | undefined
    if (el && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(update)
      ro.observe(el)
    }

    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
      ro?.disconnect()
    }
  }, [])

  const mul = isWide ? 1 : 0.74
  const rotateY = -progress * 28 * mul
  const scale = 1 + progress * 0.52 * mul
  const translateXPercent = isWide ? progress * -9 : progress * -4

  const transformStyle = `translateX(${translateXPercent}%) perspective(1400px) rotateY(${rotateY}deg) scale(${scale})`

  return (
    <section
      ref={sectionRef}
      aria-labelledby="bugatti-heading"
      className="relative border-t border-white/10 bg-gradient-to-b from-background via-black to-muted/40"
      style={{ minHeight: "clamp(700px, 240vh, 2800px)" }}
    >
      <div className="sticky top-0 flex min-h-[100svh] flex-col overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-[12%] h-[38rem] w-[42rem] -translate-x-1/2 rounded-full bg-primary/[0.08] blur-[100px]" />
          <div className="absolute bottom-[-10%] right-[-15%] h-[28rem] w-[48rem] rounded-full bg-primary/10 blur-[90px]" />
        </div>

        <header className="relative z-[1] mx-auto max-w-3xl px-4 pt-20 text-center md:pt-24">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-primary">Marque pinnacle</p>
          <h2 id="bugatti-heading" className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Bugatti{" "}
            <span className="bg-gradient-to-r from-primary via-amber-200 to-primary bg-clip-text text-transparent">
              Chiron
            </span>
          </h2>
          <p className="mt-4 text-sm text-muted-foreground md:text-base">
            Scroll down — it pivots subtly left and moves closer. Scroll back up and it settles into distance again.
          </p>
          <div aria-hidden className="mx-auto mt-6 flex justify-center gap-1.5 text-primary/70">
            <span className="h-12 w-[2px] animate-pulse rounded-full bg-current opacity-70" />
            <span className="delay-150 h-7 w-[2px] self-end animate-pulse rounded-full bg-current opacity-45" />
          </div>
        </header>

        <div className="relative z-[2] mx-auto flex w-full max-w-6xl flex-1 items-center justify-center px-4 pb-16 pt-10 md:pb-28 md:pt-12">
          <div className="flex w-full justify-center">
            <div className="relative w-full max-w-5xl will-change-transform [transform-style:preserve-3d]" style={{ transform: transformStyle }}>
              <Image
                src="/bugatti-chiron.jpg"
                alt="Bugatti Chiron hypersport coupe"
                width={1600}
                height={1200}
                className="pointer-events-none h-auto w-full select-none rounded-xl border border-white/10 shadow-2xl shadow-black/80 ring-1 ring-primary/10 md:rounded-2xl"
                sizes="(max-width: 768px) 100vw, 896px"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-6 bottom-[8%] h-24 rounded-[100%] bg-black/60 blur-3xl md:inset-x-12"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
