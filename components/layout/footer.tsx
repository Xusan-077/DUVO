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
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <p className="text-sm text-muted-foreground">
          {t("footer.copyright", { year: new Date().getFullYear() })}
        </p>

        <nav className="flex items-center gap-6">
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
