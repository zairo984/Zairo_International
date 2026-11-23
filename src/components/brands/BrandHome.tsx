"use client"

import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "@phosphor-icons/react"
import MorphGallery from "@/components/ui/morph-gallery"
import type { Brand } from "@/lib/brands"

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

type BrandHomeProps = {
  brand: Brand
}

export default function BrandHome({ brand }: BrandHomeProps) {
  return (
    <main id="main-content" className="band-dark min-h-svh text-white">
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
        <Link
          href="/#ventures"
          className={
            "inline-flex cursor-pointer items-center gap-2 text-sm text-white/70 transition-colors duration-200 hover:text-white " +
            focusRing
          }
        >
          <ArrowLeft weight="bold" className="h-4 w-4" aria-hidden />
          All brands
        </Link>

        <p className="mt-8 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
          {brand.category}
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          {brand.name}
        </h1>
        <p className="band-soft-copy mt-4 max-w-2xl text-base leading-7 text-pretty sm:text-lg sm:leading-8">
          {brand.blurb}
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={brand.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={
              "inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-[background-color,transform] duration-200 ease-motion hover:bg-[#b90012] active:scale-[0.98] " +
              focusRing
            }
          >
            {brand.cta}
            <ArrowUpRight weight="bold" className="h-4 w-4" aria-hidden />
          </a>
          <Link
            href="/contact"
            className={
              "inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:border-white/40 hover:bg-white/5 " +
              focusRing
            }
          >
            Talk to Zairo
          </Link>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-navy-deep sm:mt-12 sm:rounded-3xl">
          <div className="relative aspect-[16/9] w-full">
            <MorphGallery
              items={brand.gallery}
              height="100%"
              autoplay={0}
              arrows={brand.gallery.length > 1}
              thumbnails={brand.gallery.length > 1}
              className="absolute inset-0 h-full w-full"
            />
          </div>
        </div>
      </section>
    </main>
  )
}
