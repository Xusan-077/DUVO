import { Reveal } from "@/components/shared/reveal"
import { WorkCard } from "@/components/sections/work-card"
import { projects } from "@/lib/data/projects"
import type { Locale } from "@/lib/i18n/settings"

export function WorkGrid({ locale }: { locale: Locale }) {
  return (
    <div className="flex flex-col gap-6">
      {projects.map((project) => (
        <Reveal key={project.slug}>
          <WorkCard project={project} locale={locale} />
        </Reveal>
      ))}
    </div>
  )
}
