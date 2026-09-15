"use client";

import { useState } from "react";
import Container from "@/components/Container";

const inquiries = [
  "Office rollout",
  "Product inquiry",
  "Sales",
  "Support",
];

const fieldClass =
  "w-full rounded-[7px] border border-[#2B2B2E] bg-white px-5 py-4 text-[14px] font-sans font-bold text-zinc-700 placeholder:text-(--gray) focus:outline-none";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact-form" className="bg-white py-16 md:py-24">
      <Container>
        <p className="text-[14px] sm:text-[16px] font-medium text-(--gray)">
          CONTACT SALES
        </p>
        <h2 className="mt-3 max-w-xl text-[29px] sm:text-[50px] font-bold tracking-tight text-black leading-[100%]">
          Built for how business actually works.
        </h2>
        <p className="mt-4 max-w-md text-[14px] leading-[125%] text-(--gray)">
          Tell us about the desk, the office, or the rollout. We&apos;ll point
          you to the right Cursor hardware.
        </p>

        <div className="mt-12 grid overflow-hidden rounded-[20px] md:grid-cols-2">
          <div className="flex flex-col justify-between bg-[#2B2B2E] px-6 py-8 sm:px-8 sm:py-12 md:px-12">
            <div>
              <h3 className="text-[28px] font-medium tracking-tight text-white sm:text-[32px] md:text-[40px]">
                Reach the team.
              </h3>
              <ul className="mt-6 space-y-3">
                <li className="flex items-start gap-2 text-[14px] text-white sm:text-[16px]">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white" />
                  Business-grade peripherals for a single desk or a full floor
                </li>
                <li className="flex items-start gap-2 text-[14px] text-white sm:text-[16px]">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white" />
                  Plug-and-play across Windows and Mac
                </li>
                <li className="flex items-start gap-2 text-[14px] text-white sm:text-[16px]">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white" />
                  Typical reply within one business day
                </li>
              </ul>
            </div>

            <div className="mt-10">
              <p className="text-[14px] text-(--muted)">Email</p>
              <a
                href="mailto:sales@cursoroffice.com"
                className="mt-1 block text-[18px] font-medium text-white break-all"
              >
                sales@cursoroffice.com
              </a>
            </div>
          </div>

          <div className="bg-[#F4F4F5] px-6 py-8 sm:px-8 sm:py-12 md:px-12">
            {submitted ? (
              <div className="flex h-full min-h-[280px] flex-col justify-center">
                <p className="text-[14px] font-medium text-(--gray)">SENT</p>
                <h3 className="mt-3 text-[32px] font-bold tracking-tight text-black leading-[100%] md:text-[40px]">
                  We&apos;ll be in touch.
                </h3>
                <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-(--gray)">
                  Thanks for reaching out. A Cursor specialist will follow up
                  about your office hardware.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <label className="sr-only" htmlFor="contact-name">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Name"
                  className={fieldClass}
                />

                <label className="sr-only" htmlFor="contact-email">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="Work email"
                  className={fieldClass}
                />

                <label className="sr-only" htmlFor="contact-company">
                  Company
                </label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  placeholder="Company"
                  className={fieldClass}
                />

                <label className="sr-only" htmlFor="contact-inquiry">
                  Inquiry type
                </label>
                <select
                  id="contact-inquiry"
                  name="inquiry"
                  required
                  defaultValue=""
                  className={`${fieldClass} appearance-none`}
                >
                  <option value="" disabled>
                    Inquiry type
                  </option>
                  {inquiries.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>

                <label className="sr-only" htmlFor="contact-message">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  placeholder="What do you need at the desk?"
                  className={`${fieldClass} resize-none`}
                />

                <button
                  type="submit"
                  className="mt-2 w-full rounded-[7px] bg-black px-8 py-4 text-[14px] font-medium text-white sm:w-auto"
                >
                  Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
