"use client"

import { useInView } from "@/hooks/use-in-view"
import { ArrowRight } from "lucide-react"

export function FinalCtaSection() {
  const { ref, inView } = useInView()

  return (
    <section
      ref={ref}
      id="contact"
      className="relative overflow-hidden"
      style={{ background: "#5A7A61" }}
    >
      {/* Large background text art */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center select-none overflow-hidden"
        aria-hidden
      >
        <span
          className="font-serif font-black text-white opacity-[.04] whitespace-nowrap"
          style={{ fontSize: "clamp(8rem,20vw,18rem)", letterSpacing: "-.04em" }}
        >
          BREAKTHROUGH
        </span>
      </div>

      <div className={`relative mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-40 ${inView ? "animate-fade-up" : "opacity-0"}`}>
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

          {/* Left — big text */}
          <div>
            <div className="mb-6">
              <span className="section-label text-white/50">
                Take the Next Step
              </span>
            </div>
            <h2
              className="font-serif font-semibold text-white leading-[1.05]"
              style={{ fontSize: "clamp(2.5rem,6vw,5.5rem)" }}
            >
              Ready to Deepen the Breakthrough?
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed" style={{ color: "rgba(255,255,255,.65)" }}>
              See how Journey Between Us supports your clients — and your capacity.
            </p>
          </div>

          {/* Right — CTA block */}
          <div className="flex flex-col gap-6">
            {/* CTA box */}
            <div
              className="rounded-2xl p-8 flex flex-col gap-6"
              style={{ background: "rgba(0,0,0,.25)", border: "1px solid rgba(255,255,255,.1)" }}
            >
              <div>
                <p className="font-serif text-xl font-semibold text-white mb-1">
                  Schedule a Discovery Call
                </p>
                <p className="text-sm" style={{ color: "rgba(255,255,255,.5)" }}>
                  Free 30-minute session · No commitment required
                </p>
              </div>

              <a
                href="#"
                id="final-cta-btn"
                className="flex items-center justify-between rounded-xl px-7 py-5 font-semibold text-white transition-all duration-300 group"
                style={{
                  background: "#0D0D12",
                  boxShadow: "0 4px 0 rgba(0,0,0,.4)",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = "#B85C40"
                  ;(e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = "#0D0D12"
                  ;(e.currentTarget as HTMLElement).style.transform = "translateY(0)"
                }}
              >
                <span>Book Your Call Now</span>
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
              </a>

              <p className="text-xs text-center" style={{ color: "rgba(255,255,255,.3)" }}>
                Trusted by retreat centers across 12 countries
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
