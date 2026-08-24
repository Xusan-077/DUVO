"use client"

import * as React from "react"
import { usePathname, useRouter } from "next/navigation"

import { cn } from "@/lib/utils"
import { cookieName, locales, type Locale } from "@/lib/i18n/settings"

function replaceLocaleInPath(pathname: string, nextLocale: Locale) {
  const segments = pathname.split("/")
  segments[1] = nextLocale
  return segments.join("/") || `/${nextLocale}`
}

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname()
  const router = useRouter()

  function onSelect(nextLocale: Locale) {
    if (nextLocale === locale) return
    document.cookie = `${cookieName}=${nextLocale}; path=/; max-age=${60 * 60 * 24 * 365}`
    router.push(replaceLocaleInPath(pathname, nextLocale))
  }

  return (
    <div className="flex items-center divide-x divide-border border border-border font-mono text-xs">
      {locales.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => onSelect(code)}
          aria-current={code === locale}
          className={cn(
            "px-2.5 py-1.5 uppercase tracking-widest transition-colors",
            code === locale
              ? "bg-foreground text-background"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {code}
        </button>
      ))}
    </div>
  )
}
