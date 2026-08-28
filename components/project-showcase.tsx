"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { useState } from "react"
import type { CaseStudy } from "@/lib/content"
import { BracketsLabel } from "@/components/brackets-label"

export function ProjectShowcase({ projects }: { projects: CaseStudy[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = projects[activeIndex]

  return (
    <section
      id="projects"
      className="relative bg-offwhite text-offblack lg:h-screen lg:overflow-hidden"
    >
      <div className="flex flex-col gap-8 px-[clamp(1.5rem,4vw,5rem)] py-[clamp(2.5rem,6vh,4rem)] lg:hidden">
        <h2 className="font-serif text-[clamp(1.75rem,4vw,3.5rem)] font-medium leading-[1.2] tracking-[-0.02em] text-terracotta">
          Selected Projects
        </h2>
        <ul className="divide-y divide-offblack/10 border-y border-offblack/10">
          {projects.map((project, index) => (
            <li key={project.id}>
              <Link
                href={`/work/${project.slug}`}
                className="group flex w-full items-center justify-between gap-3 py-3.5 font-mono text-sm tracking-wide transition-colors sm:text-[0.9375rem] text-offblack hover:text-offblack/70"
              >
                <span>
                  {project.number} {project.title}
                </span>
                <ArrowUpRight
                  className="size-3.5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="hidden lg:grid lg:h-screen lg:grid-cols-[minmax(0,1fr)_minmax(280px,22rem)]">
        <div className="flex flex-col px-[clamp(1.5rem,4vw,5rem)] py-[clamp(2.5rem,6vh,4rem)]">
          <h2 className="font-serif text-[clamp(1.75rem,4vw,3.5rem)] font-medium leading-[1.2] tracking-[-0.02em] text-terracotta">
            Selected Projects
          </h2>

          <div className="mt-10 space-y-6 border border-offblack/10 p-4 sm:p-5">
            <p
              className="select-none font-sans text-[clamp(4rem,18vw,6rem)] leading-none font-medium text-terracotta/20"
              aria-hidden
            >
              {active.number}
            </p>
            <div className="mx-auto max-w-sm">
              <div className="relative z-10 flex h-full w-full items-center justify-center">
                {active.coverImage ? (
                  <Image
                    src={active.coverImage}
                    alt={`${active.title} preview`}
                    width={1239}
                    height={648}
                    className="h-auto max-h-[min(54vh,640px)] w-full max-w-7xl object-contain"
                  />
                ) : (
                  <div
                    className="flex aspect-[16/10] w-full items-center justify-center bg-offblack/5 font-serif text-2xl text-offblack/30"
                  >
                    {active.title}
                  </div>
                )}
              </div>
            </div>
            <div className="space-y-3 border-t border-offblack/10 pt-4">
              <h3 className="font-serif text-[clamp(1.25rem,2.5vw,2.25rem)] font-medium leading-[1.25] tracking-[-0.01em] text-terracotta">
                {active.title}
              </h3>
              <div className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-[10px] tracking-[0.1em] text-offblack/55 uppercase">
                {active.tags.map((tag) => (
                  <span key={tag}>[ {tag} ]</span>
                ))}
              </div>
              <p className="font-sans text-sm leading-relaxed text-offblack/75">
                {active.cardHook}
              </p>
              <Link
                href={`/work/${active.slug}`}
                className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors hover:text-terracotta"
              >
                <ArrowUpRight
                  className="size-3.5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                />
                Learn more
              </Link>
            </div>
          </div>
        </div>

        <aside className="border-l border-offblack/10 px-6 py-[clamp(2.5rem,6vh,4rem)]">
          <ul className="divide-y divide-offblack/10 border-y border-offblack/10">
            {projects.map((project, index) => (
              <li key={project.id}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`group flex w-full items-center justify-between gap-3 py-3.5 font-mono text-sm tracking-wide transition-colors sm:text-[0.9375rem] ${
                    index === activeIndex
                      ? "text-terracotta"
                      : "text-offblack hover:text-offblack/70"
                  }`}
                  aria-current={index === activeIndex ? true : undefined}
                >
                  <span>
                    {project.number} {project.title}
                  </span>
                  <ArrowUpRight
                    className="size-3.5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                  />
                </button>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
