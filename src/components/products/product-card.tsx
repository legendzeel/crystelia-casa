"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/types";
import { formatPrice, cn, EASE_LUXURY } from "@/lib/utils";

export function ProductCard({
  product,
  index = 0,
  className,
  large,
}: {
  product: Product;
  index?: number;
  className?: string;
  large?: boolean;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-5%" }}
      transition={{ duration: 0.8, delay: index * 0.08, ease: EASE_LUXURY }}
      className={cn("group relative", className)}
    >
      <Link href={`/products/${product.slug}`} data-cursor="button" data-cursor-label="View">
        <div
          className={cn(
            "relative overflow-hidden bg-warm-white",
            large ? "aspect-[4/5]" : "aspect-[3/4]"
          )}
        >
          <Image
            src={product.images[0].src}
            alt={product.images[0].alt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="absolute inset-0 flex items-end p-6 opacity-0 transition-all duration-500 group-hover:opacity-100">
            <span className="font-button text-[0.65rem] text-white">
              Discover
            </span>
          </div>
          {product.availability === "made-to-order" && (
            <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-button text-[0.55rem] text-charcoal backdrop-blur">
              Made to Order
            </span>
          )}
        </div>
        <div className="mt-5 space-y-1">
          <p className="font-button text-[0.6rem] text-gold">{product.categoryLabel}</p>
          <h3 className="font-heading text-2xl text-charcoal transition-colors group-hover:text-gold-dark">
            {product.name}
          </h3>
          <p className="text-sm text-soft-gray line-clamp-1">{product.tagline}</p>
          <p className="pt-1 text-charcoal">{formatPrice(product.price)}</p>
        </div>
      </Link>
    </motion.article>
  );
}
