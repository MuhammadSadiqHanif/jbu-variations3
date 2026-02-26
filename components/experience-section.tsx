"use client"

import Image from "next/image"
import { Sparkles, Heart, Sun, Compass, Quote } from "lucide-react"
import { useInView } from "@/hooks/use-in-view"

function Users2Icon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24"
      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

const phase1Items = [
  { icon: Users2Icon, text: "Matched with a Journey Partner" },
  { icon: Compass,    text: "Guided reflection prompts" },
  { icon: Sun,        text: "Intention clarity" },
  { icon: Heart,      text: "Reduced uncertainty before arrival" },
]

const phase2Items = [
  { icon: Sparkles, text: "Structured reflection during the neuroplastic window" },
  { icon: Sun,      text: "Turning peak experience into lasting traits" },
  { icon: Heart,    text: "Secure space for shared growth" },
]

export function ExperienceSection() {
  const { ref, inView } = useInView()

  return (
    <section
      ref={ref}
      id="experience"
      className="relative overflow-hidden"
      style={{ background: "#EDE7DC" }}
    >
      <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">

        {/* ── Full-width stacked header ── */}
        <div className={`mb-20 ${inView ? "animate-fade-up" : "opacity-0"}`}>
          <div className="mb-5"><span className="section-label">The Experience</span></div>
          {/* Huge quote-style headline */}
          <h2
            className="font-serif font-semibold leading-[1.1] max-w-4xl"
            style={{ fontSize: "clamp(2.2rem,5.5vw,4.5rem)", color: "#0D0D12" }}
          >
            "You Don't Have to Walk This Path Alone."
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed" style={{ color: "#6B6B78" }}>
            A psychedelic experience is a doorway. What happens next depends on how you walk through it.
          </p>
        </div>

        {/* ── Main grid: app mockup + phase content ── */}
        <div className="grid gap-8 lg:grid-cols-12">

          {/* App Mockup — left large panel (5/12) */}
          <div
            className={`relative overflow-hidden rounded-2xl lg:col-span-5 ${
              inView ? "animate-fade-up-1" : "opacity-0"
            }`}
            style={{ minHeight: "480px" }}
          >
            <Image
              src="/images/app-mockup.jpg"
              alt="Mobile reflection prompt showing 'Today's reflection with your partner'"
              fill
              className="object-cover object-top"
            />
            {/* Overlay with testimonial pinned bottom */}
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to top, rgba(13,13,18,.9) 30%, transparent 70%)" }}
            />
            <div className="absolute bottom-0 left-0 right-0 p-7">
              <Quote className="mb-3 h-6 w-6 text-[#B85C40]" />
              <p className="font-serif text-base leading-snug text-white italic">
                "It felt like having a built-in support system. The preparation made me feel safe, and the integration gave me somewhere to land."
              </p>
              <p className="mt-3 text-xs font-semibold tracking-wider uppercase" style={{ color: "rgba(255,255,255,.4)" }}>
                — Retreat Participant
              </p>
            </div>
          </div>

          {/* Phase panels — right (7/12) */}
          <div className={`flex flex-col gap-6 lg:col-span-7 ${inView ? "animate-fade-up-2" : "opacity-0"}`}>

            {/* Phase 1 — sage toned */}
            <div
              className="rounded-2xl p-8 flex flex-col gap-6"
              style={{ background: "#fff" }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="pill pill-sage">Phase 1: Foundation</span>
                  <h3 className="mt-2 font-serif text-2xl font-semibold" style={{ color: "#0D0D12" }}>
                    Weeks 1 – 4
                  </h3>
                </div>
                {/* Big phase number */}
                <span
                  className="font-serif text-7xl font-black leading-none"
                  style={{ color: "rgba(90,122,97,.12)" }}
                >
                  1
                </span>
              </div>

              {/* 2-column icon list */}
              <div className="grid grid-cols-2 gap-3">
                {phase1Items.map((item) => (
                  <div
                    key={item.text}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2.5"
                    style={{ background: "rgba(90,122,97,.06)" }}
                  >
                    <item.icon className="h-4 w-4 shrink-0" style={{ color: "#5A7A61" }} />
                    <span className="text-xs font-medium" style={{ color: "#4A4A58" }}>
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Phase 2 — indigo toned */}
            <div
              className="rounded-2xl p-8 flex flex-col gap-6"
              style={{ background: "#2D3A8C" }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="pill" style={{ background: "rgba(255,255,255,.12)", color: "rgba(255,255,255,.7)" }}>
                    Phase 2: Integration
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-white">
                    Weeks 5 – 8
                  </h3>
                </div>
                <span
                  className="font-serif text-7xl font-black leading-none"
                  style={{ color: "rgba(255,255,255,.08)" }}
                >
                  2
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {phase2Items.map((item) => (
                  <div
                    key={item.text}
                    className="flex flex-col items-start gap-2 rounded-lg px-3 py-3"
                    style={{ background: "rgba(255,255,255,.08)" }}
                  >
                    <item.icon className="h-4 w-4" style={{ color: "rgba(255,255,255,.5)" }} />
                    <span className="text-xs font-medium leading-relaxed" style={{ color: "rgba(255,255,255,.7)" }}>
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
