import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import type { Project } from "@/lib/data/projects"
import { initTranslations } from "@/lib/i18n/server"
import type { Locale } from "@/lib/i18n/settings"

export async function WorkCard({
  project,
  locale,
}: {
  project: Project
  locale: Locale
}) {
  const { t } = await initTranslations(locale)

  return (
    <div className="group grid grid-cols-1 border border-border md:grid-cols-2">
      <div className="flex flex-col justify-between gap-8 p-8 sm:p-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {project.index} — {t(`work.items.${project.slug}.category`)}
          </p>
          <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {project.name}
          </h3>
          <p className="mt-2 text-muted-foreground">
            {t(`work.items.${project.slug}.type`)}
          </p>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground/80">
            {t(`work.items.${project.slug}.description`)}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <Badge key={tech} variant="secondary">
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            href={`/${locale}/work/${project.slug}`}
            className="inline-flex w-fit items-center gap-1 text-sm font-medium text-foreground transition-all duration-300 hover:gap-3 hover:text-primary"
          >
            {t("work.viewCaseStudy")}
            <span aria-hidden>→</span>
          </Link>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors duration-300 hover:text-accent-2"
          >
            {t("work.visitSite")}
            <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
        </div>
      </div>

      <Link
        href={`/${locale}/work/${project.slug}`}
        className="relative block min-h-[240px] overflow-hidden border-t border-border md:border-t-0 md:border-l"
      >
        <Image
          src={project.image}
          alt={`${project.name} preview`}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />

        <span className="absolute top-4 left-4 h-2 w-2 rounded-full bg-accent-2" />
      </Link>
    </div>
  )
}
