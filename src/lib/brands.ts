import type { StaticImageData } from "next/image"
import type { MorphItem } from "@/components/ui/morph-gallery"
import vacationsaga from "@/images/ventures/vacationsaga.png"
import housingsaga from "@/images/ventures/housingsaga.png"
import silkenKnot from "@/images/ventures/silken_knot.png"
import techTunes from "@/images/ventures/tech-tunes.jpg"

export type Brand = {
  slug: string
  name: string
  category: string
  blurb: string
  cta: string
  liveUrl: string
  gallery: MorphItem[]
}

const slide = (img: StaticImageData, alt: string): MorphItem => ({
  src: img.src,
  thumb: img.src,
  alt,
})

export const brands: Brand[] = [
  {
    slug: "vacation-saga",
    name: "Vacation Saga",
    category: "Travel platform",
    blurb:
      "Holiday homes and monthly rentals — find verified stays abroad with secure payments and 24/7 support.",
    cta: "Open Vacation Saga",
    liveUrl: "https://www.vacationsaga.com/",
    gallery: [slide(vacationsaga, "Vacation Saga")],
  },
  {
    slug: "housing-saga",
    name: "Housing Saga",
    category: "Property platform",
    blurb:
      "Homes, offices, and rentals in Greece — discovery for buyers, investors, and Golden Visa journeys.",
    cta: "Open Housing Saga",
    liveUrl: "https://housingsaga.com/",
    gallery: [slide(housingsaga, "Housing Saga")],
  },
  {
    slug: "tech-tunes",
    name: "Tech Tunes",
    category: "Technology and marketing",
    blurb:
      "Product and growth studio for brands that need design, build, and digital marketing in one place.",
    cta: "Open Tech Tunes",
    liveUrl: "https://techtunes.ai/",
    gallery: [slide(techTunes, "Tech Tunes")],
  },
  {
    slug: "silken-knot",
    name: "Silken Knot",
    category: "Commerce brand",
    blurb:
      "Premium body care, bath, and wellness ecommerce — curated products with a polished retail experience.",
    cta: "Open Silken Knot",
    liveUrl: "https://www.silkenknot.com/",
    gallery: [slide(silkenKnot, "Silken Knot")],
  },
]

export function getBrand(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug)
}

export function getBrandSlugs(): string[] {
  return brands.map((b) => b.slug)
}
