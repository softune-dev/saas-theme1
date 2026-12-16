"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import type { ProductCategory } from "@/lib/theme-types";

interface CategoriesSectionProps {
  categoriesTitle: string;
  selectedCategoryIds: string[];
  excludedCategoryIds?: string[];
  categories: ProductCategory[];
}

export function CategoriesSection({
  categoriesTitle,
  selectedCategoryIds,
  excludedCategoryIds,
  categories: allCategories,
}: CategoriesSectionProps) {
  const [emblaRef] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: true,
  });

  // Opt-out model: every real category shows by default, including ones
  // added to the catalog after this section was last touched in the editor
  // — only excludedCategoryIds hides one. selectedCategoryIds is the older
  // opt-in list from before this existed; sites that never touched the new
  // field still resolve against it here so an already-published curated
  // list keeps rendering exactly as before.
  let categories: ProductCategory[];
  if (excludedCategoryIds) {
    categories = allCategories.filter((cat) => !excludedCategoryIds.includes(cat.id));
  } else if (selectedCategoryIds?.length > 0) {
    categories = allCategories.filter((cat) => selectedCategoryIds.includes(cat.id));
  } else {
    categories = allCategories;
  }

  const isSkeleton = categories.length === 0;

  return (
    <section className="mx-auto w-full max-w-[1600px] px-6 pb-1 pt-6 md:px-10 md:pb-4 md:pt-12">
      <div
        className="mb-4 flex items-end justify-between gap-4 md:mb-6"
      >
        <div>
          <h2
            style={{ fontFamily: '"Fraunces", Georgia, serif' }}
            className="font-display text-2xl leading-tight tracking-tight text-[var(--foreground)] sm:text-3xl md:text-4xl"
          >
            {(categoriesTitle ?? "").trim() || "Categories"}
          </h2>
        </div>

        <Link
          href="/categories"
          className="inline-block shrink-0 text-[11px] md:text-[12px] uppercase tracking-[0.2em] link-underline text-[var(--foreground)] mb-1"
        >
          View all
        </Link>
      </div>

      {/* Embla Slider Container (No borders) */}
      <div className="overflow-hidden -mx-6 px-6 md:-mx-10 md:px-10" ref={emblaRef}>
        <div className="flex w-full cursor-grab gap-4 active:cursor-grabbing md:gap-6">
          {isSkeleton
            ? Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="flex w-24 shrink-0 select-none flex-col items-center text-center sm:w-32 md:w-40"
                >
                  <div className="flex aspect-square w-full items-center justify-center border border-stone-300/80 bg-stone-200/90">
                    <Plus className="h-6 w-6 text-stone-500" strokeWidth={1.75} />
                  </div>
                  <span className="mt-3 font-display text-sm text-stone-500">
                    Add {i + 1}
                  </span>
                </div>
              ))
            : categories.map((cat) => (
                <Link
                  key={cat.id || cat.name}
                  href={`/shop?category=${cat.slug}`}
                  className="group flex w-24 shrink-0 flex-col items-center text-center sm:w-32 md:w-40"
                >
                  <span className="relative block aspect-square w-full overflow-hidden border hairline bg-stone-200">
                    {cat.image ? (
                      <Image
                        src={cat.image}
                        alt={cat.name}
                        fill
                        sizes="(max-width: 640px) 96px, (max-width: 768px) 128px, 160px"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : null}
                  </span>
                  <h3
                    style={{ fontFamily: '"Fraunces", Georgia, serif' }}
                    className="mt-3 font-display text-sm leading-snug text-[var(--foreground)] sm:text-base"
                  >
                    {cat.name}
                  </h3>
                </Link>
              ))}
        </div>
      </div>
    </section>
  );
}
