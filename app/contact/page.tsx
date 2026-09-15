import type { Metadata } from "next";
import { ContactHero, ContactForm } from "@/sections/Contact";
import Subscribe from "@/components/Subscribe";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to us about Cursor hardware for your business or office.",
};

export default function ContactPage() {
  return (
    <main className="flex-1">
      <ContactHero />
      <ContactForm />
      <Subscribe />
    </main>
  );
}
