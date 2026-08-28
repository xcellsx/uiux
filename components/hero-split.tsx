import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { site } from "@/lib/content"

const navLinks = [
  { href: "/approach", label: "About" },
  { href: "#projects", label: "UI/UX" },
  { href: "#projects", label: "Graphic Design" },
  { href: "#projects", label: "3D" },
  { href: "#projects", label: "Web Development" },
  { href: site.resumeHref, label: "Resume", download: site.resumeDownload },
]

export function HeroSplit() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative min-h-[45vh] min-w-0 lg:min-h-screen">
        <div className="relative h-full w-full overflow-hidden bg-offwhite">
          <Image
            src="/images/celine-dither.png"
            alt="Celine Goh portrait"
            fill
            className="object-cover object-top"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>

      <div className="flex min-h-0 min-w-0 flex-col lg:min-h-screen">
        <div className="flex min-h-0 min-w-0 w-full flex-1 flex-col justify-between gap-10 px-[clamp(1.5rem,4vw,5rem)] py-[clamp(2rem,5vh,4rem)] lg:min-h-screen">
          <div className="w-full space-y-[clamp(1rem,2.5vh,1.5rem)]">
            <h1 className="w-full font-serif text-[clamp(2rem,4.5vw,3.75rem)] font-medium leading-[0.95] tracking-[-0.02em]">
              <span className="block">I&apos;m Celine, a </span>
              <span className="block text-terracotta">Creative</span>
              <span className="block">Technologist &amp; Interaction</span>
              <span className="block text-terracotta">Designer.</span>
            </h1>
            <p className="max-w-xl font-sans text-[clamp(0.875rem,1.5vw,1rem)] leading-relaxed text-offblack/80">
              {site.lede}
            </p>
          </div>

          <nav className="w-full">
            <ul>
              {navLinks.map((link) => (
                <li key={link.label} className="relative">
                  <span
                    className="pointer-events-none absolute bottom-0 right-0 h-px w-1/4 bg-terracotta/60 transition-colors group-hover:bg-terracotta"
                    aria-hidden
                  />
                  {link.download ? (
                    <a
                      href={link.href}
                      download={link.download}
                      className="group flex items-center justify-end gap-3 py-3 font-mono text-sm tracking-wide transition-colors hover:text-terracotta sm:text-[0.9375rem]"
                    >
                      <ArrowUpRight
                        className="size-3.5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        strokeWidth={1.5}
                      />
                      <span>{link.label}</span>
                    </a>
                  ) : link.href.startsWith("#") ? (
                    <a
                      href={link.href}
                      className="group flex items-center justify-end gap-3 py-3 font-mono text-sm tracking-wide transition-colors hover:text-terracotta sm:text-[0.9375rem]"
                    >
                      <ArrowUpRight
                        className="size-3.5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        strokeWidth={1.5}
                      />
                      <span>{link.label}</span>
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="group flex items-center justify-end gap-3 py-3 font-mono text-sm tracking-wide transition-colors hover:text-terracotta sm:text-[0.9375rem]"
                    >
                      <ArrowUpRight
                        className="size-3.5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        strokeWidth={1.5}
                      />
                      <span>{link.label}</span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  )
}
