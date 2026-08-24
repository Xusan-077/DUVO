"use client"

import { Check, Users } from "lucide-react"
import { motion } from "motion/react"
import { useTranslation } from "react-i18next"

const SIDEBAR_ROWS = 6

export function HeroShowcase() {
  const { t } = useTranslation()

  return (
    <div className="relative hidden lg:block">
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-3xl"
        animate={{ scale: [1, 1.08, 1], opacity: [0.15, 0.22, 0.15] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="mx-auto max-w-md"
        style={{ perspective: 1200 }}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <motion.div
          className="overflow-hidden rounded-2xl border border-black/5 bg-card shadow-[0_40px_80px_-20px_rgba(30,40,120,0.25)]"
          initial={{ rotateY: -8, rotateX: 4 }}
          whileHover={{ rotateY: 0, rotateX: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center gap-2 border-b border-border bg-muted/60 px-4 py-3">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
            </div>
            <div className="ml-2 flex-1 truncate rounded-md bg-background px-3 py-1 text-xs text-muted-foreground">
              {t("hero.showcase.url")}
            </div>
          </div>

          {/*
            Placeholder dashboard skeleton. Once the real screenshot exists at
            public/mockups/preview.png, replace this block with:
            <Image src="/mockups/preview.png" alt="" fill className="object-cover" />
          */}
          <div className="grid aspect-[16/10] grid-cols-[64px_1fr] gap-3 bg-background p-4">
            <div className="flex flex-col gap-2 rounded-lg bg-muted/50 p-2">
              {Array.from({ length: SIDEBAR_ROWS }).map((_, i) => (
                <div
                  key={i}
                  className="h-3 rounded bg-foreground/10"
                  style={{ opacity: i === 1 ? 1 : 0.6 }}
                />
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <div className="h-7 w-2/3 rounded-md bg-muted/50" />
              <div className="grid grid-cols-3 gap-3">
                <div className="h-16 rounded-lg bg-secondary/70" />
                <div className="h-16 rounded-lg bg-accent-2-soft" />
                <div className="h-16 rounded-lg bg-secondary/70" />
              </div>
              <div className="flex-1 rounded-lg bg-muted/40" />
            </div>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute -left-6 top-6 z-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
      >
        <motion.div
          className="flex items-center gap-2 rounded-xl border border-border/60 bg-background/70 px-3 py-2 shadow-lg backdrop-blur-md"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        >
          <Check className="h-4 w-4 shrink-0 text-primary" />
          <span className="whitespace-nowrap text-xs font-medium text-foreground">
            {t("hero.showcase.techBadge")}
          </span>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute -bottom-6 right-8 z-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.65, ease: "easeOut" }}
      >
        <motion.div
          className="flex items-center gap-2 rounded-xl border border-border/60 bg-background/70 px-3 py-2 shadow-lg backdrop-blur-md"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 2.1 }}
        >
          <Users className="h-4 w-4 shrink-0 text-primary" />
          <span className="whitespace-nowrap text-xs font-medium text-foreground">
            {t("hero.showcase.statValue")}{" "}
            <span className="text-muted-foreground">{t("hero.showcase.statLabel")}</span>
          </span>
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-2 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-2" />
          </span>
        </motion.div>
      </motion.div>
    </div>
  )
}
