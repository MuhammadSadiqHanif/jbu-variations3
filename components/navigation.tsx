"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

const navLinks = [
  { label: "For Practitioners", href: "#practitioners" },
  { label: "The Experience",    href: "#experience" },
  { label: "The Science",       href: "#science" },
  { label: "About",             href: "#about" },
]

export function Navigation() {
  const [scrolled,   setScrolled]   = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", fn)
    return () => window.removeEventListener("scroll", fn)
  }, [])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-[#0D0D12]/96 backdrop-blur-lg" : "bg-transparent"
        }`}
      >
        {/* Top thin accent line */}
        <div className="h-[2px] w-full" style={{ background: "linear-gradient(90deg, #2D3A8C, #5A7A61, #B85C40)" }} />

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          {/* Logo — wordmark only, bold editorial style */}
          <a href="#" className="group flex flex-col leading-none" id="nav-logo">
            <span
              className="font-serif text-[1.35rem] font-semibold tracking-tight"
              style={{ color: scrolled ? "#FAF7F2" : "#FAF7F2" }}
            >
              Journey Between Us
            </span>
            <span
              className="text-[0.6rem] font-bold tracking-[.22em] uppercase"
              style={{ color: scrolled ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.45)" }}
            >
              Integration Platform
            </span>
          </a>

          {/* Desktop — horizontal pill links */}
          <div
            className={`hidden items-center rounded-full px-2 py-1.5 md:flex ${
              scrolled ? "bg-white/8" : "bg-white/10"
            }`}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-2 text-[.8rem] font-medium transition-all duration-200"
                style={{ color: scrolled ? "rgba(255,255,255,.65)" : "rgba(255,255,255,.75)" }}
                onMouseEnter={e => {
                  ;(e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,.15)"
                  ;(e.currentTarget as HTMLElement).style.color = "#fff"
                }}
                onMouseLeave={e => {
                  ;(e.currentTarget as HTMLElement).style.background = "transparent"
                  ;(e.currentTarget as HTMLElement).style.color = scrolled
                    ? "rgba(255,255,255,.65)"
                    : "rgba(255,255,255,.75)"
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              id="nav-cta"
              className="hidden md:inline-flex btn-primary text-xs px-5 py-2.5"
            >
              Book a Demo
            </a>
            <button
              id="nav-mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-full transition-colors md:hidden"
              style={{
                background: scrolled ? "rgba(255,255,255,.1)" : "rgba(255,255,255,.15)",
                color: "#fff",
              }}
            >
              {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer — full-screen overlay */}
      <div
        className={`fixed inset-0 z-40 flex flex-col overflow-hidden transition-all duration-500 md:hidden ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ background: "#0D0D12" }}
      >
        <div className="flex flex-1 flex-col justify-center px-8 py-24 gap-6">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-serif text-4xl font-semibold text-white/80 transition-colors hover:text-white border-b border-white/10 pb-5"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-4 btn-primary self-start"
          >
            Book a Demo
          </a>
        </div>
      </div>
    </>
  )
}
