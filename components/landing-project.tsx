import Image from "next/image"
import Link from "next/link"
import type { CaseStudy } from "@/lib/content"

const coverTones: Record<NonNullable<CaseStudy["coverTone"]>, string> = {
  gxs: "from-[#0f2a33] via-[#1a4a52] to-[#0c1219]",
  ninkatec: "from-[#1a3d32] via-[#2d5c4a] to-[#edf2f6]",
  serenity: "from-[#3d2a35] via-[#6b4558] to-[#edf2f6]",
  shopee: "from-[#5c2412] via-[#c45c2a] to-[#f5e6dc]",
  amazon: "from-[#1a1208] via-[#3d2914] to-[#f0e8dc]",
}

export function LandingProject({ project }: { project: CaseStudy }) {
  const tone = project.coverTone ?? "gxs"

  return (
    <article id={project.slug} className="scroll-mt-24">
      <Link href={`/work/${project.slug}`} className="group block">
        <div className="relative overflow-hidden rounded-sm bg-mist-deep/50">
          {project.coverImage ? (
            <div className="relative aspect-[16/9] w-full sm:aspect-[2/1]">
              <Image
                src={project.coverImage}
                alt={`${project.title} preview`}
                fill
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                sizes="(max-width: 768px) 100vw, 70vw"
              />
            </div>
          ) : (
            <div
              className={`relative flex aspect-[16/9] w-full items-end bg-gradient-to-br p-6 sm:aspect-[2/1] sm:p-8 ${coverTones[tone]}`}
            >
              <p className="font-display text-[clamp(2rem,6vw,4rem)] font-semibold leading-none tracking-[-0.04em] text-white/90">
                {project.title}
              </p>
              <p className="absolute right-6 top-6 font-mono text-[10px] tracking-[0.14em] text-white/50 uppercase">
                {project.coverTone === "gxs" || project.coverTone === "ninkatec"
                  ? "Process only · no public screens"
                  : "Figma · add cover"}
              </p>
            </div>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 space-y-3">
            <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] tracking-[0.12em] text-ink/45 uppercase">
              {project.tags.map((tag) => (
                <span key={tag}>[ {tag} ]</span>
              ))}
            </div>
            <h2 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-semibold tracking-[-0.03em] text-ink transition-colors group-hover:text-signal">
              {project.number} · {project.title}
            </h2>
            <p className="font-mono text-[11px] tracking-[0.1em] text-ink/50 uppercase">
              {project.role} · {project.timeline}
            </p>
            <p className="max-w-2xl font-sans text-base leading-relaxed text-fog">
              {project.cardHook}
            </p>
          </div>
          <span className="shrink-0 font-mono text-[11px] tracking-[0.12em] text-ink uppercase transition-colors group-hover:text-signal">
            → View case
          </span>
        </div>
      </Link>

      {project.figmaUrl ? (
        <a
          href={project.figmaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-block font-mono text-[10px] tracking-[0.1em] text-ink/45 uppercase transition-colors hover:text-signal"
        >
          → Open in Figma ↗
        </a>
      ) : null}
    </article>
  )
}
