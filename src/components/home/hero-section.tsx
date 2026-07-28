"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GoldParticles } from "@/components/shared/gold-particles";
import { TextSplit } from "@/components/shared/reveal";
import { SITE } from "@/data/site";
import { EASE_LUXURY } from "@/lib/utils";

const HeroSculpture = dynamic(
  () =>
    import("@/components/3d/hero-sculpture").then((m) => m.HeroSculpture),
  { ssr: false, loading: () => <div className="absolute inset-0 bg-warm-white/50" /> }
);

export function HeroSection() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-white noise">
      <GoldParticles count={50} />
      <HeroSculpture />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-white/80" />

      <div className="container-luxury relative z-10 grid w-full items-center gap-10 py-32 lg:grid-cols-2">
        <div className="pointer-events-auto max-w-xl">
          <motion.p
            className="font-button mb-6 text-[0.7rem] text-gold"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: EASE_LUXURY }}
          >
            {SITE.tagline}
          </motion.p>

          <TextSplit
            text={SITE.name}
            className="font-heading text-5xl leading-[0.95] tracking-[-0.03em] text-charcoal sm:text-6xl md:text-7xl lg:text-8xl"
          />

          <motion.p
            className="mt-8 max-w-md text-base leading-relaxed text-soft-gray md:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8, ease: EASE_LUXURY }}
          >
            Handmade resin sculptures and objects — each pour unique, each piece
            a quiet masterpiece for the modern home.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8, ease: EASE_LUXURY }}
          >
            <Button asChild variant="gold" size="lg" magnetic className="group">
              <Link href="/products">Shop Collection</Link>
            </Button>
            <Button asChild variant="outline" size="lg" magnetic>
              <Link href="/#gallery">Explore Gallery</Link>
            </Button>
          </motion.div>
        </div>

        <div className="hidden h-[50vh] lg:block" aria-hidden />
      </div>

      <motion.a
        href="#featured"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-soft-gray"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        aria-label="Scroll to explore"
      >
        <span className="font-button text-[0.55rem]">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ChevronDown className="h-4 w-4 text-gold" />
        </motion.span>
      </motion.a>
    </section>
  );
}
