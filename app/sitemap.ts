import type { MetadataRoute } from "next"

import { projects } from "@/lib/data/projects"
import { locales } from "@/lib/i18n/settings"
import { SITE_URL } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const homeRoutes: MetadataRoute.Sitemap = locales.map((locale) => ({
    url: `${SITE_URL}/${locale}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 1,
  }))

  const projectRoutes: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    projects.map((project) => ({
      url: `${SITE_URL}/${locale}/work/${project.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    }))
  )

  const uzOnlyRoutes: MetadataRoute.Sitemap = ["shartnoma", "support"].map(
    (path) => ({
      url: `${SITE_URL}/uz/${path}`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    })
  )

  return [...homeRoutes, ...projectRoutes, ...uzOnlyRoutes]
}
