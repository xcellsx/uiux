import { BracketsLabel } from "@/components/brackets-label"

const skillGroups = [
  {
    id: "01",
    label: "DESIGN",
    skills: ["Figma", "Design Systems", "User Research"],
  },
  {
    id: "02",
    label: "DEVELOP",
    skills: ["JavaScript", "React / Next.js", "HTML5", "CSS"],
  },
  {
    id: "03",
    label: "VISUAL",
    skills: ["Blender", "Spline", "Affinity", "Illustrator"],
  },
]

export function SkillsSection() {
  return (
    <section className="border-t border-offblack/10 px-[clamp(1.5rem,4vw,5rem)] py-[clamp(3rem,8vh,5rem)]">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start">
        <div>
          <h2 className="font-serif text-[clamp(1.75rem,4vw,3.5rem)] font-medium leading-[1.2] tracking-[-0.02em] text-terracotta">
            Technical Skills
          </h2>
          <div className="mt-10 flex w-full max-w-md flex-col gap-[clamp(2rem,5vh,3rem)]">
            {skillGroups.map((group) => (
              <div key={group.id} className="flex min-w-0 flex-col">
                <div className="mb-5">
                  <BracketsLabel segments={[group.id, group.label]} />
                  <div className="accent-rule mt-3 h-px w-full opacity-30" aria-hidden />
                </div>
                <ul className="space-y-0.5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="skill-item group/skill flex cursor-default items-start gap-2.5 py-1.5"
                    >
                      <span className="skill-marker mt-[0.35em] w-3 shrink-0 text-center font-mono text-[10px] leading-none">
                        <span className="skill-marker-idle">●</span>
                        <span className="skill-marker-active">→</span>
                      </span>
                      <span className="skill-keyword font-sans text-sm leading-[1.6] transition-colors">
                        {skill}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div
          className="hidden h-48 w-48 opacity-40 lg:block"
          aria-hidden
          style={{
            backgroundImage:
              "radial-gradient(circle, var(--terracotta) 1px, transparent 1px)",
            backgroundSize: "12px 12px",
          }}
        />
      </div>
    </section>
  )
}
