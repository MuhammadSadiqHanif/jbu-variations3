"use client"

import Image from "next/image"
import { Shield, HeartHandshake, Lightbulb } from "lucide-react"
import { useInView } from "@/hooks/use-in-view"
import { useState } from "react"

const trustIcons = [
  {
    icon: Lightbulb,
    label: "Evidence-Based",
    description: "Built on peer-reviewed behavioral research and real-world clinical outcomes.",
    color: "#BF9A4A",
  },
  {
    icon: Shield,
    label: "Privacy-First Architecture",
    description: "Client data is anonymized, encrypted, and never shared without consent.",
    color: "#5A7A61",
  },
  {
    icon: HeartHandshake,
    label: "Human-Centered Design",
    description: "Every feature is designed to support human connection, not replace it.",
    color: "#B85C40",
  },
]

const research = [
  {
    stat: "3×",
    title: "Why structured peer support increases retention",
    body: "When participants share their journey with a matched partner, they stay engaged 3x longer and report higher satisfaction with their overall experience.",
    color: "#5A7A61",
  },
  {
    stat: "↓",
    title: "Why preparation reduces anxiety",
    body: "Guided intention-setting and emotional groundwork in the weeks before a retreat significantly lowers pre-journey anxiety and improves receptivity.",
    color: "#2D3A8C",
  },
  {
    stat: "∞",
    title: "Why integration determines long-term outcomes",
    body: "The neuroplastic window after a psychedelic experience is where lasting change happens. Without structured integration, most insights fade within weeks.",
    color: "#B85C40",
  },
]

export function ScienceSection() {
  const { ref, inView } = useInView()
  const [active, setActive] = useState(0)

  return (
    <section
      ref={ref}
      id="science"
      className="relative overflow-hidden"
      style={{ background: "#FAF7F2" }}
    >
      <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">

        {/* ── Section header ── */}
        <div className={`mb-20 ${inView ? "animate-fade-up" : "opacity-0"}`}>
          <div className="mb-4"><span className="section-label">The Science</span></div>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2
              className="font-serif font-semibold leading-tight max-w-2xl"
              style={{ fontSize: "clamp(2.2rem,5vw,4rem)", color: "#0D0D12" }}
            >
              Rooted in Research.{" "}
              <br />
              Proven in Practice.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed" style={{ color: "#6B6B78" }}>
              Built on a decade of Stanford-affiliated behavioral research, designed for real-world transformation.
            </p>
          </div>
        </div>

        {/* ── Horizontal stat-tabs + explainer ── */}
        <div
          className={`mb-16 rounded-2xl overflow-hidden grid lg:grid-cols-2 ${
            inView ? "animate-fade-up-1" : "opacity-0"
          }`}
          style={{ border: "1px solid rgba(0,0,0,.08)" }}
        >
          {/* Left — tab buttons */}
          <div className="flex flex-col" style={{ background: "#0D0D12" }}>
            {/* Intro text */}
            <div className="p-8 border-b border-white/10">
              <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,.45)" }}>
                Journey Between Us is powered by the{" "}
                <span className="font-semibold text-white">Brightsity pedagogical engine</span>{" "}
                developed in collaboration with Stanford researchers.
              </p>
            </div>

            {research.map((r, i) => (
              <button
                key={r.title}
                id={`science-tab-${i}`}
                onClick={() => setActive(i)}
                className="flex items-start gap-5 p-7 text-left transition-all duration-200 border-b border-white/8"
                style={{
                  background: active === i ? `${r.color}22` : "transparent",
                  borderLeft: active === i ? `3px solid ${r.color}` : "3px solid transparent",
                }}
              >
                <span
                  className="font-serif text-4xl font-black leading-none shrink-0 tabular-nums"
                  style={{ color: active === i ? r.color : "rgba(255,255,255,.15)" }}
                >
                  {r.stat}
                </span>
                <span
                  className="text-sm font-semibold leading-snug"
                  style={{ color: active === i ? "#fff" : "rgba(255,255,255,.35)" }}
                >
                  {r.title}
                </span>
              </button>
            ))}
          </div>

          {/* Right — active explainer panel */}
          <div
            className="flex flex-col justify-between p-10"
            style={{ background: "#fff" }}
          >
            <div>
              <span
                className="font-serif text-8xl font-black leading-none block mb-5"
                style={{ color: `${research[active].color}20` }}
              >
                {research[active].stat}
              </span>
              <h3 className="font-serif text-xl font-semibold mb-4" style={{ color: "#0D0D12" }}>
                {research[active].title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "#6B6B78" }}>
                {research[active].body}
              </p>
            </div>

            {/* Dashboard image small preview */}
            <div className="mt-8 overflow-hidden rounded-xl">
              <Image
                src="/images/dashboard-mockup.jpg"
                alt="Integration Dashboard"
                width={500}
                height={280}
                className="h-auto w-full object-cover"
              />
              <div className="flex items-center justify-between px-4 py-3" style={{ background: "#FAF7F2" }}>
                <span className="font-serif text-sm font-semibold italic" style={{ color: "#0D0D12" }}>
                  Quantify the Qualitative.
                </span>
                <span className="text-xs" style={{ color: "#9999AA" }}>Integration Dashboard</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Trust icon row ── */}
        <div
          className={`grid gap-5 sm:grid-cols-3 ${inView ? "animate-fade-up-2" : "opacity-0"}`}
        >
          {trustIcons.map((item) => (
            <div
              key={item.label}
              className="group flex flex-col gap-4 rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1"
              style={{
                background: "#fff",
                border: "1px solid rgba(0,0,0,.07)",
                boxShadow: "0 2px 12px rgba(0,0,0,.04)",
              }}
            >
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${item.color}18`, color: item.color }}
              >
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <h5 className="font-semibold text-sm mb-1" style={{ color: "#0D0D12" }}>
                  {item.label}
                </h5>
                <p className="text-xs leading-relaxed" style={{ color: "#6B6B78" }}>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
