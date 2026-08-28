import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { caseStudies, site } from "@/lib/content"
import { BracketsLabel } from "@/components/brackets-label"

export function CollaborateFooter() {
  return (
    <footer className="border-t border-offblack/10 px-[clamp(1.5rem,4vw,5rem)] py-[clamp(3rem,8vh,5rem)]">
      <h2 className="font-serif text-[clamp(1.75rem,4vw,3.5rem)] font-medium leading-[1.2] tracking-[-0.02em] text-terracotta">
        Let&apos;s Collaborate
      </h2>

      <div className="mt-10 grid gap-10 border-b border-offblack/10 pb-[clamp(2rem,4vh,2.5rem)] md:grid-cols-3 md:gap-8">
        <div className="flex min-w-0 flex-col gap-5">
          <BracketsLabel segments={["01", "INQUIRIES"]} />
          <div className="flex flex-col items-start gap-3">
            <a
              href={`mailto:${site.email}`}
              className="footer-nav group inline-flex items-center gap-2"
            >
              <ArrowUpRight
                className="size-3 shrink-0 text-offblack transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-terracotta"
                strokeWidth={1.5}
              />
              <span className="footer-nav-link">{site.email}</span>
            </a>
            <a href={site.resumeHref} className="footer-nav group inline-flex items-center gap-2">
              <ArrowUpRight
                className="size-3 shrink-0 text-offblack transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-terracotta"
                strokeWidth={1.5}
              />
              <span className="footer-nav-link">View Resume</span>
            </a>
            <a
              href={site.resumeHref}
              download={site.resumeDownload}
              className="footer-nav group inline-flex items-center gap-2"
            >
              <ArrowUpRight
                className="size-3 shrink-0 text-offblack transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-terracotta"
                strokeWidth={1.5}
              />
              <span className="footer-nav-link">Download PDF</span>
            </a>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-5">
          <BracketsLabel segments={["02", "CONNECT"]} />
          <div className="flex flex-col items-start gap-3">
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-nav group inline-flex items-center gap-2"
            >
              <ArrowUpRight
                className="size-3 shrink-0 text-offblack transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-terracotta"
                strokeWidth={1.5}
              />
              <span className="footer-nav-link">LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-5">
          <BracketsLabel segments={["03", "INDEX"]} />
          <div className="flex flex-col items-start gap-3">
            {caseStudies.map((study) => (
              <Link
                key={study.id}
                href={`/work/${study.slug}`}
                className="footer-nav group inline-flex items-center gap-2"
              >
                <ArrowUpRight
                  className="size-3 shrink-0 text-offblack transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-terracotta"
                  strokeWidth={1.5}
                />
                <span className="footer-nav-link">{study.title}</span>
              </Link>
            ))}
            <Link href="/approach" className="footer-nav group inline-flex items-center gap-2">
              <ArrowUpRight
                className="size-3 shrink-0 text-offblack transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-terracotta"
                strokeWidth={1.5}
              />
              <span className="footer-nav-link">Approach</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-sans text-sm text-offblack/55">© 2026 — {site.name}</p>
        <a
          href="#top"
          className="font-mono text-[11px] tracking-[0.12em] uppercase text-offblack/55 transition-colors hover:text-terracotta"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
