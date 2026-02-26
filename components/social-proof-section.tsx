"use client"

import { useInView } from "@/hooks/use-in-view"
import { useState } from "react"

const testimonials = [
  {
    quote:
      "Journey Between Us took the heaviest part of our workflow — the before and after — and made it seamless. Our facilitators can finally just focus on holding space.",
    author: "Maria S.",
    role: "Retreat Director, Costa Rica",
    initials: "MS",
    color: "#5A7A61",
  },
  {
    quote:
      "The Journey Partner matching alone changed everything. Clients arrive more grounded, more ready. And the integration support means they actually hold onto the work.",
    author: "Dr. James K.",
    role: "Private Practitioner, Oregon",
    initials: "JK",
    color: "#2D3A8C",
  },
  {
    quote:
      "For the first time, I can show referral partners real data on outcomes. It's given our practice a level of credibility that was hard to achieve before.",
    author: "Lena T.",
    role: "Clinical Integration Lead, Portugal",
    initials: "LT",
    color: "#B85C40",
  },
]

export function SocialProofSection() {
  const { ref, inView } = useInView()
  const [active, setActive] = useState(0)

  return (
    <section
      ref={ref}
      className="relative overflow-hidden"
      style={{ background: "#0D0D12" }}
    >
      <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">

        {/* ── Header ── */}
        <div className={`mb-16 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between ${inView ? "animate-fade-up" : "opacity-0"}`}>
          <div>
            <div className="mb-4"><span className="section-label" style={{ color: "#B85C40" }}>Social Proof</span></div>
            <h2
              className="font-serif font-semibold text-white leading-tight"
              style={{ fontSize: "clamp(2rem,5vw,4rem)" }}
            >
              What Retreat Directors
              <br />
              Are Saying
            </h2>
          </div>
          {/* Navigator dots */}
          <div className="flex items-center gap-3">
            {testimonials.map((_, i) => (
              <button
                key={i}
                id={`testimonial-nav-${i}`}
                onClick={() => setActive(i)}
                className="transition-all duration-300"
                style={{
                  height: "3px",
                  width: active === i ? "2.5rem" : "1rem",
                  borderRadius: "99px",
                  background: active === i ? testimonials[i].color : "rgba(255,255,255,.2)",
                }}
              />
            ))}
          </div>
        </div>

        {/* ── Single large testimonial (magazine pull-quote style) ── */}
        <div className={`${inView ? "animate-fade-up-1" : "opacity-0"}`}>
          {testimonials.map((t, i) => (
            <div
              key={t.author}
              className={`transition-all duration-500 ${
                active === i ? "block opacity-100" : "hidden opacity-0"
              }`}
            >
              <div className="grid gap-12 lg:grid-cols-12 lg:items-end">

                {/* Giant quote */}
                <div className="lg:col-span-8">
                  <p
                    className="font-serif font-semibold leading-[1.2] text-white"
                    style={{ fontSize: "clamp(1.6rem,4vw,3rem)" }}
                  >
                    "{t.quote}"
                  </p>
                </div>

                {/* Author block */}
                <div className="flex flex-col gap-5 lg:col-span-4">
                  {/* Avatar */}
                  <div
                    className="flex h-16 w-16 items-center justify-center rounded-2xl text-xl font-bold text-white"
                    style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}90)` }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-white">{t.author}</p>
                    <p className="text-sm mt-0.5" style={{ color: "rgba(255,255,255,.4)" }}>{t.role}</p>
                  </div>
                  {/* Star line */}
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, j) => (
                      <svg key={j} className="h-4 w-4" viewBox="0 0 24 24" style={{ color: "#BF9A4A" }}>
                        <path fill="currentColor" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Card row of all three (mini cards) ── */}
        <div
          className={`mt-16 grid gap-4 sm:grid-cols-3 ${inView ? "animate-fade-up-2" : "opacity-0"}`}
        >
          {testimonials.map((t, i) => (
            <button
              key={t.author}
              id={`testimonial-card-${i}`}
              onClick={() => setActive(i)}
              className="rounded-xl p-5 text-left transition-all duration-300"
              style={{
                background: active === i ? `${t.color}22` : "rgba(255,255,255,.04)",
                border: `1px solid ${active === i ? t.color + "50" : "rgba(255,255,255,.08)"}`,
                transform: active === i ? "translateY(-3px)" : "none",
              }}
            >
              <div
                className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold text-white"
                style={{ background: t.color }}
              >
                {t.initials}
              </div>
              <p className="font-semibold text-xs" style={{ color: active === i ? "#fff" : "rgba(255,255,255,.5)" }}>
                {t.author}
              </p>
              <p className="text-[.65rem] mt-0.5" style={{ color: "rgba(255,255,255,.3)" }}>{t.role}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
