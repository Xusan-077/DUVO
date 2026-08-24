"use client"

import * as React from "react"
import { usePathname, useRouter } from "next/navigation"
import { Globe } from "lucide-react"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cookieName, locales, type Locale } from "@/lib/i18n/settings"

const languageNames: Record<Locale, string> = {
  uz: "O'zbekcha",
  ru: "Русский",
  en: "English",
}

function replaceLocaleInPath(pathname: string, nextLocale: Locale) {
  const segments = pathname.split("/")
  segments[1] = nextLocale
  return segments.join("/") || `/${nextLocale}`
}

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname()
  const router = useRouter()

  function onValueChange(nextLocale: Locale | null) {
    if (!nextLocale || nextLocale === locale) return
    document.cookie = `${cookieName}=${nextLocale}; path=/; max-age=${60 * 60 * 24 * 365}`
    router.push(replaceLocaleInPath(pathname, nextLocale))
  }

  return (
    <Select value={locale} onValueChange={onValueChange}>
      <SelectTrigger
        size="sm"
        className="gap-1.5 font-mono text-xs uppercase"
        aria-label="Language"
      >
        <Globe className="size-3.5 text-muted-foreground" />
        <SelectValue>{locale}</SelectValue>
      </SelectTrigger>
      <SelectContent align="end" alignItemWithTrigger={false}>
        {locales.map((code) => (
          <SelectItem key={code} value={code} className="font-mono text-xs">
            <span className="uppercase">{code}</span>
            <span className="text-muted-foreground">{languageNames[code]}</span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
