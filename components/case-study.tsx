import Link from "next/link"
import type { CaseStudy } from "@/lib/content"
import { SectionLabel } from "@/components/site-chrome"

export function ProjectCard({ project }: { project: CaseStudy }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group hover-shift block border-t border-rule py-8 last:border-b"
    >
      <div className="grid gap-4 lg:grid-cols-[5rem_minmax(0,1fr)_auto] lg:items-start">
        <p className="font-mono text-sm tracking-[0.14em] text-ink/25">{project.number}</p>
        <div className="min-w-0 space-y-3">
          <p className="max-w-2xl font-display text-[clamp(1.2rem,2.2vw,1.55rem)] font-semibold leading-snug tracking-[-0.02em] text-ink">
            <span className="font-mono text-[10px] font-normal tracking-[0.12em] text-signal uppercase">
              Outcome ·{" "}
            </span>
            {project.outcome}
          </p>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink/70 transition-colors group-hover:text-signal">
              {project.title}
            </h2>
            <span className="font-mono text-[10px] tracking-[0.1em] text-ink/40 uppercase">
              {project.role}
            </span>
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] tracking-[0.1em] text-ink/40 uppercase">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
        <span className="font-mono text-[11px] tracking-[0.12em] text-ink/45 uppercase transition-colors group-hover:text-signal">
          Open case →
        </span>
      </div>
    </Link>
  )
}

export function CaseStudyView({ study }: { study: CaseStudy }) {
  return (
    <article>
      <section className="relative overflow-hidden px-[clamp(1.5rem,4vw,5rem)] pt-4 pb-14">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hero-plane opacity-60"
        />
        <div className="relative">
          <LinkBack />
          <div className="reveal mt-8 max-w-3xl space-y-5">
            <SectionLabel>{`[ Case ${study.number} // ${study.role} ]`}</SectionLabel>
            <p className="font-mono text-[10px] tracking-[0.14em] text-signal uppercase">
              Outcome
            </p>
            <h1 className="font-display text-[clamp(1.7rem,4vw,2.65rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-ink">
              {study.outcome}
            </h1>
            {(study.liveUrl || study.figmaUrl) && (
              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1">
                {study.liveUrl ? (
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-b border-ink pb-0.5 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors hover:border-signal hover:text-signal"
                  >
                    Live prototype →
                  </a>
                ) : null}
                {study.figmaUrl ? (
                  <a
                    href={study.figmaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-b border-ink/20 pb-0.5 font-mono text-[11px] tracking-[0.12em] text-ink/60 uppercase transition-colors hover:border-signal hover:text-signal"
                  >
                    Figma →
                  </a>
                ) : null}
              </div>
            )}
          </div>

          <div className="reveal reveal-delay-1 mt-12 max-w-3xl">
            <h2 className="font-display text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-[-0.03em] text-signal">
              {study.company}
            </h2>
            <p className="mt-2 font-mono text-[11px] tracking-[0.12em] text-ink/50 uppercase">
              {study.department}
              <span className="text-ink/25"> · </span>
              {study.timeline}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[10px] tracking-[0.1em] text-ink/40 uppercase">
              {study.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-[clamp(1.5rem,4vw,5rem)] py-12">
        <SectionLabel>[ Problem ]</SectionLabel>
        <div className="mt-8 space-y-6">
          {study.problems.map((problem) => (
            <div key={problem.id} className="grid gap-3 sm:grid-cols-[4rem_1fr]">
              <p className="font-mono text-[11px] tracking-[0.14em] text-signal uppercase">
                [{problem.id}]
              </p>
              <p className="font-sans text-base leading-relaxed text-ink/80">
                {problem.statement}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-mist-deep/40 px-[clamp(1.5rem,4vw,5rem)] py-12">
        <SectionLabel>[ Research ]</SectionLabel>
        <ul className="mt-8 max-w-3xl space-y-4">
          {study.research.map((item) => (
            <li
              key={item}
              className="flex gap-3 font-sans text-sm leading-relaxed text-ink/75 sm:text-base"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="px-[clamp(1.5rem,4vw,5rem)] py-12">
        <SectionLabel>[ Insights // Decisions // Constraints // Done ]</SectionLabel>
        <div className="mt-10 space-y-14">
          {study.streams.map((stream) => {
            const problem = study.problems.find((p) => p.id === stream.problemId)
            return (
              <div key={stream.problemId}>
                <div className="mb-6 max-w-3xl">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-signal uppercase">
                    Problem [{stream.problemId}]
                  </p>
                  {problem ? (
                    <p className="mt-2 font-sans text-sm leading-relaxed text-fog">
                      {problem.statement}
                    </p>
                  ) : null}
                </div>
                <div className="grid gap-8 sm:grid-cols-2">
                  <StreamCell label="Insights" body={stream.insights} />
                  <StreamCell label="Decisions" body={stream.decisions} />
                  <StreamCell label="Constraints" body={stream.constraints} />
                  <StreamCell label="What was done" body={stream.whatWasDone} />
                </div>
                <div className="mt-8 max-w-3xl border-l-2 border-signal pl-5">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-signal uppercase">
                    Outcome · Problem [{stream.problemId}]
                  </p>
                  <p className="mt-2 font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-ink">
                    {stream.outcome}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="bg-[linear-gradient(120deg,rgba(27,122,110,0.1),transparent_55%)] px-[clamp(1.5rem,4vw,5rem)] py-14">
        <SectionLabel>[ Reflection ]</SectionLabel>
        <p className="mt-5 max-w-3xl font-display text-[clamp(1.25rem,2.5vw,1.7rem)] font-semibold leading-snug tracking-[-0.02em] text-ink">
          {study.reflection}
        </p>
      </section>
    </article>
  )
}

function StreamCell({ label, body }: { label: string; body: string }) {
  return (
    <div>
      <p className="font-mono text-[10px] tracking-[0.12em] text-ink/40 uppercase">{label}</p>
      <p className="mt-2 font-sans text-sm leading-relaxed text-ink/75">{body}</p>
    </div>
  )
}

function LinkBack() {
  return (
    <Link
      href="/"
      className="inline-flex font-mono text-[11px] tracking-[0.12em] text-ink/50 uppercase transition-colors hover:text-signal"
    >
      ← All work
    </Link>
  )
}
