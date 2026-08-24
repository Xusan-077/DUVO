export interface Project {
  slug: string
  index: string
  name: string
  stack: string[]
  image: string
  liveUrl: string
}

export const projects: Project[] = [
  {
    slug: "edumrx",
    index: "01",
    name: "EduMRX",
    stack: ["Next.js", "NestJS", "PostgreSQL"],
    image: "/edumrx.uz-image.jpg",
    liveUrl: "https://edumrx.uz",
  },
  {
    slug: "diesel-parts",
    index: "02",
    name: "Diesel Parts",
    stack: ["Next.js", "NestJS", "Stripe"],
    image: "/diesel-parts.uz-image.jpg",
    liveUrl: "https://diesel-parts.uz",
  },
  {
    slug: "temir-qudrati",
    index: "03",
    name: "Temir Qudrati",
    stack: ["Next.js", "NestJS", "Admin Panel"],
    image: "/temir-qudrati.uz-image.jpg",
    liveUrl: "https://temir-qudrati.uz",
  },
  {
    slug: "avtovakum",
    index: "04",
    name: "Avtovakum",
    stack: ["Next.js", "NestJS", "PostgreSQL"],
    image: "/avtovakum.uz-image.jpg",
    liveUrl: "https://avtovakum.uz",
  },
]
