"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronRight, Shield, Sparkles, Truck } from "lucide-react";
import type { Product } from "@/types";
import { formatPrice, getRelatedProducts } from "@/lib/utils";
import { ProductGallery } from "@/components/products/product-gallery";
import { ProductCard } from "@/components/products/product-card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";

export function ProductDetail({ product }: { product: Product }) {
  const related = getRelatedProducts(product);
  const [qty, setQty] = useState(1);

  return (
    <div className="pb-24 pt-28 md:pb-32 md:pt-36">
      <div className="container-luxury">
        <nav
          aria-label="Breadcrumb"
          className="mb-10 flex flex-wrap items-center gap-2 text-sm text-soft-gray"
        >
          <Link href="/" className="hover:text-gold">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/products" className="hover:text-gold">
            Products
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link
            href={`/products?category=${product.category}`}
            className="hover:text-gold"
          >
            {product.categoryLabel}
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-charcoal">{product.name}</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <ProductGallery product={product} />
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="font-button text-[0.65rem] text-gold">
                {product.categoryLabel}
              </p>
              <h1 className="mt-3 font-heading text-4xl text-charcoal md:text-5xl">
                {product.name}
              </h1>
              <p className="mt-3 text-soft-gray">{product.tagline}</p>

              <div className="mt-6 flex items-baseline gap-3">
                <span className="font-heading text-3xl text-charcoal">
                  {formatPrice(product.price)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-soft-gray line-through">
                    {formatPrice(product.compareAtPrice)}
                  </span>
                )}
              </div>

              <p className="mt-2 text-sm text-soft-gray">
                {product.availability === "in-stock" &&
                  "In stock — ships in 3–5 days"}
                {product.availability === "made-to-order" &&
                  `Made to order · ${product.leadTime || "2–4 weeks"}`}
                {product.availability === "sold-out" && "Currently sold out"}
              </p>

              <p className="mt-8 leading-relaxed text-soft-gray">
                {product.description}
              </p>

              <div className="mt-8 flex items-center gap-4">
                <div className="flex h-12 items-center border border-charcoal/10">
                  <button
                    type="button"
                    className="px-4 text-lg"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="w-8 text-center tabular-nums">{qty}</span>
                  <button
                    type="button"
                    className="px-4 text-lg"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <Button
                  variant="gold"
                  size="lg"
                  magnetic
                  className="flex-1"
                  disabled={product.availability === "sold-out"}
                >
                  {product.availability === "sold-out"
                    ? "Sold Out"
                    : "Add to Collection"}
                </Button>
              </div>

              <Button variant="outline" className="mt-3 w-full" magnetic>
                Enquire / Commission Similar
              </Button>

              <ul className="mt-10 space-y-4 border-t border-charcoal/5 pt-8">
                <li className="flex gap-3 text-sm text-soft-gray">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  100% handmade — one of a kind
                </li>
                <li className="flex gap-3 text-sm text-soft-gray">
                  <Shield className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  Certificate of authenticity included
                </li>
                <li className="flex gap-3 text-sm text-soft-gray">
                  <Truck className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  Insured art-grade shipping worldwide
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-24 grid gap-12 border-t border-charcoal/5 pt-16 md:grid-cols-2 lg:grid-cols-4">
          <SpecBlock title="Dimensions" body={product.dimensions} />
          <SpecBlock title="Weight" body={product.weight} />
          <SpecBlock title="Materials" body={product.materials.join(" · ")} />
          <SpecBlock
            title="Handmade"
            body={product.handmade ? "Yes — entirely by hand" : "No"}
          />
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-heading text-3xl text-charcoal">The Story</h2>
            <p className="mt-4 leading-relaxed text-soft-gray">{product.story}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-heading text-3xl text-charcoal">Care</h2>
            <ul className="mt-4 space-y-2">
              {product.care.map((c) => (
                <li key={c} className="flex gap-3 text-soft-gray">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {related.length > 0 && (
          <div className="mt-28">
            <h2 className="font-heading mb-12 text-center text-4xl text-charcoal">
              You may also love
            </h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-charcoal/5 bg-white/95 p-4 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-heading text-lg">{formatPrice(product.price)}</p>
            <p className="text-xs text-soft-gray">{product.name}</p>
          </div>
          <Button variant="gold" size="sm" magnetic>
            Add
          </Button>
        </div>
      </div>
    </div>
  );
}

function SpecBlock({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <p className="font-button text-[0.6rem] text-gold">{title}</p>
      <p className="mt-2 text-charcoal">{body}</p>
    </div>
  );
}
