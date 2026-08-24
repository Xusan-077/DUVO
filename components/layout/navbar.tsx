"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useParams, usePathname } from "next/navigation"
import { useTranslation } from "react-i18next"
import { Menu, ChevronDown } from "lucide-react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { LanguageSwitcher } from "@/components/layout/language-switcher"
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n/settings"

const SECTION_IDS = ["work", "services", "process", "pricing"] as const

export function Navbar() {
  const { t } = useTranslation()
  const params = useParams<{ locale?: string }>()
  const pathname = usePathname()
  const rawLocale = params.locale ?? ""
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale

  const [scrolled, setScrolled] = React.useState(false)
  const [activeSection, setActiveSection] = React.useState<string | null>(null)

  const isHome = pathname === `/${locale}`

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  React.useEffect(() => {
    if (!isHome) return

    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    )
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const mostVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (mostVisible) {
          setActiveSection(mostVisible.target.id)
        }
      },
      { rootMargin: "-96px 0px -60% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [isHome])

  const activeLink = isHome ? activeSection : null

  const navLinks = [
    { id: "work", label: t("nav.work"), href: `/${locale}#work` },
    { id: "services", label: t("nav.services"), href: `/${locale}#services` },
    { id: "process", label: t("nav.process"), href: `/${locale}#process` },
    { id: "pricing", label: t("nav.pricing"), href: `/${locale}#pricing` },
  ]

  const docLinks =
    locale === "uz"
      ? [
          { label: t("footer.shartnoma"), href: `/${locale}/shartnoma` },
          { label: t("footer.support"), href: `/${locale}/support` },
          { label: t("footer.muloqot"), href: `/${locale}/muloqot-protokoli` },
          { label: t("footer.topshirish"), href: `/${locale}/topshirish-paketi` },
        ]
      : []

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "border-border bg-background/80 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href={`/${locale}`} className="flex items-center" aria-label="DUVO">
          <Image
            src="/logo/duvo-logo-dark.svg"
            alt="DUVO"
            width={140}
            height={40}
            priority
            className="hidden md:block"
          />
          <Image
            src="/logo/icon-mark.svg"
            alt="DUVO"
            width={32}
            height={32}
            priority
            className="md:hidden"
          />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative px-3 py-2 text-sm font-medium transition-colors",
                link.id === activeLink
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {link.label}
              {link.id === activeLink && (
                <motion.span
                  layoutId="navbar-active-indicator"
                  className="absolute inset-x-3 -bottom-px h-px bg-foreground"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          ))}

          {docLinks.length > 0 && (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <button
                    type="button"
                    className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground data-popup-open:text-foreground"
                  />
                }
              >
                {t("nav.docs")}
                <ChevronDown className="size-3.5" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="min-w-52">
                {docLinks.map((link) => (
                  <DropdownMenuItem
                    key={link.href}
                    render={<Link href={link.href} />}
                    className="px-3 py-2 text-[0.925rem] font-medium tracking-tight text-foreground/80 focus:text-foreground"
                  >
                    {link.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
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
                <Image
                  src="/logo/duvo-logo-dark.svg"
                  alt="DUVO"
                  width={110}
                  height={32}
                />
              </SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-1 px-4">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: index * 0.04 }}
                >
                  <SheetClose
                    render={
                      <Link
                        href={link.href}
                        className="border-b border-border py-3 text-base font-medium text-foreground"
                      />
                    }
                  >
                    {link.label}
                  </SheetClose>
                </motion.div>
              ))}

              {docLinks.length > 0 && (
                <>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25, delay: navLinks.length * 0.04 }}
                    className="pt-4 text-xs font-medium tracking-wider text-muted-foreground uppercase"
                  >
                    {t("nav.docs")}
                  </motion.p>
                  {docLinks.map((link, index) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.25,
                        delay: (navLinks.length + index) * 0.04,
                      }}
                    >
                      <SheetClose
                        render={
                          <Link
                            href={link.href}
                            className="border-b border-border py-3 text-sm text-muted-foreground"
                          />
                        }
                      >
                        {link.label}
                      </SheetClose>
                    </motion.div>
                  ))}
                </>
              )}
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
