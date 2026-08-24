"use client"

import * as React from "react"
import { createInstance, type Resource } from "i18next"
import { I18nextProvider, initReactI18next } from "react-i18next"

import { getOptions, type Locale } from "@/lib/i18n/settings"

interface TranslationsProviderProps {
  children: React.ReactNode
  locale: Locale
  resources: Resource
}

export function TranslationsProvider({
  children,
  locale,
  resources,
}: TranslationsProviderProps) {
  const [i18n] = React.useState(() => {
    const instance = createInstance()
    instance.use(initReactI18next).init({
      ...getOptions(locale),
      resources,
    })
    return instance
  })

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
}
