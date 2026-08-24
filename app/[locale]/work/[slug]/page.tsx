import { ArrowUpRight } from "lucide-react"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

import { Badge } from "@/components/ui/badge"
import { projects } from "@/lib/data/projects"
import { initTranslations } from "@/lib/i18n/server"
import { isLocale, defaultLocale, type Locale } from "@/lib/i18n/settings"

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    return {}
  }

  const { t } = await initTranslations(locale)
  const type = t(`work.items.${slug}.type`)

  return {
    title: project.name,
    description: type,
    openGraph: {
      title: project.name,
      description: type,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: project.name,
      description: type,
    },
  }
}

export default async function WorkCaseStudyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale: rawLocale, slug } = await params
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    notFound()
  }

  const { t } = await initTranslations(locale)

  return (
    <div>
      <div className="mx-auto max-w-4xl px-6 pt-32">
        <Link
          href={`/${locale}#work`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <span aria-hidden>←</span>
          {t("work.backToWork")}
        </Link>

        <div className="mt-8 flex flex-wrap items-start justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {project.index} — {t(`work.items.${slug}.category`)}
          </p>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-border px-4 py-2 font-mono text-xs uppercase tracking-widest text-foreground transition-colors duration-300 hover:border-accent-2 hover:text-accent-2"
          >
            {t("work.visitLiveSite")}
            <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
        </div>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {project.name}
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          {t(`work.items.${slug}.type`)}
        </p>
        <p className="mt-4 max-w-2xl leading-relaxed text-foreground/80">
          {t(`work.items.${slug}.description`)}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <Badge key={tech} variant="secondary">
              {tech}
            </Badge>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="relative min-h-[360px] overflow-hidden border border-border sm:min-h-[520px]">
          <Image
            src={project.image}
            alt={`${project.name} preview`}
            fill
            sizes="(min-width: 1024px) 896px, 100vw"
            priority
            className="object-cover"
          />

          <span className="absolute top-6 left-6 h-2.5 w-2.5 rounded-full bg-accent-2" />
        </div>
      </div>

      <div className="mx-auto max-w-3xl space-y-16 px-6 pb-24">
        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            {t("work.caseStudy.challenge")}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-foreground">
            {t(`work.items.${slug}.challenge`)}
          </p>
        </section>

        <div className="border-t border-border" />

        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            {t("work.caseStudy.solution")}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-foreground">
            {t(`work.items.${slug}.solution`)}
          </p>
        </section>

        <div className="border-t border-border" />

        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            {t("work.caseStudy.result")}
          </h2>
          <ul className="mt-4 space-y-3">
            {(t(`work.items.${slug}.result`, { returnObjects: true }) as string[]).map(
              (item) => (
                <li key={item} className="flex items-start gap-3 text-lg leading-relaxed text-foreground">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-2" />
                  {item}
                </li>
              )
            )}
          </ul>
        </section>
      </div>
    </div>
  )
}
