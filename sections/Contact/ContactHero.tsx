import Button from "@/components/Button";
import Container from "@/components/Container";

export default function ContactHero() {
  return (
    <section className="relative -mt-16 min-h-screen overflow-hidden">
      <img
        src="https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/hero-banner.png"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0" />

      <Container className="relative flex min-h-screen items-center">
        <div className="max-w-3xl">
          <p className="text-[14px] sm:text-[16px] tracking-tight text-[#C4C4C8]">
            CURSOR · CONTACT
          </p>
          <h1 className="mt-4 text-[40px] md:text-[55px] lg:text-[70px] tracking-tight text-white leading-[90%] font-bold">
            Let&apos;s get your office <br />{" "}
            <span className="text-[#949494]"> equipped. </span>
          </h1>
          <p className="mt-4 max-w-lg text-[14px] sm:text-[16px] text-[#C4C4C8]">
            Talk to us about Cursor hardware for your business or office —
            mice, keyboards, printers, and USBs built for the working desk.
          </p>
          <div className="mt-8">
            <Button href="#contact-form">Start a conversation</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
