import { NextResponse, type NextRequest } from "next/server"

import { cookieName, defaultLocale, isLocale, locales } from "@/lib/i18n/settings"

function detectLocale(request: NextRequest): string {
  const cookieLocale = request.cookies.get(cookieName)?.value
  if (cookieLocale && isLocale(cookieLocale)) {
    return cookieLocale
  }

  const acceptLanguage = request.headers.get("accept-language")
  if (acceptLanguage) {
    const preferred = acceptLanguage
      .split(",")
      .map((part) => part.split(";")[0].trim().split("-")[0].toLowerCase())

    for (const lang of preferred) {
      if (isLocale(lang)) {
        return lang
      }
    }
  }

  return defaultLocale
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  const pathnameHasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  )

  if (pathnameHasLocale) {
    return NextResponse.next()
  }

  const locale = detectLocale(request)
  const redirectUrl = new URL(
    `/${locale}${pathname === "/" ? "" : pathname}${request.nextUrl.search}`,
    request.url
  )

  const response = NextResponse.redirect(redirectUrl)
  response.cookies.set(cookieName, locale, { path: "/", maxAge: 60 * 60 * 24 * 365 })
  return response
}

export const config = {
  matcher: [
    "/((?!_next|api|favicon.ico|robots.txt|sitemap.xml|opengraph-image|site.webmanifest|.*\\.(?:png|jpg|jpeg|gif|svg|webp|ico|css|js|webmanifest)$).*)",
  ],
}
