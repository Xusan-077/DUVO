"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { motion, type Variants } from "motion/react"
import { useTranslation } from "react-i18next"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n/settings"

import { HeroShowcase } from "./hero-showcase"

const STAT_VALUES = ["04", "3", "Next.js / NestJS", "5M+ UZS"]
const STAT_KEYS = ["shipped", "categories", "stack", "starting"] as const

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
}

export function Hero() {
  const { t } = useTranslation()
  const params = useParams<{ locale?: string }>()
  const rawLocale = params.locale ?? ""
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale

  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-[-10%] h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute right-1/4 top-1/4 h-[420px] w-[420px] translate-x-1/2 rounded-full bg-accent-2/10 blur-[120px]" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 pt-40 pb-16 lg:grid-cols-2 lg:items-center lg:gap-16"
      >
        <div>
          <motion.div variants={item}>
            <Badge variant="secondary" className="mb-6 uppercase tracking-wide">
              {t("hero.badge")}
            </Badge>
          </motion.div>

          <motion.h1
            variants={item}
            className="max-w-3xl font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl"
          >
            {t("hero.titleLine")}{" "}
            <span className="text-muted-foreground">{t("hero.titleHighlight")}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-lg text-muted-foreground"
          >
            {t("hero.subtitle")}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Button size="lg" render={<Link href={`/${locale}#contact`} />}>
              {t("hero.ctaPrimary")}
            </Button>
            <Button
              size="lg"
              variant="outline"
              render={<Link href={`/${locale}#work`} />}
            >
              {t("hero.ctaSecondary")}
            </Button>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-20 grid grid-cols-2 gap-8 border-t border-border pt-8 sm:grid-cols-4"
          >
            {STAT_KEYS.map((key, i) => (
              <div key={key}>
                <p className="font-mono text-xl font-medium text-foreground sm:text-2xl">
                  {STAT_VALUES[i]}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t(`stats.${key}`)}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        <HeroShowcase />
      </motion.div>
    </section>
  )
}
