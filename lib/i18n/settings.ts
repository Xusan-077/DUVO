export const locales = ["uz", "ru", "en"] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = "uz"

export const cookieName = "NEXT_LOCALE"

export const namespaces: string[] = ["common"]

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}

export function getOptions(locale: Locale = defaultLocale, ns: string | string[] = namespaces) {
  return {
    supportedLngs: locales,
    fallbackLng: defaultLocale,
    lng: locale,
    fallbackNS: namespaces[0],
    defaultNS: namespaces[0],
    ns,
  }
}
