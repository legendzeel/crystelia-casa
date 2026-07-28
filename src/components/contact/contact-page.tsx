"use client";

import { useState } from "react";
import { SITE, FAQS } from "@/data/site";
import { Reveal, SectionHeading } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { InstagramIcon } from "@/components/shared/social-icons";

export function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="pb-24 pt-32 md:pb-32 md:pt-40">
      <div className="container-luxury">
        <SectionHeading
          eyebrow="Contact"
          title="Visit the atelier"
          subtitle="Commissions, questions, or simply a conversation about light and form."
        />

        <div className="grid gap-16 lg:grid-cols-2">
          <Reveal>
            <form
              className="space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <Field label="Name" id="name" required />
              <Field label="Email" id="email" type="email" required />
              <Field label="Phone" id="phone" type="tel" />
              <div>
                <label
                  htmlFor="interest"
                  className="font-button mb-2 block text-[0.6rem] text-soft-gray"
                >
                  Interest
                </label>
                <select
                  id="interest"
                  className="h-12 w-full border border-charcoal/10 bg-white px-4 text-sm outline-none focus:border-gold"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select…
                  </option>
                  <option>Commission</option>
                  <option>Existing piece</option>
                  <option>Flower preservation</option>
                  <option>Wholesale / Press</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="font-button mb-2 block text-[0.6rem] text-soft-gray"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  className="w-full resize-none border border-charcoal/10 bg-white px-4 py-3 text-sm outline-none focus:border-gold"
                  placeholder="Tell us about your vision…"
                />
              </div>
              <Button type="submit" variant="gold" size="lg" magnetic className="w-full sm:w-auto">
                {sent ? "Message Sent — Thank You" : "Send Message"}
              </Button>
            </form>
          </Reveal>

          <Reveal delay={0.15} className="space-y-10">
            <div className="relative aspect-[4/3] overflow-hidden bg-light-gray">
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-warm-white to-light-gray p-8 text-center">
                <MapPin className="mb-4 h-8 w-8 text-gold" />
                <p className="font-heading text-2xl text-charcoal">Atelier Map</p>
                <p className="mt-2 max-w-xs text-sm text-soft-gray">
                  {SITE.address}
                </p>
                <p className="font-button mt-6 text-[0.6rem] text-gold">
                  Google Maps placeholder
                </p>
              </div>
            </div>

            <ul className="space-y-5">
              <li className="flex gap-4">
                <Mail className="mt-1 h-5 w-5 text-gold" />
                <div>
                  <p className="font-button text-[0.6rem] text-soft-gray">Email</p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="link-underline text-charcoal"
                  >
                    {SITE.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-1 h-5 w-5 text-gold" />
                <div>
                  <p className="font-button text-[0.6rem] text-soft-gray">Phone</p>
                  <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="text-charcoal">
                    {SITE.phone}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-1 h-5 w-5 text-gold" />
                <div>
                  <p className="font-button text-[0.6rem] text-soft-gray">Hours</p>
                  <ul className="mt-1 space-y-1 text-charcoal">
                    {SITE.hours.map((h) => (
                      <li key={h.day} className="flex justify-between gap-8 text-sm">
                        <span>{h.day}</span>
                        <span className="text-soft-gray">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
              <li className="flex gap-4">
                <InstagramIcon className="mt-1 h-5 w-5 text-gold" />
                <div>
                  <p className="font-button text-[0.6rem] text-soft-gray">Social</p>
                  <a
                    href={SITE.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-charcoal"
                  >
                    @crysteliacasa
                  </a>
                </div>
              </li>
            </ul>
          </Reveal>
        </div>

        <div className="mt-28">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions, answered"
            subtitle="Everything you need to know before commissioning or collecting."
          />
          <Accordion type="single" collapsible className="mx-auto max-w-3xl">
            {FAQS.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <Reveal className="mt-28 overflow-hidden bg-charcoal px-8 py-20 text-center md:px-16">
          <p className="font-button text-[0.65rem] text-gold">Commission</p>
          <h2 className="mt-4 font-heading text-4xl text-white md:text-5xl">
            Have a vision in mind?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-white/60">
            Share your palette, space, and story — we&apos;ll craft something
            that exists nowhere else.
          </p>
          <Button asChild variant="gold" size="lg" magnetic className="mt-10">
            <a href={`mailto:${SITE.email}?subject=Commission Enquiry`}>
              Begin Your Commission
            </a>
          </Button>
        </Reveal>
      </div>
    </div>
  );
}

function Field({
  label,
  id,
  type = "text",
  required,
}: {
  label: string;
  id: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="font-button mb-2 block text-[0.6rem] text-soft-gray"
      >
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        className="h-12 w-full border border-charcoal/10 bg-white px-4 text-sm outline-none transition focus:border-gold"
      />
    </div>
  );
}
