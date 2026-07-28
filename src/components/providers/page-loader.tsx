"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE } from "@/data/site";

export function PageLoader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [show, setShow] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShow(false);
      setDone(true);
      return;
    }

    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 12 + 4;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setProgress(100);
        setTimeout(() => setDone(true), 400);
        setTimeout(() => setShow(false), 1100);
      } else {
        setProgress(Math.floor(current));
      }
    }, 80);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-white"
          exit={{ y: "-100%", transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <div className="relative mb-10">
              <motion.div
                className="font-heading text-4xl tracking-[0.2em] text-charcoal md:text-5xl"
                animate={done ? { scale: 1.05 } : {}}
              >
                <span className="text-shimmer">{SITE.name}</span>
              </motion.div>
              <motion.div
                className="absolute -bottom-4 left-0 h-px bg-gold origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: progress / 100 }}
                transition={{ duration: 0.2 }}
                style={{ width: "100%" }}
              />
            </div>

            <p className="font-button mb-8 text-[0.65rem] text-soft-gray">
              {SITE.tagline}
            </p>

            <div className="font-heading text-6xl tabular-nums text-gold/80 md:text-7xl">
              {String(progress).padStart(2, "0")}
              <span className="text-2xl text-gold-dark">%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
