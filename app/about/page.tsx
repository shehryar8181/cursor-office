import type { Metadata } from "next";
import { AboutHero, TeamSection , WhySection } from "@/sections/About";
import Subscribe from '@/components/Subscribe'

export const metadata: Metadata = {
  title: "About",
  description: "A studio for the working desk.",
};

export default function AboutPage() {
  return (
    <main className="flex-1">
      <AboutHero />
      <TeamSection />
      <WhySection />
      <Subscribe />
    </main>
  );
}
