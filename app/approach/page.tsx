import { SectionLabel } from "@/components/site-chrome"
import { site } from "@/lib/content"

export const metadata = {
  title: `Approach — ${site.title}`,
  description: "Problem-first UX process: research, persona, journey, wireframes, testing.",
}

export default function ApproachPage() {
  return (
    <div className="px-[clamp(1.5rem,4vw,5rem)] py-[clamp(2rem,6vh,4rem)]">
      <SectionLabel>[ Approach ]</SectionLabel>
      <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.1rem,5vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
        Across projects, I start with the problem — not the screens.
      </h1>
      <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-fog">
        Research and validation, then persona and user journey mapping, then wireframes
        benchmarked against industry standards, then testing. That spine stays consistent from
        school 0→1 work to internship product teams.
      </p>

      <ol className="mt-14 space-y-10">
        {site.process.map((item) => (
          <li
            key={item.step}
            className="grid gap-3 md:grid-cols-[4.5rem_minmax(10rem,22%)_1fr] md:gap-6"
          >
            <p className="font-mono text-[11px] tracking-[0.14em] text-signal uppercase">
              {item.step}
            </p>
            <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">
              {item.title}
            </h2>
            <p className="font-sans text-sm leading-relaxed text-fog md:text-base">{item.body}</p>
          </li>
        ))}
      </ol>

      <div className="mt-16 max-w-2xl">
        <SectionLabel>[ Working // Note ]</SectionLabel>
        <p className="mt-4 font-sans text-sm leading-relaxed text-fog md:text-base">
          A Shopee design-test critique taught me to go deep on one issue instead of fixing
          everything at once. That prioritization habit now shapes how I scope research, journeys,
          and redesigns.
        </p>
      </div>
    </div>
  )
}
