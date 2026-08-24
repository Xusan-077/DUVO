import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { WorkGrid } from "@/components/sections/work-grid";
import { Process } from "@/components/sections/process";
import { Pricing } from "@/components/sections/pricing";
import { Cta } from "@/components/sections/cta";
import { SectionHead } from "@/components/shared/section-head";
import { initTranslations } from "@/lib/i18n/server";
import { isLocale, defaultLocale, type Locale } from "@/lib/i18n/settings";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const { t } = await initTranslations(locale);

  return (
    <>
      <Hero />
      <Services locale={locale} />
      <section id="work" className="scroll-mt-16 bg-muted">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <SectionHead
            eyebrow={t("work.eyebrow")}
            title={t("work.title")}
            description={t("work.description")}
          />
          <div className="mt-12">
            <WorkGrid locale={locale} />
          </div>
        </div>
      </section>
      <Process locale={locale} />
      <Pricing locale={locale} />
      <Cta />
    </>
  );
}
