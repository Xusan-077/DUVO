"use client"

import * as React from "react"
import { useTranslation } from "react-i18next"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ContactForm } from "@/components/sections/contact-form"

export function Cta() {
  const { t } = useTranslation()
  const [open, setOpen] = React.useState(false)

  return (
    <section id="contact" className="relative scroll-mt-16 overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[420px] w-[600px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute left-1/2 top-16 h-[320px] w-[420px] -translate-x-1/2 rounded-full bg-accent-2/10 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl">
          {t("cta.title")}
          <br />
          <span className="text-primary">{t("cta.titleHighlight")}</span>
        </h2>

        <p className="mx-auto mt-6 max-w-lg text-lg text-muted-foreground">
          {t("cta.subtitle")}
        </p>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger render={<Button size="lg" className="mt-8" />}>
            {t("cta.button")}
          </DialogTrigger>
          <DialogContent className="rounded-none sm:max-w-md">
            <DialogHeader>
              <DialogTitle>{t("cta.dialogTitle")}</DialogTitle>
              <DialogDescription>
                {t("cta.dialogDescription")}
              </DialogDescription>
            </DialogHeader>
            <ContactForm onSuccess={() => setOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}
