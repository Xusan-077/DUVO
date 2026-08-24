import { SectionHead } from "@/components/shared/section-head"
import { pricingTiers } from "@/lib/data/pricing"
import { initTranslations } from "@/lib/i18n/server"
import type { Locale } from "@/lib/i18n/settings"

export async function Pricing({ locale }: { locale: Locale }) {
  const { t } = await initTranslations(locale)

  return (
    <section id="pricing" className="mx-auto max-w-7xl scroll-mt-16 px-6 py-24">
      <SectionHead
        eyebrow={t("pricing.eyebrow")}
        title={t("pricing.title")}
        description={t("pricing.description")}
      />

      <div className="mt-12 divide-y divide-border border-y border-border">
        {pricingTiers.map((tier) => (
          <div
            key={tier.id}
            className="flex flex-col gap-2 px-6 py-6 transition-colors hover:bg-muted sm:flex-row sm:items-center sm:justify-between sm:gap-8"
          >
            <div>
              <h3 className="font-display text-lg font-semibold text-foreground">
                {t(`pricing.tiers.${tier.id}.name`)}
              </h3>
              <p className="mt-1 max-w-md text-sm text-muted-foreground">
                {t(`pricing.tiers.${tier.id}.scope`)}
              </p>
            </div>

            <span className="font-mono text-lg font-medium text-primary sm:shrink-0">
              {t(`pricing.tiers.${tier.id}.price`)}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
