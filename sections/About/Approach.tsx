import Container from "@/components/Container";

const principles = [
  {
    number: "01",
    title: "Precision",
    description:
      "Every product is built to exact tolerances, tested for reliability under real daily use, not just spec-sheet numbers.",
  },
  {
    number: "02",
    title: "Technology",
    description:
      "Practical hardware for how people actually work today — plug-and-play, cross-platform, no unnecessary complexity.",
  },
  {
    number: "03",
    title: "Growth",
    description:
      "Tools built to scale with a business, from a single desk to a full office rollout.",
  },
];

export default function Approach() {
  return (
    <section className="py-16 md:py-24">
      <Container className="overflow-hidden">
        <p className="text-[14px] font-medium text-black sm:text-[16px]">
          OUR APPROACH
        </p>
        <h2 className="mt-3 max-w-xl text-[29px] font-medium leading-[100%] tracking-tight text-black sm:text-[50px]">
          Three principles behind every product.
        </h2>

        <div className="relative mt-12 h-fit w-full">
          <div className="absolute bottom-0 left-1/2 h-[197px] w-screen -translate-x-1/2 bg-(--muted)" />

          <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-3">
            {principles.map((item) => (
              <div key={item.number} className="h-auto min-h-[300px] w-full rounded-t-[20px] bg-[#2B2B2E] p-6 font-sans lg:h-[300px] xl:w-[400px]">
                <p className="text-[40px] font-bold text-(--muted) opacity-[30%] md:text-[70px]">
                  {item.number}
                </p>
                <p className="mt-4 text-[24px] font-medium text-white lg:text-[30px]">
                  {item.title}
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-(--muted)">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>

      <Container className="flex items-center justify-center">
        <div className="max-w-6xl pt-16 pb-12 md:pt-34 md:pb-20">
          <h3 className="text-center font-sans text-[28px] leading-[125%] text-black sm:text-[36px] md:text-[48px] lg:text-[60px]">
            We build precision printers, mice, keyboards, and USBs — for the desk, the office, and everywhere between.
            </h3>
        </div>
      </Container>
    </section>
  );
}