import Container from "@/components/Container";
import type { Product, ProductSpec } from "@/types/product";

function SpecRow({ spec }: { spec: ProductSpec }) {
  const copy = (
    <div className="flex h-full w-full shrink-0 flex-col justify-center rounded-[20px] bg-[#E2E6EC87] px-6 py-8 sm:px-10 lg:w-[770px] lg:py-0">
      <h3 className="text-[22px] font-medium text-black sm:text-[28px] lg:text-[34px]">
        {spec.title}
      </h3>
      <p className="mt-4 max-w-lg text-[14px] leading-[125%] text-[#525866] sm:text-[18px]">
        {spec.description}
      </p>
    </div>
  );

  const image = (
    <div className="relative h-full flex-1 overflow-hidden rounded-[20px] max-lg:min-h-[220px] max-lg:w-full">
      <img
        src={spec.image}
        alt={spec.title}
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );

  return (
    <div className="flex h-[360px] items-center gap-5 max-lg:h-auto max-lg:flex-col">
      {spec.imageFirst ? (
        <>
          {image}
          {copy}
        </>
      ) : (
        <>
          {copy}
          {image}
        </>
      )}
    </div>
  );
}

export default function ProductSpecs({ product }: { product: Product }) {
  if (product.specs.length === 0) {
    return null;
  }

  return (
    <section className="bg-white py-16 md:py-24">
      <Container>
        <p className="text-[14px] font-medium text-black sm:text-[16px]">SPECIFICATIONS</p>
        <h2 className="mt-3 max-w-xl text-[29px] font-medium leading-[100%] tracking-tight text-black sm:text-[50px]">
          Every detail, to spec.
        </h2>

        <div className="mt-12 flex flex-col gap-6">
          {product.specs.map((spec) => (
            <SpecRow key={spec.title} spec={spec} />
          ))}
        </div>
      </Container>
    </section>
  );
}
