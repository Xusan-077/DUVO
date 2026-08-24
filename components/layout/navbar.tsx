"use client"

import * as React from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useTranslation } from "react-i18next"
import { Menu } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { LanguageSwitcher } from "@/components/layout/language-switcher"
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n/settings"

export function Navbar() {
  const { t } = useTranslation()
  const params = useParams<{ locale?: string }>()
  const rawLocale = params.locale ?? ""
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale

  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const navLinks = [
    { label: t("nav.work"), href: `/${locale}#work` },
    { label: t("nav.services"), href: `/${locale}#services` },
    { label: t("nav.process"), href: `/${locale}#process` },
    { label: t("nav.pricing"), href: `/${locale}#pricing` },
  ]

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "border-border bg-background/80 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link
          href={`/${locale}`}
          className="font-display text-lg font-semibold tracking-tight text-foreground"
        >
          DUVO<span className="text-primary">.</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <LanguageSwitcher locale={locale} />
          <Button render={<Link href={`/${locale}#contact`} />}>
            {t("nav.startProject")}
          </Button>
        </div>

        <Sheet>
          <SheetTrigger
            render={
              <Button variant="ghost" size="icon" className="md:hidden" />
            }
          >
            <Menu />
            <span className="sr-only">Open menu</span>
          </SheetTrigger>
          <SheetContent side="right" className="w-3/4 sm:max-w-sm">
            <SheetHeader>
              <SheetTitle>
                DUVO<span className="text-primary">.</span>
              </SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-1 px-4">
              {navLinks.map((link) => (
                <SheetClose
                  key={link.href}
                  render={
                    <Link
                      href={link.href}
                      className="border-b border-border py-3 text-base font-medium text-foreground"
                    />
                  }
                >
                  {link.label}
                </SheetClose>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-4 p-4">
              <LanguageSwitcher locale={locale} />
              <SheetClose
                render={
                  <Button
                    className="w-full"
                    render={<Link href={`/${locale}#contact`} />}
                  />
                }
              >
                {t("nav.startProject")}
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
