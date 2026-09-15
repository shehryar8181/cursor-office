import Container from "@/components/Container";
import type { Product } from "@/types/product";

export default function WhySection({ product }: { product: Product }) {
  return (
    <section className="bg-white py-16">
      <Container>
        <div className="grid overflow-hidden rounded-[20px] lg:h-[500px] lg:grid-cols-2">
          <div className="flex flex-col justify-center bg-[#2B2B2E] px-6 py-8 sm:px-8 sm:py-12 lg:px-12">
            <h2 className="text-[29px] font-medium tracking-tight text-white sm:text-[50px]">
              {product.why.title}
            </h2>
            <p className="mt-4 max-w-3xl text-[14px] text-white sm:text-[16px]">
              {product.why.description}
            </p>
          </div>

          <div className="relative min-h-[240px] lg:min-h-0">
            <img
              src={product.why.image}
              alt={product.name}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
