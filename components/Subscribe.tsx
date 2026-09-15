"use client";

import { useState } from "react";
import Container from "@/components/Container";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: wire up subscribe logic
    console.log("Subscribe:", email);
  };

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-[50px] font-bold tracking-tight text-black leading-[100%] max-md:text-[32px]">
            Subscribe our <br /> newsletter
          </h2>
          <p className="mt-4 text-[14px] font-bold text-(--gray) font-sans">
            Get notified about new Cursor hardware
            <br className="hidden md:block" /> and business offers.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Your Email"
              className="w-full flex-1 rounded-[7px] border border-[#2B2B2E] px-5 py-4 text-[14px] font-sans font-bold text-zinc-700 placeholder:text-(--gray) focus:outline-none"
            />
            <button
              type="submit"
              className="whitespace-nowrap rounded-[7px] bg-black px-8 py-4 text-[14px] font-medium text-white"
            >
              Subscribe
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
}
