import Container from "@/components/Container";

export default function CatalogHero() {
  return (
    <section className="relative -mt-16 min-h-[70vh] overflow-hidden">
      <img
        src="https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/hero-banner.png"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0" />

      <Container className="relative flex min-h-[70vh] items-center">
        <div className="max-w-3xl">
          <p className="text-[14px] sm:text-[16px] tracking-tight text-[#C4C4C8]">
            CURSOR · THE LINE UP
          </p>
          <h1 className="mt-4 text-[40px] md:text-[55px] lg:text-[70px] tracking-tight text-white leading-[90%] font-bold">
            Four tools. <br />{" "}
            <span className="text-[#949494]"> One standard. </span>
          </h1>
          <p className="mt-4 max-w-lg text-[14px] sm:text-[16px] text-[#C4C4C8]">
            Precision hardware for the desk, the office, and everything in
            between.
          </p>
        </div>
      </Container>
    </section>
  );
}
