"use client";

import Link from "next/link";
import { NAV_LINKS, SITE } from "@/data/site";
import { Button } from "@/components/ui/button";
import {
  FacebookIcon,
  InstagramIcon,
  PinterestIcon,
} from "@/components/shared/social-icons";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-charcoal/5 bg-warm-white">
      <div className="container-luxury py-20 md:py-28">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-heading text-4xl tracking-[0.08em] text-charcoal md:text-5xl">
              {SITE.name}
            </h2>
            <p className="mt-4 max-w-sm text-soft-gray leading-relaxed">
              {SITE.tagline}. Handcrafted resin art for those who seek the
              extraordinary.
            </p>
            <form
              className="mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
              onSubmit={(e) => e.preventDefault()}
            >
              <label className="sr-only" htmlFor="newsletter">
                Email for newsletter
              </label>
              <input
                id="newsletter"
                type="email"
                required
                placeholder="Your email"
                className="h-12 flex-1 border border-charcoal/10 bg-white px-4 text-sm outline-none transition focus:border-gold"
              />
              <Button type="submit" variant="gold" magnetic>
                Subscribe
              </Button>
            </form>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7 lg:pl-12">
            <div>
              <p className="font-button mb-5 text-[0.65rem] text-gold">Explore</p>
              <ul className="space-y-3">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="link-underline text-soft-gray transition hover:text-charcoal"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-button mb-5 text-[0.65rem] text-gold">Atelier</p>
              <ul className="space-y-3 text-soft-gray">
                <li>
                  <a href={`mailto:${SITE.email}`} className="link-underline hover:text-charcoal">
                    {SITE.email}
                  </a>
                </li>
                <li>{SITE.phone}</li>
                <li className="max-w-[200px] leading-relaxed">{SITE.address}</li>
              </ul>
            </div>
            <div>
              <p className="font-button mb-5 text-[0.65rem] text-gold">Follow</p>
              <div className="flex gap-4">
                <a
                  href={SITE.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/10 text-charcoal transition hover:border-gold hover:text-gold"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a
                  href={SITE.social.pinterest}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pinterest"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/10 text-charcoal transition hover:border-gold hover:text-gold"
                >
                  <PinterestIcon className="h-4 w-4" />
                </a>
                <a
                  href={SITE.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/10 text-charcoal transition hover:border-gold hover:text-gold"
                >
                  <FacebookIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-charcoal/5 pt-8 text-sm text-soft-gray md:flex-row">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p className="font-button text-[0.6rem] tracking-[0.15em]">
            Crafted with devotion
          </p>
        </div>
      </div>
    </footer>
  );
}
