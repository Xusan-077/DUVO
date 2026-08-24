import { createInstance, type Resource } from "i18next"
import resourcesToBackend from "i18next-resources-to-backend"
import { initReactI18next } from "react-i18next/initReactI18next"

import { getOptions, namespaces, type Locale } from "@/lib/i18n/settings"

export async function initTranslations(
  locale: Locale,
  ns: string | string[] = namespaces
) {
  const i18nInstance = createInstance()

  await i18nInstance
    .use(initReactI18next)
    .use(
      resourcesToBackend(
        (language: string, namespace: string) =>
          import(`../../public/locales/${language}/${namespace}.json`)
      )
    )
    .init(getOptions(locale, ns))

  return {
    i18n: i18nInstance,
    t: i18nInstance.getFixedT(locale, Array.isArray(ns) ? ns[0] : ns),
    resources: i18nInstance.services.resourceStore.data as Resource,
  }
}
