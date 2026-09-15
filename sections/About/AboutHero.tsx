import Button from "@/components/Button";
import Container from "@/components/Container";

export default function Hero() {
  return (
    <section className="relative -mt-16 min-h-screen overflow-hidden">
      <img
        src="https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/abt-hero.png"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0" />

      <Container className="relative flex min-h-screen items-center">
        <div>
          <p className="text-[14px] tracking-tight text-[#C4C4C8] sm:text-[16px]">
            CURSOR · MOS-371U
          </p>
          <h1 className="mt-4 max-w-2xl text-[40px] font-bold leading-[90%] tracking-tight text-white md:text-[55px] lg:text-[70px]">
            Built for how  <br />{" "}
            <span className="text-[#949494]"> business actually works. </span>
          </h1>
          <p className="mt-4 text-[14px] text-[#C4C4C8] sm:text-[16px]">
            Cursor makes precision hardware — printers, mice, keyboards, and accessories — for the desks and offices that keep companies running.
          </p>
        </div>
      </Container>
    </section>
  );
}
