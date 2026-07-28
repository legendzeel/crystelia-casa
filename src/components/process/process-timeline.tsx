"use client";

import { useEffect, useRef } from "react";
import { PROCESS_STEPS } from "@/data/site";
import { Reveal } from "@/components/shared/reveal";
import { GoldParticles } from "@/components/shared/gold-particles";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !containerRef.current) return;

    let ctx: { revert: () => void } | null = null;

    async function init() {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      if (!containerRef.current) return;

      ctx = gsap.context(() => {
        const line = containerRef.current?.querySelector(".process-line-fill");
        if (line) {
          gsap.fromTo(
            line,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top 30%",
                end: "bottom 70%",
                scrub: true,
              },
            }
          );
        }

        gsap.utils.toArray<HTMLElement>(".process-step").forEach((step) => {
          gsap.fromTo(
            step,
            { opacity: 0.35, x: 40 },
            {
              opacity: 1,
              x: 0,
              duration: 0.8,
              scrollTrigger: {
                trigger: step,
                start: "top 75%",
                toggleActions: "play none none reverse",
              },
            }
          );
        });
      }, containerRef);
    }

    init();
    return () => ctx?.revert();
  }, []);

  return (
    <div className="pb-24 pt-32 md:pb-32 md:pt-40">
      <div className="relative overflow-hidden bg-warm-white py-24 md:py-32">
        <GoldParticles count={30} />
        <div className="container-luxury relative z-10 text-center">
          <Reveal>
            <p className="font-button mb-4 text-[0.65rem] text-gold">
              The Process
            </p>
            <h1 className="font-heading text-5xl text-charcoal md:text-7xl">
              Ten steps to forever
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-soft-gray md:text-lg">
              A scroll through our ritual — from first spark of concept to the
              moment art arrives at your door.
            </p>
          </Reveal>
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-1/2 h-32 w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/20 to-transparent blur-2xl"
        />
      </div>

      <div
        ref={containerRef}
        className="container-luxury relative py-24 md:py-32"
      >
        <div className="absolute bottom-0 left-8 top-0 w-px bg-charcoal/10 md:left-1/2 md:-translate-x-1/2">
          <div className="process-line-fill absolute inset-0 origin-top bg-gold" />
        </div>

        <div className="space-y-28 md:space-y-40">
          {PROCESS_STEPS.map((step, i) => {
            const left = i % 2 === 0;
            return (
              <article
                key={step.id}
                className={`process-step relative grid gap-8 md:grid-cols-2 md:gap-16 ${
                  left ? "" : "md:[&>*:first-child]:order-2"
                }`}
              >
                <div
                  className={`${
                    left ? "md:pr-16 md:text-right" : "md:pl-16"
                  } pl-16 md:pl-0`}
                >
                  <span className="font-heading text-6xl text-gold/30 md:text-8xl">
                    {String(step.id).padStart(2, "0")}
                  </span>
                  <p className="font-button mt-2 text-[0.65rem] text-gold">
                    {step.subtitle}
                  </p>
                  <h2 className="mt-2 font-heading text-4xl text-charcoal md:text-5xl">
                    {step.title}
                  </h2>
                  <p className="mt-5 leading-relaxed text-soft-gray md:text-lg">
                    {step.description}
                  </p>
                </div>

                <div className="relative pl-16 md:pl-0">
                  <div
                    className={`relative mx-auto aspect-square max-w-sm overflow-hidden rounded-full ${
                      left ? "md:ml-16" : "md:mr-16 md:ml-auto"
                    }`}
                  >
                    <DropletVisual index={i} />
                  </div>
                  <div className="absolute left-[1.65rem] top-1/2 z-10 h-4 w-4 -translate-y-1/2 rounded-full border-2 border-gold bg-white md:left-1/2 md:-translate-x-1/2" />
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="container-luxury pb-16 text-center">
        <Reveal>
          <h2 className="font-heading text-4xl text-charcoal md:text-5xl">
            Ready to begin your piece?
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button asChild variant="gold" size="lg" magnetic>
              <Link href="/contact">Start a Commission</Link>
            </Button>
            <Button asChild variant="outline" size="lg" magnetic>
              <Link href="/products">Browse Collection</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

function DropletVisual({ index }: { index: number }) {
  const hues = [
    "from-[#C8A24D]/40 to-[#E5C97A]/10",
    "from-[#1A1A1A]/30 to-[#C8A24D]/20",
    "from-[#9B7A2E]/40 to-white",
    "from-[#E5C97A]/50 to-[#FAF9F6]",
    "from-[#C8A24D]/30 to-[#1A1A1A]/10",
  ];
  const hue = hues[index % hues.length];

  return (
    <div
      className={`absolute inset-0 bg-gradient-to-br ${hue} animate-float`}
      style={{ animationDelay: `${index * 0.2}s` }}
    >
      <div className="absolute left-1/2 top-1/3 h-24 w-16 -translate-x-1/2 rounded-[50%_50%_50%_50%/60%_60%_40%_40%] bg-gradient-to-b from-gold-light/80 to-gold/60 blur-[1px]" />
      <div className="absolute bottom-1/4 left-1/3 h-8 w-8 rounded-full bg-gold/40 blur-md" />
      <div className="absolute right-1/4 top-1/2 h-4 w-4 rounded-full bg-white/60" />
    </div>
  );
}
