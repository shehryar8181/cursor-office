import Link from "next/link";
import Button from "@/components/Button";
import Container from "@/components/Container";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Innovation", href: "/innovation" },
  { label: "Contact", href: "/contact" },
];

const products = [
  { label: "Mouse", href: "/product?category=mice" },
  { label: "Printers", href: "/product?category=printers" },
  { label: "Keyboards", href: "/product?category=keyboards" },
  { label: "USBs", href: "/product?category=usbs" },
];

export default function Footer() {
  return (
    <footer className="relative pt-10 md:pt-16">
      <Container>
        <div className="relative -mb-24 overflow-hidden rounded-[20px] sm:-mb-32 md:-mb-40">
          <img
            src="https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/footer.png"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="relative px-6 py-10 sm:px-10 sm:py-12 md:px-14 md:py-16">
            <h2 className="max-w-xl text-[28px] font-bold leading-tight tracking-tight text-white sm:text-[38px] md:text-[50px]">
              Let&apos;s get your office equipped.
            </h2>
            <p className="mt-4 max-w-md text-sm text-white sm:text-base md:text-[18px]">
              Talk to us about Cursor hardware for your business or office.
            </p>
            <div className="mt-6 md:mt-8">
              <Button href="/contact" variant="primary">
                Contact us
              </Button>
            </div>
          </div>
        </div>
      </Container>

      <div className="bg-black pb-10 pt-32 sm:pt-40 md:pt-48">
        <Container>
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12">
            <div>
              <img src="https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/ft-logo.png" alt="" className="w-[180px] md:w-[217px]" />
              <p className="mt-6 max-w-xs text-[12px] text-(--muted)">
                Cursor is a world-class, versatile gaming brand that produces
                gaming hardware and accessories. The brand is inspired by the
                characteristics of Tarantula spiders and aims to provide
                products that are fas...
              </p>
            </div>

            {/* navigation */}
            <div className="flex items-start justify-start gap-3">
              <p className="text-[30px] font-extrabold leading-[100%] text-transparent [-webkit-text-stroke:2px_#3f3f46] sm:text-[50px]">
                01
              </p>
              <div className="pt-1 sm:pt-4">
                <p className="text-[18px] font-bold text-(--muted) sm:text-[24px]">
                  Navigation
                </p>
                <ul className="mt-1 space-y-1">
                  {navigation.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-[14px] text-(--muted) sm:text-[18px]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* products */}
            <div className="flex items-start justify-start gap-3">
              <p className="text-[30px] font-extrabold leading-[100%] text-transparent [-webkit-text-stroke:2px_#3f3f46] sm:text-[50px]">
                02
              </p>
              <div className="pt-1 sm:pt-4">
                <p className="text-[18px] font-bold text-(--muted) sm:text-[24px]">
                  Products
                </p>
                <ul className="mt-1 space-y-1">
                  {products.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-[14px] text-(--muted) sm:text-[18px]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* contact */}
            <div className="flex items-start justify-start gap-3">
              <p className="text-[30px] font-extrabold leading-[100%] text-transparent [-webkit-text-stroke:2px_#3f3f46] sm:text-[50px]">
                03
              </p>
              <div className="pt-1 sm:pt-4">
                <p className="text-[18px] font-bold text-(--muted) sm:text-[24px]">
                  Contact
                </p>
                <ul className="mt-1 space-y-1">
                  <li>

                    <a href="mailto:sales@cursoroffice.com"
                      className="text-[14px] text-(--muted) sm:text-[18px] break-all sm:break-normal"
                    >
                      sales@cursoroffice.com
                    </a>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="text-[14px] text-(--muted) sm:text-[18px]"
                    >
                      Contact Sales
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

          </div>
          <div className="mt-12 flex items-center justify-between gap-4 border-t border-[#ffffff47] pt-6 pb-4 md:mt-16 md:flex-row md:pb-10">
            <p className="text-[10px] sm:text-[13px] text-(--muted) sm:text-[14px]">
              © 2026 Cursor. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="/terms" className="text-[10px] sm:text-[13px] text-(--muted) sm:text-[14px]">
                Terms & Conditions
              </Link>
              <Link href="/privacy" className="text-[10px] sm:text-[13px] text-(--muted) sm:text-[14px]">
                Privacy Policy
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </footer >
  );
}