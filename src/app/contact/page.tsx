import type { Metadata } from "next";
import { ContactPage } from "@/components/contact/contact-page";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Visit the Crystelia Casa atelier, commission a custom piece, or ask us anything.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return <ContactPage />;
}
