"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Maximize2,
  X,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from "lucide-react";
import type { Product } from "@/types";
import { cn, EASE_LUXURY } from "@/lib/utils";

interface ProductGalleryProps {
  product: Product;
}

export function ProductGallery({ product }: ProductGalleryProps) {
  const images = product.images;
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [lens, setLens] = useState(false);
  const [lensPos, setLensPos] = useState({ x: 50, y: 50 });
  const [compare, setCompare] = useState(50);
  const [showCompare, setShowCompare] = useState(false);
  const [rotation, setRotation] = useState(0);
  const mainRef = useRef<HTMLDivElement>(null);

  const next = useCallback(
    () => setActive((i) => (i + 1) % images.length),
    [images.length]
  );
  const prev = useCallback(
    () => setActive((i) => (i - 1 + images.length) % images.length),
    [images.length]
  );

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, next, prev]);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!mainRef.current || !lens) return;
    const rect = mainRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setLensPos({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
    });
  };

  const hasCompare = images.length >= 2;
  const compareSrc = useMemo(
    () => (hasCompare ? images[1].src : images[0].src),
    [hasCompare, images]
  );

  return (
    <div className="relative">
      <div
        ref={mainRef}
        className="relative aspect-[4/5] overflow-hidden bg-warm-white lg:sticky lg:top-28"
        onMouseMove={onMouseMove}
        onMouseEnter={() => setLens(true)}
        onMouseLeave={() => setLens(false)}
      >
        {showCompare && hasCompare ? (
          <div className="relative h-full w-full select-none">
            <Image
              src={compareSrc}
              alt="Compare B"
              fill
              className="object-cover"
              sizes="50vw"
              priority
            />
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${compare}%` }}
            >
              <div className="relative h-full" style={{ width: `${10000 / compare}%` }}>
                <Image
                  src={images[0].src}
                  alt="Compare A"
                  fill
                  className="object-cover"
                  sizes="50vw"
                />
              </div>
            </div>
            <input
              type="range"
              min={5}
              max={95}
              value={compare}
              onChange={(e) => setCompare(Number(e.target.value))}
              className="absolute inset-x-4 bottom-6 z-10 w-[calc(100%-2rem)] accent-gold"
              aria-label="Compare images"
            />
            <div
              className="pointer-events-none absolute inset-y-0 w-0.5 bg-gold"
              style={{ left: `${compare}%` }}
            />
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, rotateY: rotation }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE_LUXURY }}
              className="absolute inset-0"
              style={{ transformStyle: "preserve-3d" }}
            >
              <Image
                src={images[active].src}
                alt={images[active].alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        )}

        {lens && !showCompare && (
          <div
            className="pointer-events-none absolute z-20 hidden h-40 w-40 overflow-hidden rounded-full border-2 border-gold/60 shadow-2xl md:block"
            style={{
              left: `calc(${lensPos.x}% - 5rem)`,
              top: `calc(${lensPos.y}% - 5rem)`,
              backgroundImage: `url(${images[active].src})`,
              backgroundSize: "250%",
              backgroundPosition: `${lensPos.x}% ${lensPos.y}%`,
            }}
            aria-hidden
          />
        )}

        <div className="absolute right-4 top-4 z-10 flex flex-col gap-2">
          <button
            type="button"
            aria-label="Fullscreen"
            onClick={() => setLightbox(true)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-charcoal shadow backdrop-blur transition hover:bg-gold"
          >
            <Maximize2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Toggle zoom lens"
            onClick={() => setLens((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-charcoal shadow backdrop-blur transition hover:bg-gold"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          {hasCompare && (
            <button
              type="button"
              aria-label="Compare images"
              onClick={() => setShowCompare((v) => !v)}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-charcoal shadow backdrop-blur transition hover:bg-gold",
                showCompare && "bg-gold"
              )}
            >
              <span className="font-button text-[0.5rem]">A/B</span>
            </button>
          )}
          <button
            type="button"
            aria-label="Rotate view"
            onClick={() => setRotation((r) => r + 90)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-charcoal shadow backdrop-blur transition hover:bg-gold"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => {
              setActive(i);
              setShowCompare(false);
            }}
            className={cn(
              "relative h-20 w-16 shrink-0 overflow-hidden border-2 transition",
              active === i && !showCompare
                ? "border-gold"
                : "border-transparent opacity-70 hover:opacity-100"
            )}
            aria-label={`View image ${i + 1}`}
          >
            <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="64px" />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-charcoal/95"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal
            aria-label="Fullscreen gallery"
          >
            <button
              type="button"
              className="absolute right-6 top-6 text-white"
              onClick={() => setLightbox(false)}
              aria-label="Close"
            >
              <X className="h-7 w-7" />
            </button>
            <button
              type="button"
              className="absolute left-4 text-white md:left-8"
              onClick={prev}
              aria-label="Previous"
            >
              <ChevronLeft className="h-10 w-10" />
            </button>
            <div className="relative h-[80vh] w-[90vw] max-w-5xl">
              <Image
                src={images[active].src}
                alt={images[active].alt}
                fill
                className="object-contain"
                sizes="90vw"
              />
            </div>
            <button
              type="button"
              className="absolute right-4 text-white md:right-8"
              onClick={next}
              aria-label="Next"
            >
              <ChevronRight className="h-10 w-10" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
