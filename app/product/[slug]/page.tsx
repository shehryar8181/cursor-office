import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ProductHero,
  ProductInfo,
  Video,
  ProductSpecs,
  WhySection,
  Setup,
} from "@/sections/ProductDetail";
import { getProductBySlug, products } from "@/data/products";

type ProductSlugPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product" };
  }

  return {
    title: product.name,
    description: product.hero.description,
  };
}

export default async function ProductSlugPage({ params }: ProductSlugPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="flex-1">
      <ProductHero product={product} />
      <ProductInfo product={product} />
      <Video src={product.video} />
      <ProductSpecs product={product} />
      <WhySection product={product} />
      <Setup currentSlug={product.slug} />
    </main>
  );
}
