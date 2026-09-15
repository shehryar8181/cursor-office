import Link from "next/link";
import Container from "@/components/Container";
import { getRelatedProducts } from "@/data/products";

export default function Setup({ currentSlug }: { currentSlug: string }) {
  const products = getRelatedProducts(currentSlug);

  if (products.length === 0) {
    return null;
  }

  return (
    <section className="bg-white pt-16 pb-26">
      <Container>
        <p className="text-[14px] font-medium text-black sm:text-[16px]">COMPLETE THE SETUP</p>
        <h2 className="mt-3 max-w-xl text-[29px] font-medium leading-[100%] text-black sm:text-[50px]">
          More from the <br /> Cursor lineup.
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((item) => (
            <Link
              key={item.slug}
              href={`/product/${item.slug}`}
              className="group"
            >
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-black">
                <img
                  src={item.image}
                  alt={item.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-3 text-[16px] font-medium text-black">
                {item.name}
              </p>
              <p className="mt-1 text-[14px] text-(--gray)">{item.tagline}</p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
