import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { BracketsLabel } from "@/components/brackets-label"
import { site } from "@/lib/content"

export const metadata = {
  title: `Contact — ${site.title}`,
  description: "Email, LinkedIn, and resume — get in touch about UX work.",
}

export default function ContactPage() {
  return (
    <div className="bg-offwhite text-offblack">
      <section className="px-[clamp(1.5rem,4vw,5rem)] pt-[clamp(2rem,5vh,4rem)] pb-[clamp(3rem,8vh,5rem)]">
        <Link
          href="/"
          className="home-link group mb-[clamp(2rem,5vh,3rem)] inline-flex w-fit items-center gap-2 font-mono text-xs uppercase tracking-[0.12em]"
        >
          <ArrowUpRight className="size-3 shrink-0 rotate-180 transition-transform group-hover:-translate-x-0.5" strokeWidth={1.5} />
          Back
        </Link>
        <BracketsLabel segments={["Contact"]} size="sm" />
        <h1 className="mt-6 font-serif text-[clamp(2.5rem,5vw,4rem)] font-medium leading-[1.1] tracking-[-0.02em] text-terracotta">
          Happy to walk through any case in more depth.
        </h1>
        <p className="mt-5 max-w-xl font-sans text-sm leading-relaxed text-offblack/75">
          Reach out for portfolio walkthroughs, UX roles, or collaboration.
        </p>
      </section>

      <section className="border-t border-offblack/10 px-[clamp(1.5rem,4vw,5rem)] py-[clamp(3rem,8vh,5rem)]">
        <div className="grid gap-10 md:grid-cols-3">
          <a href={`mailto:${site.email}`} className="group block">
            <BracketsLabel segments={["Email"]} size="xs" />
            <p className="mt-4 font-serif text-lg font-medium tracking-[-0.02em] text-offblack transition-colors group-hover:text-terracotta">
              {site.email}
            </p>
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
          >
            <BracketsLabel segments={["LinkedIn"]} size="xs" />
            <p className="mt-4 font-serif text-lg font-medium tracking-[-0.02em] text-offblack transition-colors group-hover:text-terracotta">
              celineghl
            </p>
          </a>
          <a
            href={site.resumeHref}
            download={site.resumeDownload}
            className="group block"
          >
            <BracketsLabel segments={["Resume"]} size="xs" />
            <p className="mt-4 font-serif text-lg font-medium tracking-[-0.02em] text-offblack transition-colors group-hover:text-terracotta">
              Download PDF
            </p>
          </a>
        </div>
      </section>
    </div>
  )
}
