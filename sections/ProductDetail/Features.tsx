import Container from "@/components/Container";
import type { Product } from "@/types/product";

export default function ProductInfo({ product }: { product: Product }) {
  return (
    <section className="py-16 md:py-24">
      <Container className="overflow-hidden">
        <p className="text-[14px] font-medium text-black sm:text-[16px]">KEY FEATURES</p>
        <h2 className="mt-3 max-w-xl text-[29px] font-medium leading-[100%] tracking-tight text-black sm:text-[50px]">
          Feature Highlights
        </h2>

        <div className="mt-12 flex items-start justify-between max-xl:flex-col max-xl:gap-5">
          {product.features.map((item, index) => (
            <div
              key={item.title}
              className={`${index === 0 || index === 3 ? "xl:mt-15" : ""} h-auto min-h-[297px] w-full rounded-[20px] bg-[#2B2B2E] p-5 font-sans xl:h-[297px] xl:w-[294px]`}
            >
              <p className="text-[40px] font-bold text-(--muted) opacity-[30%] md:text-[70px]">
                {String(index + 1).padStart(2, "0")}
              </p>
              <p className="mt-3 text-[24px] font-medium text-white">
                {item.title}
              </p>
              <p className="mt-4 text-[14px] text-(--muted)">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
