import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Product, ProductCategory } from "@/types";
import { PRODUCTS } from "@/data/site";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(amount: number, currency = "INR") {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  )
    .concat(
      PRODUCTS.filter(
        (p) => p.category !== product.category && p.id !== product.id
      )
    )
    .slice(0, limit);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.featured);
}

export function getEditorsChoice(): Product[] {
  return PRODUCTS.filter((p) => p.editorsChoice);
}

export function filterProducts(options: {
  category?: ProductCategory | "all";
  search?: string;
  sort?: "featured" | "price-asc" | "price-desc" | "name";
}): Product[] {
  let result = [...PRODUCTS];

  if (options.category && options.category !== "all") {
    result = result.filter((p) => p.category === options.category);
  }

  if (options.search?.trim()) {
    const q = options.search.toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.tags.some((t) => t.includes(q))
    );
  }

  switch (options.sort) {
    case "price-asc":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      result.sort((a, b) => b.price - a.price);
      break;
    case "name":
      result.sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      result.sort((a, b) => Number(b.featured) - Number(a.featured));
  }

  return result;
}

export const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;
export const EASE_APPLE = [0.25, 0.1, 0.25, 1] as const;
