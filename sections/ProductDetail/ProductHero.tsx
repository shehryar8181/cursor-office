import Button from "@/components/Button";
import Container from "@/components/Container";
import type { Product } from "@/types/product";

export default function ProductHero({ product }: { product: Product }) {
  return (
    <section className="relative -mt-16 min-h-screen overflow-hidden">
      <img
        src={product.hero.image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0" />

      <Container className="relative flex min-h-screen items-center">
        <div>
          <p className="text-[14px] tracking-tight text-[#C4C4C8] sm:text-[16px]">
            CURSOR · {product.name}
          </p>
          <h1 className="mt-4 max-w-3xl text-[40px] font-bold leading-[90%] tracking-tight text-white md:text-[55px] lg:text-[70px]">
            {product.hero.title}
            <br />{" "}
            <span className="text-[#949494]">{product.hero.accent}</span>
          </h1>
          <p className="mt-4 max-w-2xl text-[14px] text-[#C4C4C8] sm:text-[16px]">
            {product.hero.description}
          </p>
          <div className="mt-8">
            <Button href="/contact">Inquiry</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
