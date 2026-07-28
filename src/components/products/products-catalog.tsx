"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { CATEGORIES } from "@/data/site";
import type { ProductCategory } from "@/types";
import { filterProducts, EASE_LUXURY } from "@/lib/utils";
import { ProductCard } from "@/components/products/product-card";
import { SectionHeading } from "@/components/shared/reveal";

const PAGE_SIZE = 6;

export function ProductsCatalog() {
  const searchParams = useSearchParams();
  const initialCategory = (searchParams.get("category") as ProductCategory | null) || "all";

  const [category, setCategory] = useState<ProductCategory | "all">(
    initialCategory === "all" || CATEGORIES.some((c) => c.slug === initialCategory)
      ? initialCategory
      : "all"
  );
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"featured" | "price-asc" | "price-desc" | "name">(
    "featured"
  );
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const cat = searchParams.get("category") as ProductCategory | null;
    if (cat && CATEGORIES.some((c) => c.slug === cat)) {
      setCategory(cat);
    }
  }, [searchParams]);

  const filtered = useMemo(
    () => filterProducts({ category, search, sort }),
    [category, search, sort]
  );

  const shown = filtered.slice(0, visible);

  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [category, search, sort]);

  return (
    <div className="container-luxury pb-24 pt-32 md:pb-32 md:pt-40">
      <SectionHeading
        eyebrow="Collection"
        title="The Gallery"
        subtitle="Editorial showcase of handmade resin art — filter, explore, fall in love."
      />

      <div className="mb-12 flex flex-col gap-6 border-b border-charcoal/5 pb-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <FilterChip
            active={category === "all"}
            onClick={() => setCategory("all")}
            label="All"
          />
          {CATEGORIES.map((c) => (
            <FilterChip
              key={c.slug}
              active={category === c.slug}
              onClick={() => setCategory(c.slug)}
              label={c.label}
            />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex items-center">
            <button
              type="button"
              aria-label="Search"
              onClick={() => setSearchOpen((v) => !v)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/10"
            >
              <Search className="h-4 w-4" />
            </button>
            <AnimatePresence>
              {searchOpen && (
                <motion.input
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 200, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE_LUXURY }}
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search art..."
                  className="ml-2 h-11 border-b border-charcoal/20 bg-transparent px-2 text-sm outline-none"
                  autoFocus
                />
              )}
            </AnimatePresence>
          </div>

          <label className="flex items-center gap-2 text-sm text-soft-gray">
            <SlidersHorizontal className="h-4 w-4" />
            <select
              value={sort}
              onChange={(e) =>
                setSort(e.target.value as typeof sort)
              }
              className="h-11 border border-charcoal/10 bg-white px-3 text-sm outline-none focus:border-gold"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price · Low to High</option>
              <option value="price-desc">Price · High to Low</option>
              <option value="name">Name</option>
            </select>
          </label>
        </div>
      </div>

      <p className="mb-8 font-button text-[0.6rem] text-soft-gray">
        {filtered.length} piece{filtered.length !== 1 ? "s" : ""}
      </p>

      <AnimatePresence mode="popLayout">
        {shown.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-32 text-center"
          >
            <p className="font-heading text-3xl text-charcoal">Nothing found</p>
            <p className="mt-3 text-soft-gray">
              Try another category or clear your search.
            </p>
          </motion.div>
        ) : (
          <motion.div
            layout
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {shown.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i % 6} large />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {visible < filtered.length && (
        <div className="mt-16 text-center">
          <button
            type="button"
            onClick={() => setVisible((v) => v + PAGE_SIZE)}
            className="font-button border border-charcoal/15 px-10 py-4 text-[0.7rem] transition hover:border-gold hover:text-gold-dark"
          >
            Load more
          </button>
        </div>
      )}
    </div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`font-button rounded-full px-4 py-2 text-[0.6rem] transition ${
        active
          ? "bg-charcoal text-white"
          : "bg-light-gray text-soft-gray hover:bg-charcoal/10"
      }`}
    >
      {label}
    </button>
  );
}
