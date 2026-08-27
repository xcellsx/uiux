import Image from "next/image"
import Link from "next/link"
import { LandingProject } from "@/components/landing-project"
import { SectionLabel } from "@/components/site-chrome"
import { caseStudies, site } from "@/lib/content"

const heroLinks = [
  { href: "#work", label: "Selected work", external: false },
  { href: "/approach", label: "How I work", external: false },
  { href: "/contact", label: "Contact", external: false },
  { href: site.resumeHref, label: "Resume", external: true },
]

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[min(92vh,56rem)] px-[clamp(1.5rem,4vw,5rem)] pb-[clamp(2rem,6vh,4rem)] pt-[clamp(1rem,3vh,2rem)]">
        <div className="grid min-h-[min(84vh,50rem)] items-center gap-10 lg:grid-cols-[minmax(260px,38%)_1fr] lg:gap-16">
          <div className="reveal relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
            <div className="relative aspect-square w-full overflow-hidden rounded-sm bg-mist-deep/60">
              <Image
                src="/images/celine-dither.png"
                alt="Celine Goh"
                fill
                className="object-cover object-center"
                priority
                sizes="(max-width: 1024px) 80vw, 38vw"
              />
            </div>
          </div>

          <div className="reveal reveal-delay-1 flex flex-col justify-center">
            <p className="font-mono text-[11px] tracking-[0.14em] text-signal uppercase">
              {site.brand}
            </p>
            <h1 className="mt-4 font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
              {site.heroLine.split("UI/UX Designer")[0]}
              <span className="text-signal">UI/UX Designer</span>.
            </h1>
            <p className="mt-5 max-w-xl font-display text-[clamp(1.1rem,2vw,1.35rem)] font-medium leading-snug tracking-[-0.02em] text-ink/80">
              {site.tagline}
            </p>
            <p className="mt-3 max-w-lg font-sans text-base leading-relaxed text-fog">
              {site.lede}
            </p>

            <nav className="mt-10 space-y-2.5">
              {heroLinks.map((link) =>
                link.external ? (
                  <a
                    key={link.href}
                    href={link.href}
                    download={link.label === "Resume" ? site.resumeDownload : undefined}
                    className="block font-mono text-[12px] tracking-[0.1em] text-ink uppercase transition-colors hover:text-signal"
                  >
                    → {link.label}
                  </a>
                ) : link.href.startsWith("#") ? (
                  <a
                    key={link.href}
                    href={link.href}
                    className="block font-mono text-[12px] tracking-[0.1em] text-ink uppercase transition-colors hover:text-signal"
                  >
                    → {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block font-mono text-[12px] tracking-[0.1em] text-ink uppercase transition-colors hover:text-signal"
                  >
                    → {link.label}
                  </Link>
                ),
              )}
            </nav>

            <div className="mt-10 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[10px] tracking-[0.1em] text-ink/40 uppercase">
              {site.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="work"
        className="border-t border-rule px-[clamp(1.5rem,4vw,5rem)] py-[clamp(3rem,8vh,5rem)]"
      >
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_11rem] lg:gap-16">
          <div>
            <SectionLabel>[ Selected // Work ]</SectionLabel>
            <h2 className="mt-4 font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold tracking-[-0.03em] text-ink">
              Five projects. Click in for the full case.
            </h2>
            <div className="mt-14 space-y-20">
              {caseStudies.map((project) => (
                <LandingProject key={project.id} project={project} />
              ))}
            </div>
          </div>

          <aside className="hidden lg:block">
            <nav className="sticky top-8 space-y-3">
              <p className="font-mono text-[10px] tracking-[0.14em] text-ink/35 uppercase">
                Jump to
              </p>
              {caseStudies.map((project) => (
                <a
                  key={project.id}
                  href={`#${project.slug}`}
                  className="block font-mono text-[11px] tracking-[0.1em] text-ink/55 uppercase transition-colors hover:text-signal"
                >
                  → {project.number} {project.title.split(" ")[0]}
                </a>
              ))}
            </nav>
          </aside>
        </div>
      </section>
    </>
  )
}
