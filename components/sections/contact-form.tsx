"use client"

import * as React from "react"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { useTranslation } from "react-i18next"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const PROJECT_TYPE_VALUES = [
  { value: "web-platform", key: "webPlatform" },
  { value: "admin-tool", key: "adminTool" },
  { value: "ecommerce", key: "ecommerce" },
  { value: "custom", key: "custom" },
] as const

type ContactValues = {
  name: string
  email: string
  projectType: string
  message: string
}

export function ContactForm({ onSuccess }: { onSuccess?: () => void }) {
  const { t } = useTranslation()

  const contactSchema = React.useMemo(
    () =>
      z.object({
        name: z.string().min(2, t("contactForm.nameError")),
        email: z.string().email(t("contactForm.emailError")),
        projectType: z.string().min(1, t("contactForm.projectTypeError")),
        message: z.string().min(10, t("contactForm.messageError")),
      }),
    [t]
  )

  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", projectType: "", message: "" },
  })

  function onSubmit(values: ContactValues) {
    console.log(values)
    toast.success(t("contactForm.successToast"))
    form.reset()
    onSuccess?.()
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex flex-col gap-4"
    >
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="name">{t("contactForm.nameLabel")}</Label>
        <Input
          id="name"
          placeholder={t("contactForm.namePlaceholder")}
          {...form.register("name")}
        />
        {form.formState.errors.name && (
          <p className="text-xs text-destructive">
            {form.formState.errors.name.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="email">{t("contactForm.emailLabel")}</Label>
        <Input
          id="email"
          type="email"
          placeholder={t("contactForm.emailPlaceholder")}
          {...form.register("email")}
        />
        {form.formState.errors.email && (
          <p className="text-xs text-destructive">
            {form.formState.errors.email.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="projectType">{t("contactForm.projectTypeLabel")}</Label>
        <Controller
          control={form.control}
          name="projectType"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger id="projectType" className="w-full">
                <SelectValue placeholder={t("contactForm.projectTypePlaceholder")} />
              </SelectTrigger>
              <SelectContent>
                {PROJECT_TYPE_VALUES.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {t(`contactForm.projectTypes.${type.key}`)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {form.formState.errors.projectType && (
          <p className="text-xs text-destructive">
            {form.formState.errors.projectType.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="message">{t("contactForm.messageLabel")}</Label>
        <Textarea
          id="message"
          placeholder={t("contactForm.messagePlaceholder")}
          rows={4}
          {...form.register("message")}
        />
        {form.formState.errors.message && (
          <p className="text-xs text-destructive">
            {form.formState.errors.message.message}
          </p>
        )}
      </div>

      <Button type="submit" className="mt-2 w-full">
        {t("contactForm.submit")}
      </Button>
    </form>
  )
}
