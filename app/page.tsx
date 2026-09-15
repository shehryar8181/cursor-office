import Subscribe from "@/components/Subscribe";
import { Hero, FeaturedProducts, ContactForm } from "@/sections/Home";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <FeaturedProducts />
      <ContactForm />
      <Subscribe />
    </main>
  );
}
