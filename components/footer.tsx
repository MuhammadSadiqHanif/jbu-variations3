"use client"

export function Footer() {
  const links = [
    { label: "For Practitioners", href: "#practitioners" },
    { label: "The Experience",    href: "#experience" },
    { label: "The Science",       href: "#science" },
    { label: "Contact",           href: "#contact" },
  ]

  return (
    <footer style={{ background: "#0D0D12" }}>
      {/* Horizontal rule */}
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="h-px w-full" style={{ background: "rgba(255,255,255,.08)" }} />
      </div>

      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-3 lg:items-start">

          {/* Brand column */}
          <div className="flex flex-col gap-3">
            <span className="font-serif text-lg font-semibold text-white leading-none">
              Journey Between Us
            </span>
            <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,.3)" }}>
              Deepen the breakthrough.<br />Simplify the process.
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-col gap-2">
            {links.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm transition-colors duration-200"
                style={{ color: "rgba(255,255,255,.35)" }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "#fff"}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,.35)"}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right — tagline */}
          <div className="hidden lg:flex lg:justify-end">
            <p className="font-serif text-sm italic" style={{ color: "rgba(255,255,255,.2)" }}>
              "Scale Your Integration.<br />Not Your Workload."
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-10 flex flex-col gap-2 border-t pt-6 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: "rgba(255,255,255,.06)" }}
        >
          <p className="text-xs" style={{ color: "rgba(255,255,255,.2)" }}>
            {`© ${new Date().getFullYear()} Journey Between Us. All rights reserved.`}
          </p>
          <p className="text-xs" style={{ color: "rgba(255,255,255,.15)" }}>
            Made with ♥ for conscious practitioners
          </p>
        </div>
      </div>
    </footer>
  )
}
