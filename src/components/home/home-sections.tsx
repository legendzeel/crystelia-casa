"use client";

import { getFeaturedProducts, getEditorsChoice } from "@/lib/utils";
import { ProductCard } from "@/components/products/product-card";
import { SectionHeading } from "@/components/shared/reveal";
import { CATEGORIES, STATS, TESTIMONIALS, INSTAGRAM_IMAGES, SITE } from "@/data/site";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { EASE_LUXURY } from "@/lib/utils";
import { Star } from "lucide-react";

export function FeaturedCollection() {
  const products = getFeaturedProducts().slice(0, 4);
  return (
    <section id="featured" className="bg-white py-24 md:py-32">
      <div className="container-luxury">
        <SectionHeading
          eyebrow="Featured Collection"
          title="Pieces that command the room"
          subtitle="A curated selection of our most coveted works — luminous, singular, unforgettable."
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function EditorsChoice() {
  const products = getEditorsChoice().slice(0, 3);
  return (
    <section className="bg-warm-white py-24 md:py-32">
      <div className="container-luxury">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              align="left"
              eyebrow="Editor's Choice"
              title="Selected for exceptional craft"
              subtitle="Works that embody the soul of Crystelia — depth, light, and quiet drama."
              className="mb-0"
            />
          </div>
          <div className="grid gap-6 sm:grid-cols-3 lg:col-span-8">
            {products.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} large />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ArtCategories() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="container-luxury">
        <SectionHeading
          eyebrow="Categories"
          title="Explore the atelier"
          subtitle="From wall statements to wearable light — find the form that speaks to you."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat, i) => (
            <Reveal key={cat.slug} delay={i * 0.05}>
              <Link
                href={`/products?category=${cat.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden"
                data-cursor="button"
                data-cursor-label="Explore"
              >
                <Image
                  src={cat.image}
                  alt={cat.label}
                  fill
                  sizes="25vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-charcoal/30 transition group-hover:bg-charcoal/45" />
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <h3 className="font-heading text-3xl text-white">{cat.label}</h3>
                  <p className="mt-2 text-sm text-white/70 opacity-0 transition group-hover:opacity-100">
                    {cat.description}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function UniqueStory() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-24 text-white md:py-36">
      <div className="container-luxury relative z-10 grid items-center gap-16 lg:grid-cols-2">
        <Reveal>
          <p className="font-button mb-4 text-[0.65rem] text-gold">Why unique</p>
          <h2 className="font-heading text-4xl leading-tight md:text-5xl lg:text-6xl">
            Why every piece is unique
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-lg leading-relaxed text-white/70 md:text-xl">
            Resin remembers every gesture. Temperature, timing, and the hand of
            the maker leave an irreplaceable signature. No molds of expression —
            only one original, forever yours.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-8">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="font-heading text-4xl text-gold md:text-5xl">
                  <AnimatedCounter
                    value={s.value}
                    suffix={s.suffix}
                    decimals={"decimals" in s ? s.decimals : 0}
                  />
                </p>
                <p className="mt-2 font-button text-[0.6rem] text-white/50">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl"
      />
    </section>
  );
}

export function CraftsmanshipPreview() {
  const steps = [
    { n: "01", t: "Conceive" },
    { n: "02", t: "Compose" },
    { n: "03", t: "Pour" },
    { n: "04", t: "Polish" },
  ];
  return (
    <section className="bg-warm-white py-24 md:py-32">
      <div className="container-luxury">
        <SectionHeading
          eyebrow="Our Craftsmanship"
          title="Ten steps. Infinite patience."
          subtitle="From first sketch to final unboxing — a ritual of care."
        />
        <div className="relative">
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-gold/30 md:block" />
          <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.1} className="relative text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-white font-heading text-xl text-gold">
                  {s.n}
                </div>
                <h3 className="font-heading text-2xl text-charcoal">{s.t}</h3>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="mt-14 text-center">
          <Button asChild variant="outline" magnetic>
            <Link href="/process">Explore the full process</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function LuxuryGallery() {
  const images = [
    { src: INSTAGRAM_IMAGES[0], h: "tall" },
    { src: INSTAGRAM_IMAGES[1], h: "short" },
    { src: INSTAGRAM_IMAGES[2], h: "tall" },
    { src: INSTAGRAM_IMAGES[3], h: "short" },
    { src: INSTAGRAM_IMAGES[4], h: "tall" },
    { src: INSTAGRAM_IMAGES[5], h: "short" },
  ];
  return (
    <section id="gallery" className="bg-white py-24 md:py-32">
      <div className="container-luxury">
        <SectionHeading
          eyebrow="Gallery"
          title="An atelier in frames"
          subtitle="Asymmetrical compositions — the way art lives in space."
        />
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {images.map((img, i) => (
            <Reveal key={i} delay={i * 0.05} className="mb-4 break-inside-avoid">
              <div
                className={`relative overflow-hidden ${
                  img.h === "tall" ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={img.src}
                  alt={`Gallery artwork ${i + 1}`}
                  fill
                  sizes="33vw"
                  className="object-cover transition-transform duration-1000 hover:scale-105"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CustomerLove() {
  return (
    <section className="bg-warm-white py-24 md:py-32">
      <div className="container-luxury">
        <SectionHeading
          eyebrow="Customer Love"
          title="Whispers from collectors"
        />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.08}>
              <blockquote className="flex h-full flex-col border border-charcoal/5 bg-white p-8">
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-3.5 w-3.5 fill-gold text-gold" />
                  ))}
                </div>
                <p className="flex-1 font-heading text-xl leading-relaxed text-charcoal">
                  “{t.quote}”
                </p>
                <footer className="mt-8">
                  <p className="font-button text-[0.65rem] text-charcoal">
                    {t.name}
                  </p>
                  <p className="mt-1 text-sm text-soft-gray">
                    {t.location} · {t.product}
                  </p>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function InstagramGallery() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="container-luxury">
        <SectionHeading
          eyebrow="Instagram"
          title="@crysteliacasa"
          subtitle="Follow the daily ritual of making."
        />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-6">
          {INSTAGRAM_IMAGES.map((src, i) => (
            <a
              key={i}
              href={SITE.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden"
              data-cursor="button"
              data-cursor-label="IG"
            >
              <Image
                src={src}
                alt={`Instagram ${i + 1}`}
                fill
                sizes="16vw"
                className="object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gold/0 transition group-hover:bg-gold/20" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-28 md:py-40">
      <motion.div
        className="container-luxury relative z-10 text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: EASE_LUXURY }}
      >
        <p className="font-button mb-6 text-[0.65rem] text-gold">Begin</p>
        <h2 className="font-heading mx-auto max-w-3xl text-4xl text-white md:text-6xl lg:text-7xl">
          Bring art beyond ordinary into your home
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-white/60">
          Commission a custom piece or discover the collection — your next heirloom awaits.
        </p>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Button asChild variant="gold" size="lg" magnetic>
            <Link href="/products">Shop Collection</Link>
          </Button>
          <Button
            asChild
            size="lg"
            magnetic
            className="border border-white/20 bg-transparent text-white hover:bg-white hover:text-charcoal"
          >
            <Link href="/contact">Commission a Piece</Link>
          </Button>
        </div>
      </motion.div>
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl"
      />
    </section>
  );
}
