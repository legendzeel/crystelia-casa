export type ProductCategory =
  | "wall-art"
  | "serving-trays"
  | "coasters"
  | "clocks"
  | "jewelry"
  | "nameplates"
  | "flower-preservation"
  | "home-decor";

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  category: ProductCategory;
  categoryLabel: string;
  images: ProductImage[];
  featured: boolean;
  editorsChoice: boolean;
  materials: string[];
  dimensions: string;
  weight: string;
  handmade: boolean;
  care: string[];
  availability: "in-stock" | "made-to-order" | "sold-out";
  leadTime?: string;
  story: string;
  tags: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
  rating: number;
  product: string;
}

export interface ProcessStep {
  id: number;
  title: string;
  subtitle: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface NavLink {
  href: string;
  label: string;
}

export interface CategoryItem {
  slug: ProductCategory;
  label: string;
  description: string;
  image: string;
}
