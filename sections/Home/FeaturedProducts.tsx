import Link from "next/link";
import Container from "@/components/Container";
import { getFeaturedProducts } from "@/data/products";

export default function FeaturedProducts() {
  const tools = getFeaturedProducts();

  return (
    <section className="bg-white py-16 md:py-24">
      <Container>
        <p className=" text-[14px] sm:text-[16px] font-medium text-(--gray)">
          THE LINE UP
        </p>
        <h2 className="text-[29px] sm:text-[50px] font-bold tracking-tight text-black">
          Four tools. One standard.
        </h2>
        <p className="max-w-sm text-[14px] leading-[125%] text-(--gray)">
          Precision hardware for the desk, the office, and everything in
          between.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {tools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/product/${tool.slug}`}
              className="relative overflow-hidden rounded-[20px] h-[300px] sm:h-[400px] md:h-[584px] bg-black"
            >
              <img
                src={tool.image}
                alt={tool.name}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
