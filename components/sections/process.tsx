import { SectionHead } from "@/components/shared/section-head"
import { initTranslations } from "@/lib/i18n/server"
import type { Locale } from "@/lib/i18n/settings"

const STEP_NUMBERS = ["01", "02", "03", "04", "05"] as const

export async function Process({ locale }: { locale: Locale }) {
  const { t } = await initTranslations(locale)

  return (
    <section id="process" className="mx-auto max-w-7xl scroll-mt-16 px-6 py-24">
      <SectionHead
        eyebrow={t("process.eyebrow")}
        title={t("process.title")}
        description={t("process.description")}
      />

      <div className="mt-12 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
        {STEP_NUMBERS.map((number) => (
          <div key={number} className="bg-background p-8">
            <span className="font-display text-4xl font-bold text-foreground/10">
              {number}
            </span>
            <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
              {t(`process.steps.${number}.name`)}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {t(`process.steps.${number}.description`)}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
