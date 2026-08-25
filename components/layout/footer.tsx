import Link from "next/link"

import { initTranslations } from "@/lib/i18n/server"
import type { Locale } from "@/lib/i18n/settings"

export async function Footer({ locale }: { locale: Locale }) {
  const { t } = await initTranslations(locale)

  const links = [
    { label: t("nav.work"), href: `/${locale}#work` },
    { label: t("nav.services"), href: `/${locale}#services` },
    ...(locale === "uz"
      ? [
          { label: t("footer.shartnoma"), href: `/${locale}/shartnoma` },
          { label: t("footer.support"), href: `/${locale}/support` },
          { label: t("footer.muloqot"), href: `/${locale}/muloqot-protokoli` },
          { label: t("footer.topshirish"), href: `/${locale}/topshirish-paketi` },
        ]
      : []),
    { label: t("footer.email"), href: "mailto:hello@studio.com" },
  ]

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-6 py-6 sm:h-16 sm:flex-row sm:justify-between sm:gap-0 sm:py-0">
        <p className="text-center text-sm text-muted-foreground sm:text-left">
          {t("footer.copyright", { year: new Date().getFullYear() })}
        </p>

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:justify-end">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}
