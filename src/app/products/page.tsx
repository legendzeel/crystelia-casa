import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductsCatalog } from "@/components/products/products-catalog";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse the Crystelia Casa collection — handmade resin wall art, trays, coasters, jewelry, and more.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="container-luxury flex min-h-[60vh] items-center justify-center pt-40">
          <div className="skeleton h-8 w-48 rounded" />
        </div>
      }
    >
      <ProductsCatalog />
    </Suspense>
  );
}
