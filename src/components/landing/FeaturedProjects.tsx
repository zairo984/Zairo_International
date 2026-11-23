"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import MorphGallery from "@/components/ui/morph-gallery";
import { brands } from "@/lib/brands";
import ScrollReveal from "./ScrollReveal";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export default function FeaturedProjects() {
  const [index, setIndex] = useState(0);
  const active = brands[index] ?? brands[0];

  const items = brands.map((brand) => ({
    src: brand.gallery[0]?.src ?? "",
    thumb: brand.gallery[0]?.thumb ?? brand.gallery[0]?.src,
    alt: brand.name,
  }));

  return (
    <ScrollReveal
      as="section"
      id="ventures"
      aria-labelledby="ventures-heading"
      className="band-dark band-dark-wash scroll-mt-28 px-4 py-16 text-white sm:px-6 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
          Ventures
        </p>
        <h2
          id="ventures-heading"
          className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl"
        >
          Brands with their own homes
        </h2>
        <p className="band-soft-copy mt-3 max-w-2xl text-base leading-7 text-pretty sm:text-lg sm:leading-8">
          Independent products under Zairo. Each has its own audience — open a
          brand home to explore the venture.
        </p>

        <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-navy-deep sm:mt-12 sm:rounded-3xl">
          <div className="relative aspect-[16/9] w-full bg-navy-deep">
            <MorphGallery
              items={items}
              height="100%"
              autoplay={0}
              arrows
              thumbnails={false}
              index={index}
              onIndexChange={setIndex}
              className="absolute inset-0 h-full w-full"
            />
          </div>

          <div className="border-t border-white/10 px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
            <div
              className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              role="tablist"
              aria-label="Brand ventures"
            >
              {brands.map((brand, i) => {
                const selected = i === index;
                return (
                  <button
                    key={brand.slug}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setIndex(i)}
                    className={
                      "cursor-pointer shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 " +
                      focusRing +
                      (selected
                        ? " border-primary bg-primary text-white"
                        : " border-white/15 bg-transparent text-white/70 hover:border-white/30 hover:text-white")
                    }
                  >
                    {brand.name}
                  </button>
                );
              })}
            </div>

            {active && (
              <div className="mt-5 flex flex-col gap-5 sm:mt-6 sm:flex-row sm:items-end sm:justify-between">
                <div className="min-w-0 max-w-2xl border-l-2 border-primary pl-4">
                  <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                    {active.category}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {active.name}
                  </h3>
                  <p className="band-soft-copy mt-2 text-sm leading-6 text-pretty sm:text-base sm:leading-7">
                    {active.blurb}
                  </p>
                </div>

                <Link
                  href={`/brands/${active.slug}`}
                  className={
                    "inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-[background-color,transform] duration-200 ease-motion hover:bg-[#b90012] active:scale-[0.98] " +
                    focusRing
                  }
                >
                  View brand home
                  <ArrowUpRight weight="bold" className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}
