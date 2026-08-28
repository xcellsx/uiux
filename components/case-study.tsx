import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import type { CaseStudy } from "@/lib/content"
import { BracketsLabel } from "@/components/brackets-label"

export function CaseStudyView({ study }: { study: CaseStudy }) {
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

        <div className="space-y-6">
          <BracketsLabel segments={[`Case ${study.number}`, study.role]} size="sm" />
          <h1 className="font-serif text-[clamp(2.5rem,5vw,4rem)] font-medium leading-[1.1] tracking-[-0.02em] text-terracotta">
            {study.title}
          </h1>
          <p className="max-w-2xl font-sans text-sm leading-relaxed text-offblack/75">
            {study.outcome}
          </p>
          <div className="flex flex-wrap gap-3">
            {study.liveUrl ? (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-2 border border-offblack/20 px-4 py-2 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors hover:border-terracotta hover:bg-terracotta hover:text-offwhite"
              >
                Run Live Build
                <ArrowUpRight
                  className="size-3 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                />
              </a>
            ) : null}
            {study.figmaUrl ? (
              <a
                href={study.figmaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-2 border border-offblack/20 px-4 py-2 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors hover:border-terracotta hover:bg-terracotta hover:text-offwhite"
              >
                Figma
                <ArrowUpRight
                  className="size-3 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                />
              </a>
            ) : null}
          </div>
        </div>

        {study.coverImage ? (
          <div className="mt-[clamp(2.5rem,6vh,4rem)] flex justify-center">
            <Image
              src={study.coverImage}
              alt={`${study.title} preview`}
              width={1239}
              height={648}
              className="h-auto w-full max-w-[min(90vw,72rem)] object-contain"
            />
          </div>
        ) : null}
      </section>

      <section className="border-t border-offblack/10 px-[clamp(1.5rem,4vw,5rem)] py-[clamp(3rem,8vh,5rem)]">
        <div className="mb-8">
          <BracketsLabel segments={["Meta"]} size="sm" />
        </div>
        <div className="border-t border-[#E5E7EB]">
          <SpecRow label="Company" value={study.company} />
          <SpecRow label="Department" value={study.department} />
          <SpecRow label="Timeline" value={study.timeline} />
          <SpecRow label="Tags" value={study.tags.join(" · ")} />
        </div>
      </section>

      <section className="border-t border-offblack/10 px-[clamp(1.5rem,4vw,5rem)] py-[clamp(3rem,8vh,5rem)]">
        <div className="mb-8">
          <BracketsLabel segments={["Problem"]} size="sm" />
        </div>
        <div className="border-t border-[#E5E7EB]">
          {study.problems.map((problem) => (
            <SpecRow key={problem.id} label={`Problem ${problem.id}`} value={problem.statement} />
          ))}
        </div>
      </section>

      <section className="border-t border-offblack/10 px-[clamp(1.5rem,4vw,5rem)] py-[clamp(3rem,8vh,5rem)]">
        <div className="mb-8">
          <BracketsLabel segments={["Research"]} size="sm" />
        </div>
        <div className="border-t border-[#E5E7EB]">
          {study.research.map((item) => (
            <SpecRow key={item} label="Research" value={item} />
          ))}
        </div>
      </section>

      <section className="border-t border-offblack/10 px-[clamp(1.5rem,4vw,5rem)] py-[clamp(3rem,8vh,5rem)]">
        <div className="mb-8">
          <BracketsLabel segments={["Insights", "Decisions", "Done"]} size="sm" />
        </div>
        <div className="space-y-10">
          {study.streams.map((stream) => (
            <div key={stream.problemId} className="border-t border-[#E5E7EB]">
              <SpecRow label={`Problem ${stream.problemId} · Insights`} value={stream.insights} />
              <SpecRow label="Decisions" value={stream.decisions} />
              <SpecRow label="Constraints" value={stream.constraints} />
              <SpecRow label="What was done" value={stream.whatWasDone} />
              <SpecRow label="Outcome" value={stream.outcome} />
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-offblack/10 px-[clamp(1.5rem,4vw,5rem)] py-[clamp(3rem,8vh,5rem)]">
        <div className="mb-8">
          <BracketsLabel segments={["Reflection"]} size="sm" />
        </div>
        <p className="max-w-3xl font-serif text-[clamp(1.25rem,2.5vw,1.75rem)] font-medium leading-snug tracking-[-0.02em] text-offblack">
          {study.reflection}
        </p>
      </section>
    </div>
  )
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-4 border-b border-[#E5E7EB] py-4 sm:grid-cols-[minmax(10rem,28%)_1fr] sm:gap-8">
      <BracketsLabel segments={[label]} size="xs" />
      <p className="font-sans text-sm leading-[1.6] text-offblack">{value}</p>
    </div>
  )
}
