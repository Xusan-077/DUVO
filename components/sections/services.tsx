import { Badge } from "@/components/ui/badge"
import { Reveal } from "@/components/shared/reveal"
import { SectionHead } from "@/components/shared/section-head"
import { services } from "@/lib/data/services"
import { initTranslations } from "@/lib/i18n/server"
import type { Locale } from "@/lib/i18n/settings"

export async function Services({ locale }: { locale: Locale }) {
  const { t } = await initTranslations(locale)

  return (
    <section id="services" className="mx-auto max-w-7xl scroll-mt-16 px-6 py-24">
      <SectionHead
        eyebrow={t("services.eyebrow")}
        title={t("services.title")}
        description={t("services.description")}
      />

      <div className="mt-12 divide-y divide-border border-y border-border">
        {services.map((service) => (
          <Reveal key={service.number}>
            <div className="group flex flex-col gap-4 px-6 py-8 transition-colors hover:bg-muted sm:flex-row sm:items-center sm:gap-8">
              <span className="font-mono text-sm text-muted-foreground sm:w-10 sm:shrink-0">
                {service.number}
              </span>

              <div className="flex-1">
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {t(`services.items.${service.number}.name`)}
                </h3>
                <p className="mt-2 max-w-2xl text-muted-foreground">
                  {t(`services.items.${service.number}.description`)}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 sm:w-48 sm:shrink-0 sm:justify-end">
                {service.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
