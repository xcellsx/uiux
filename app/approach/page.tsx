import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { BracketsLabel } from "@/components/brackets-label"
import { site } from "@/lib/content"

export const metadata = {
  title: `Approach — ${site.title}`,
  description: "Problem-first UX process: research, persona, journey, wireframes, testing.",
}

export default function ApproachPage() {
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
        <BracketsLabel segments={["Approach"]} size="sm" />
        <h1 className="mt-6 font-serif text-[clamp(2.5rem,5vw,4rem)] font-medium leading-[1.1] tracking-[-0.02em] text-terracotta">
          Across projects, I start with the problem — not the screens.
        </h1>
        <p className="mt-5 max-w-2xl font-sans text-sm leading-relaxed text-offblack/75">
          Research and validation, then persona and user journey mapping, then wireframes
          benchmarked against industry standards, then testing.
        </p>
      </section>

      <section className="border-t border-offblack/10 px-[clamp(1.5rem,4vw,5rem)] py-[clamp(3rem,8vh,5rem)]">
        <div className="border-t border-[#E5E7EB]">
          {site.process.map((item) => (
            <div
              key={item.step}
              className="grid gap-4 border-b border-[#E5E7EB] py-4 sm:grid-cols-[minmax(10rem,28%)_1fr] sm:gap-8"
            >
              <BracketsLabel segments={[item.step, item.title]} size="xs" />
              <p className="font-sans text-sm leading-[1.6] text-offblack">{item.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
