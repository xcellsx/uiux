import Link from "next/link"
import { site } from "@/lib/content"

const links = [
  { href: "/", label: "Work" },
  { href: "/approach", label: "Approach" },
  { href: "/contact", label: "Contact" },
]

export function SiteHeader() {
  return (
    <header className="relative z-20 flex items-center justify-between gap-6 px-[clamp(1.5rem,4vw,5rem)] py-5">
      <Link href="/" className="group">
        <span className="font-display text-[1.35rem] font-semibold tracking-[-0.03em] text-ink transition-colors group-hover:text-signal">
          {site.brand}
        </span>
      </Link>
      <nav className="flex items-center gap-1 sm:gap-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="px-2.5 py-1.5 font-mono text-[11px] tracking-[0.1em] text-ink/55 uppercase transition-colors hover:text-signal"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="mt-auto px-[clamp(1.5rem,4vw,5rem)] py-10">
      <div className="flex flex-col gap-5 border-t border-rule pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-sm font-semibold tracking-[-0.02em] text-ink">
          {site.brand}
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] tracking-[0.1em] text-ink/50 uppercase">
          <a href={`mailto:${site.email}`} className="transition-colors hover:text-signal">
            Email
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-signal"
          >
            LinkedIn
          </a>
          <a
            href={site.resumeHref}
            download={site.resumeDownload}
            className="transition-colors hover:text-signal"
          >
            Resume
          </a>
        </div>
      </div>
    </footer>
  )
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  const text = typeof children === "string" ? children : ""
  const match = text.trim().match(/^\[(.+)\]$/)
  const inner = match ? match[1] : text
  const segments = inner.split(/\s*\/\/\s*/)

  return (
    <div className="font-mono text-[11px] tracking-[0.12em] uppercase">
      <span className="text-signal">[</span>
      {segments.map((segment, index) => (
        <span key={`${segment}-${index}`}>
          {index > 0 && <span className="text-signal"> // </span>}
          <span className="text-ink/45">{segment}</span>
        </span>
      ))}
      <span className="text-signal">]</span>
    </div>
  )
}
