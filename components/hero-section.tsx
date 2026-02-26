"use client"

import Image from "next/image"
import { Play, Shield, FlaskConical, BookOpen } from "lucide-react"
import { useInView } from "@/hooks/use-in-view"
import { useEffect, useRef, useState } from "react"

export function HeroSection() {
  const { ref, inView } = useInView()
  const [count, setCount] = useState(0)

  /* Animated counter for the 8-week number */
  useEffect(() => {
    if (!inView) return
    let v = 0
    const t = setInterval(() => {
      v += 1
      setCount(v)
      if (v >= 8) clearInterval(t)
    }, 80)
    return () => clearInterval(t)
  }, [inView])

  return (
    <section
      ref={ref}
      className="relative overflow-hidden"
      style={{ background: "#0D0D12", minHeight: "100svh" }}
    >
      {/* Full-bleed hero image as BG */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-retreat.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-30"
          priority
        />
        {/* Heavy gradient overlay so text is readable */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(13,13,18,.7) 0%, rgba(13,13,18,.5) 40%, rgba(13,13,18,.92) 80%, #0D0D12 100%)",
          }}
        />
      </div>

      {/* ── Decorative big number ── */}
      <div
        className="pointer-events-none absolute right-0 top-24 select-none font-serif font-black leading-none opacity-[.04] text-white"
        style={{ fontSize: "clamp(12rem,30vw,24rem)" }}
        aria-hidden
      >
        8
      </div>

      {/* ── Content ── */}
      <div className="relative mx-auto max-w-7xl px-6 pt-40 pb-24 lg:px-10 lg:pt-48 lg:pb-32">
        <div className="max-w-3xl">
          {/* Label */}
          <div className={`mb-8 ${inView ? "animate-fade-up" : "opacity-0"}`}>
            <span className="section-label" style={{ color: "#5A7A61" }}>
              For Psychedelic Retreats &amp; Private Practitioners
            </span>
          </div>

          {/* Giant headline — stacked editorial */}
          <h1
            className={`font-serif font-semibold leading-[1.08] tracking-tight text-white ${
              inView ? "animate-fade-up-1" : "opacity-0"
            }`}
            style={{ fontSize: "clamp(3rem, 8vw, 6.5rem)" }}
          >
            Scale Your
            <br />
            Integration.
            <br />
            <em
              className="not-italic"
              style={{
                WebkitTextStroke: "2px rgba(255,255,255,0.5)",
                color: "transparent",
              }}
            >
              Not Your Workload.
            </em>
          </h1>

          {/* Body + CTA row */}
          <div
            className={`mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between ${
              inView ? "animate-fade-up-2" : "opacity-0"
            }`}
          >
            <p
              className="max-w-md text-base leading-relaxed"
              style={{ color: "rgba(255,255,255,.55)" }}
            >
              Focus on the medicine while we handle the rest. Our evidence-based platform automates{" "}
              <strong className="text-white font-semibold">8 weeks</strong> of client preparation
              and integration — deepening their breakthrough without draining your time.
            </p>

            <div className="flex flex-col gap-3 sm:shrink-0">
              <a href="#contact" id="hero-cta-main" className="btn-primary">
                Book a Demo
              </a>
              <a
                href="#"
                id="hero-cta-video"
                className="inline-flex items-center gap-2.5 text-sm font-semibold"
                style={{ color: "rgba(255,255,255,.5)" }}
              >
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full"
                  style={{ background: "rgba(184,92,64,.8)" }}
                >
                  <Play className="h-3.5 w-3.5 fill-white text-white ml-0.5" />
                </span>
                Watch How It Works (90s)
              </a>
            </div>
          </div>
        </div>

        {/* ── Bottom stats bar ── */}
        <div
          className={`mt-20 grid grid-cols-2 gap-px sm:grid-cols-3 overflow-hidden rounded-xl ${
            inView ? "animate-fade-up-3" : "opacity-0"
          }`}
          style={{ background: "rgba(255,255,255,.08)" }}
        >
          {[
            { stat: `${count}`, unit: "Weeks", label: "End-to-end program" },
            { stat: "10+",      unit: "Hours", label: "Saved per client" },
            { stat: "3×",       unit: "",      label: "Longer client engagement" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex flex-col gap-1 p-6 transition-colors hover:bg-white/8"
              style={{ background: "rgba(255,255,255,.04)" }}
            >
              <span
                className="font-serif text-3xl font-bold text-white"
              >
                {item.stat}
                <span className="ml-1 text-xl">{item.unit}</span>
              </span>
              <span className="text-xs" style={{ color: "rgba(255,255,255,.4)" }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* ── Trust bar ── */}
        <div
          className={`mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 ${
            inView ? "animate-fade-up-4" : "opacity-0"
          }`}
        >
          <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "rgba(255,255,255,.25)" }}>
            Grounded in Research:
          </span>
          {[
            { icon: FlaskConical, text: "Stanford-Affiliated" },
            { icon: BookOpen,     text: "Brightsity Platform" },
            { icon: Shield,       text: "Peer-Reviewed Methodology" },
          ].map((item) => (
            <span key={item.text} className="flex items-center gap-2 text-xs" style={{ color: "rgba(255,255,255,.35)" }}>
              <item.icon className="h-3.5 w-3.5" style={{ color: "#5A7A61" }} />
              {item.text}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
