import Link from "next/link"
import { ProjectCard } from "@/components/case-study"
import { SectionLabel } from "@/components/site-chrome"
import { caseStudies, site } from "@/lib/content"

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[min(88vh,52rem)] overflow-hidden">
        <div
          aria-hidden
          className="hero-plane pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden
          className="journey-lines pointer-events-none absolute inset-y-8 right-0 w-[min(55%,36rem)] opacity-80 max-md:opacity-40"
        />

        <div className="relative flex min-h-[min(88vh,52rem)] flex-col justify-end px-[clamp(1.5rem,4vw,5rem)] pb-[clamp(3rem,10vh,5.5rem)] pt-[clamp(2rem,6vh,4rem)]">
          <p className="reveal font-display text-[clamp(3.5rem,14vw,8.5rem)] font-semibold leading-[0.88] tracking-[-0.045em] text-ink">
            {site.brand}
          </p>
          <p className="reveal reveal-delay-1 mt-6 max-w-xl font-display text-[clamp(1.35rem,3vw,1.85rem)] font-medium leading-snug tracking-[-0.02em] text-signal">
            {site.tagline}
          </p>
          <p className="reveal reveal-delay-2 mt-4 max-w-lg font-sans text-base leading-relaxed text-fog">
            {site.lede}
          </p>
          <div className="reveal reveal-delay-3 mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 bg-ink px-5 py-3 font-mono text-[11px] tracking-[0.12em] text-mist uppercase transition-colors hover:bg-signal"
            >
              Selected work
            </a>
            <Link
              href="/approach"
              className="font-mono text-[11px] tracking-[0.12em] text-ink/60 uppercase transition-colors hover:text-signal"
            >
              How I work →
            </Link>
          </div>
        </div>
      </section>

      <section
        id="work"
        className="px-[clamp(1.5rem,4vw,5rem)] py-[clamp(3rem,8vh,5rem)]"
      >
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel>[ Selected // Work ]</SectionLabel>
            <h2 className="mt-4 max-w-xl font-display text-[clamp(1.75rem,3.5vw,2.4rem)] font-semibold tracking-[-0.03em] text-ink">
              Five problems, worked through.
            </h2>
          </div>
          <p className="font-mono text-[10px] tracking-[0.1em] text-ink/40 uppercase md:text-right">
            GXS · Ninkatec · Serenity · Shopee · Amazon
          </p>
        </div>

        <div className="space-y-0">
          {caseStudies.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section className="px-[clamp(1.5rem,4vw,5rem)] pb-[clamp(3rem,8vh,5rem)]">
        <SectionLabel>[ Process // Spine ]</SectionLabel>
        <p className="mt-4 max-w-md font-display text-xl font-medium tracking-[-0.02em] text-ink">
          Research before polish.
        </p>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {site.process.map((item) => (
            <li key={item.step} className="relative">
              <p className="font-mono text-[10px] tracking-[0.14em] text-signal uppercase">
                {item.step}
              </p>
              <p className="mt-3 font-display text-lg font-semibold tracking-[-0.02em] text-ink">
                {item.title}
              </p>
              <p className="mt-2 font-sans text-sm leading-relaxed text-fog">{item.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
