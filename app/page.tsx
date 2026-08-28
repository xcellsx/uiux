import { CollaborateFooter } from "@/components/collaborate-footer"
import { HeroSplit } from "@/components/hero-split"
import { ProjectShowcase } from "@/components/project-showcase"
import { SkillsSection } from "@/components/skills-section"
import { caseStudies } from "@/lib/content"

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-offwhite text-offblack">
      <HeroSplit />
      <ProjectShowcase projects={caseStudies} />
      <SkillsSection />
      <CollaborateFooter />
    </div>
  )
}
