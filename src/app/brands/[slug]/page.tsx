import type { Metadata } from "next"
import { notFound } from "next/navigation"
import PageTransition from "@/components/page-transition"
import BrandHome from "@/components/brands/BrandHome"
import { getBrand, getBrandSlugs } from "@/lib/brands"

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getBrandSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  const brand = getBrand(slug)
  if (!brand) return { title: "Brand not found" }

  return {
    title: `${brand.name} | Zairo International`,
    description: brand.blurb,
  }
}

export default async function BrandPage({ params }: PageProps) {
  const { slug } = await params
  const brand = getBrand(slug)
  if (!brand) notFound()

  return (
    <PageTransition>
      <BrandHome brand={brand} />
    </PageTransition>
  )
}

export const dynamicParams = false
