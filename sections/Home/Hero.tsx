"use client";

import { A11y, Autoplay, Pagination, Parallax } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Button from "@/components/Button";
import Container from "@/components/Container";

import "swiper/css";
import "swiper/css/pagination";

const slides = [
  {
    slug: "mouse",
    label: "CURSOR · MOS-371U",
    image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/hero-banner.png",
    title: "Built for the desk",
    accent: "that means business.",
    description: "1200 DPI tracking · 3-button design · Built for business.",
    href: "/product",
  },
  {
    slug: "keyboard",
    label: "CURSOR · KB-039U",
    image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/k1.png",
    title: "Type with",
    accent: "precision.",
    description:
      "104 keys  ·  Ergonomic design  ·  Built for business.",
    href: "/product/keyboard",
  },
  {
    slug: "printer",
    label: "CURSOR · CU-P2000W",
    image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/p-banner.png",
    title: "Print with",
    accent: "precision.",
    description:
      "21 PPM  ·  600×600 DPI  ·  Wi-Fi ready.",
    href: "/product/printer",
  },
  // {
  //   slug: "usb",
  //   label: "CURSOR · USB",
  //   image: "/images/product/fp4.png",
  //   title: "Built to leave",
  //   accent: "the desk with you.",
  //   description:
  //     "256 GB, USB-C 3.2, anodized aluminum — for the files that still move by hand.",
  //   href: "/product/usb",
  // },
];

export default function Hero() {
  return (
    <section className="relative -mt-16 h-screen min-h-[640px] overflow-hidden">
      <Swiper
        modules={[Parallax, Pagination, Autoplay, A11y]}
        parallax
        speed={1200}
        loop
        grabCursor
        autoplay={{ delay: 5500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        className="hero-swiper h-full w-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.slug} className="overflow-hidden">
            <div className="relative flex h-full items-center">
              <div
                className="absolute inset-0 scale-[1.2] will-change-transform"
                data-swiper-parallax="60%"
              >
                <img
                  src={slide.image}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="pointer-events-none absolute inset-0" />

              <Container className="relative z-10">
                <div className="max-w-3xl">
                  <p
                    className="text-[14px] tracking-tight text-[#C4C4C8] sm:text-[16px]"
                    data-swiper-parallax="-100"
                    data-swiper-parallax-opacity="0"
                  >
                    {slide.label}
                  </p>
                  <h1
                    className="mt-4 text-[40px] font-bold leading-[90%] tracking-tight text-white md:text-[55px] lg:text-[70px]"
                    data-swiper-parallax="-300"
                    data-swiper-parallax-opacity="0"
                  >
                    {slide.title} <br />{" "}
                    <span className="text-[#949494]"> {slide.accent} </span>
                  </h1>
                  <p
                    className="mt-4 text-[14px] text-[#C4C4C8] sm:text-[16px]"
                    data-swiper-parallax="-180"
                    data-swiper-parallax-opacity="0"
                  >
                    {slide.description}
                  </p>
                  <div className="mt-8" data-swiper-parallax="-80">
                    <Button href={slide.href}>Explore Product</Button>
                  </div>
                </div>
              </Container>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
