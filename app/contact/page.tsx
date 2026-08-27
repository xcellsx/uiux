import { SectionLabel } from "@/components/site-chrome"
import { site } from "@/lib/content"

export const metadata = {
  title: `Contact — ${site.title}`,
  description: "Email, LinkedIn, and resume — get in touch about UX work.",
}

export default function ContactPage() {
  return (
    <div className="px-[clamp(1.5rem,4vw,5rem)] py-[clamp(2rem,6vh,4rem)]">
      <SectionLabel>[ Contact ]</SectionLabel>
      <h1 className="mt-5 max-w-2xl font-display text-[clamp(2.1rem,5vw,3.2rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
        Happy to walk through any case in more depth.
      </h1>
      <p className="mt-5 max-w-xl font-sans text-base leading-relaxed text-fog">
        Reach out for portfolio walkthroughs, UX roles, or collaboration.
      </p>

      <div className="mt-12 grid gap-10 sm:grid-cols-3">
        <a href={`mailto:${site.email}`} className="group block transition-colors">
          <p className="font-mono text-[10px] tracking-[0.14em] text-signal uppercase">Email</p>
          <p className="mt-3 font-display text-lg font-semibold tracking-[-0.02em] text-ink group-hover:text-signal">
            {site.email}
          </p>
        </a>
        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="group block transition-colors"
        >
          <p className="font-mono text-[10px] tracking-[0.14em] text-signal uppercase">
            LinkedIn
          </p>
          <p className="mt-3 font-display text-lg font-semibold tracking-[-0.02em] text-ink group-hover:text-signal">
            celineghl
          </p>
        </a>
        <a
          href={site.resumeHref}
          download={site.resumeDownload}
          className="group block transition-colors"
        >
          <p className="font-mono text-[10px] tracking-[0.14em] text-signal uppercase">
            Resume
          </p>
          <p className="mt-3 font-display text-lg font-semibold tracking-[-0.02em] text-ink group-hover:text-signal">
            Download PDF
          </p>
        </a>
      </div>
    </div>
  )
}
