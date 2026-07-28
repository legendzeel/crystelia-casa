"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/site";
import { cn, EASE_LUXURY } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        className={cn(
          "fixed left-1/2 top-4 z-50 -translate-x-1/2 transition-all duration-500",
          scrolled ? "w-[min(96%,920px)]" : "w-[min(96%,1100px)]"
        )}
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8, ease: EASE_LUXURY }}
      >
        <nav
          className={cn(
            "glass flex items-center justify-between rounded-full px-5 py-3 shadow-[0_8px_40px_rgba(26,26,26,0.06)] transition-all duration-500 md:px-8",
            scrolled && "py-2 shadow-[0_8px_32px_rgba(26,26,26,0.08)]"
          )}
          aria-label="Primary"
        >
          <Link
            href="/"
            className="font-heading text-lg tracking-[0.12em] text-charcoal md:text-xl"
            data-cursor="button"
          >
            CRYSTELIA
            <span className="text-gold">.</span>
          </Link>

          <ul className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "link-underline font-button text-[0.65rem] text-soft-gray transition-colors hover:text-charcoal",
                      active && "text-charcoal"
                    )}
                    data-active={active}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <Link
              href="/products"
              className="font-button hidden rounded-full bg-charcoal px-5 py-2.5 text-[0.6rem] text-white transition-colors hover:bg-gold hover:text-charcoal sm:inline-flex"
              data-cursor="button"
            >
              Shop
            </Link>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/10 md:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] bg-warm-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-center justify-between px-6 py-6">
              <span className="font-heading text-xl tracking-[0.12em]">
                {SITE.name}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-charcoal/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-col items-center justify-center gap-8 pt-16">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08, ease: EASE_LUXURY }}
                >
                  <Link
                    href={link.href}
                    className="font-heading text-5xl text-charcoal transition-colors hover:text-gold"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <p className="absolute bottom-12 left-0 right-0 text-center font-button text-[0.65rem] text-soft-gray">
              {SITE.tagline}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
