"use client"

import { Clock, Users, BarChart3 } from "lucide-react"
import { useInView } from "@/hooks/use-in-view"
import { useState } from "react"

const features = [
  {
    num: "01",
    icon: Clock,
    color: "#5A7A61",
    title: "Automated Preparation",
    subtitle: "Reduce Pre-Journey Anxiety.",
    description:
      "Our 4-week guided roadmap prepares clients mentally and emotionally through structured modules, ensuring they arrive at your center grounded and ready.",
    benefit: "Saves 10+ hours of admin per client.",
  },
  {
    num: "02",
    icon: Users,
    color: "#2D3A8C",
    title: "Dyadic Integration",
    subtitle: "Peer-to-Peer Longevity.",
    description:
      "Clients are paired in Journey Partnerships to provide mutual support, reducing the need for constant therapist intervention while deepening the communal bond.",
    benefit: "Higher safety and lower burnout.",
  },
  {
    num: "03",
    icon: BarChart3,
    color: "#B85C40",
    title: "Data-Driven Insights",
    subtitle: "Prove the Transformation.",
    description:
      "Access a dashboard of well-being metrics. Track client Occupational Flourishing to demonstrate the efficacy of your retreat.",
    benefit: "Professional, shareable outcomes.",
  },
]

const phases = [
  {
    step: "1–4",
    label: "Preparation",
    badge: "Weeks 1 – 4",
    color: "#5A7A61",
    text: "We match your clients into pairs and guide them through intention-setting, safety protocols, and inner landscape exercises. They arrive grounded and ready.",
  },
  {
    step: "↑",
    label: "The Retreat",
    badge: "You Hold Space",
    color: "#B85C40",
    text: "They arrive fully prepared. You host the medicine session with a cohort that is already cohesive and connected.",
  },
  {
    step: "5–8",
    label: "Integration",
    badge: "Weeks 5 – 8",
    color: "#2D3A8C",
    text: "After they leave your care, our platform continues the work. We provide the structure to turn peak experiences into permanent traits.",
  },
]

export function PractitionersSection() {
  const { ref, inView } = useInView()
  const [open, setOpen] = useState<number>(0)

  return (
    <section
      ref={ref}
      id="practitioners"
      className="relative overflow-hidden"
      style={{ background: "#FAF7F2" }}
    >
      {/* ── Top diagonal cut (comes after dark hero) ── */}
      <div
        className="h-20 w-full"
        style={{
          background: "#0D0D12",
          clipPath: "polygon(0 0, 100% 0, 100% 0, 0 100%)",
          marginTop: "-1px",
        }}
      />

      <div className="mx-auto max-w-7xl px-6 pb-28 lg:px-10 lg:pb-36">

        {/* ── Section header — oversized editorial ── */}
        <div className={`mb-16 border-b border-black/10 pb-10 ${inView ? "animate-fade-up" : "opacity-0"}`}>
          <div className="mb-4"><span className="section-label">For Practitioners</span></div>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <h2
              className="font-serif font-semibold leading-tight"
              style={{ fontSize: "clamp(2.5rem,6vw,5rem)", color: "#0D0D12" }}
            >
              Your Practice,{" "}
              <br className="hidden lg:block" />
              Amplified.
            </h2>
            <p className="max-w-xs text-base leading-relaxed" style={{ color: "#6B6B78" }}>
              We built the before and after so you can focus on the during.
            </p>
          </div>
        </div>

        {/* ── TWO-column bento grid ── */}
        <div className="grid gap-6 lg:grid-cols-5">

          {/* Left — numbered feature list (3/5 width) */}
          <div className={`flex flex-col gap-0 divide-y divide-black/8 lg:col-span-3 ${inView ? "animate-fade-up-1" : "opacity-0"}`}>
            {features.map((f, i) => (
              <div
                key={f.num}
                className="group flex cursor-default gap-5 py-7 transition-all duration-300 hover:bg-[#EDE7DC]/40 px-2 rounded-lg"
              >
                {/* Large number */}
                <span
                  className="font-serif text-5xl font-black leading-none shrink-0 w-14 tabular-nums transition-colors duration-300"
                  style={{ color: "#E8E2D9" }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = f.color}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "#E8E2D9"}
                >
                  {f.num}
                </span>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2.5">
                    <f.icon className="h-4 w-4 shrink-0" style={{ color: f.color }} />
                    <h3 className="font-semibold text-base" style={{ color: "#0D0D12" }}>
                      {f.title}
                    </h3>
                    <span className="text-xs font-semibold" style={{ color: f.color }}>
                      — {f.subtitle}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: "#6B6B78" }}>
                    {f.description}
                  </p>
                  <span
                    className="pill pill-sage self-start mt-1"
                    style={{ background: `${f.color}18`, color: f.color }}
                  >
                    ✦ {f.benefit}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Right — 8-week accordion (2/5 width) */}
          <div
            className={`lg:col-span-2 rounded-2xl overflow-hidden ${inView ? "animate-fade-up-2" : "opacity-0"}`}
            style={{ background: "#0D0D12" }}
          >
            {/* Card header */}
            <div className="px-7 pt-7 pb-5 border-b border-white/10">
              <p className="font-serif text-xl font-semibold text-white leading-tight">
                A Seamless 8-Week Bridge
              </p>
              <p className="mt-1 text-xs" style={{ color: "rgba(255,255,255,.35)" }}>
                {"We've built the before and after so you can focus on the during."}
              </p>
            </div>

            {/* Accordion phases */}
            {phases.map((ph, i) => (
              <div
                key={ph.label}
                id={`phase-accordion-${i}`}
                className="cursor-pointer border-b border-white/8 transition-colors"
                style={{ background: open === i ? `${ph.color}20` : "transparent" }}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                <div className="flex items-center gap-4 px-7 py-5">
                  <span
                    className="font-serif text-2xl font-black w-10 text-center leading-none"
                    style={{ color: open === i ? ph.color : "rgba(255,255,255,.2)" }}
                  >
                    {ph.step}
                  </span>
                  <div className="flex-1">
                    <p className="font-semibold text-sm" style={{ color: open === i ? "#fff" : "rgba(255,255,255,.5)" }}>
                      {ph.label}
                    </p>
                    <span
                      className="text-[.65rem] font-bold uppercase tracking-wider"
                      style={{ color: open === i ? ph.color : "rgba(255,255,255,.2)" }}
                    >
                      {ph.badge}
                    </span>
                  </div>
                  <span style={{ color: "rgba(255,255,255,.25)", fontSize: ".75rem" }}>
                    {open === i ? "▲" : "▼"}
                  </span>
                </div>
                {open === i && (
                  <div className="px-7 pb-5">
                    <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,.55)" }}>
                      {ph.text}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
