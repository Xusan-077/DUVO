export interface Service {
  number: string
  tags: string[]
}

export const services: Service[] = [
  { number: "01", tags: ["Next.js", "SEO", "CMS"] },
  { number: "02", tags: ["NestJS", "Dashboards", "Auth"] },
  { number: "03", tags: ["Payments", "Inventory", "Storefront"] },
  { number: "04", tags: ["API", "Integrations", "Automation"] },
]
