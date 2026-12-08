"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { exploreTabs, PLACEHOLDER_IMAGE } from "@/data/content";
import { useItems } from "./ItemsProvider";
import { SectionTitle } from "./ui";
import { useReveal } from "./useReveal";
import WavyText from "./WavyText";
import "./collection.css";

export default function Collection() {
  const { items } = useItems();
  const grid = useReveal<HTMLDivElement>(0.15);
  return (
    <section className="container-x py-12">
      <SectionTitle title={<WavyText text="Shop by Category" />} subtitle="From one-piece kurtas to formal gowns, pick your style." />
      <div ref={grid} className="mx-auto grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-3 lg:max-w-none lg:grid-cols-6">
        {exploreTabs.map((t, i) => {
          const inCategory = items.filter((c) => c.category === t);
          const count = inCategory.length;
          // The first item of the category, as listed on the explore page, is its cover.
          const cover = inCategory[0]?.images[0] ?? PLACEHOLDER_IMAGE;
          return (
            <div key={t} className="category-item" style={{ "--delay": `${i * 100}ms` } as CSSProperties}>
              <Link href={`/explore?category=${encodeURIComponent(t)}`} className="category-card group">
                <div className="relative overflow-hidden rounded-[18px] bg-base">
                  <div className="category-photo relative aspect-[4/5] overflow-hidden bg-surface-strong">
                    {/* Framed low, because the model usually sits in the lower half of a photo. */}
                    <Image src={cover} alt="" fill sizes="(min-width: 1024px) 190px, (min-width: 640px) 220px, 50vw" className="object-cover object-[50%_80%] transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  {/* The name sits under the photo, so nothing covers the outfit. */}
                  <div className="flex items-center justify-between gap-2 bg-surface px-3 py-2.5 transition-colors duration-300 group-hover:bg-primary-soft">
                    <div className="min-w-0">
                      {/* Not "text-base": the theme's "base" colour would turn the name dark. */}
                      <h3 className="text-sm font-semibold leading-tight text-fg">{t}</h3>
                      <p className="mt-0.5 text-[10px] text-muted">{count} {count === 1 ? "item" : "items"}</p>
                    </div>
                    <span aria-hidden className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-sm text-accent transition duration-300 group-hover:translate-x-1 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-fg sm:flex">→</span>
                  </div>
                </div>
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}
