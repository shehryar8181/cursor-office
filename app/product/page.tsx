import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogHero, ProductCatalog } from "@/sections/Products";
import Subscribe from "@/components/Subscribe";

export const metadata: Metadata = {
  title: "Product",
  description: "Precision peripherals for the modern workstation.",
};

export default function ProductPage() {
  return (
    <main className="flex-1">
      <CatalogHero />
      <Suspense>
        <ProductCatalog />
      </Suspense>
      <Subscribe />
    </main>
  );
}
