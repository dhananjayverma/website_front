"use client";

import { useState } from "react";

const faqItems = [
  {
    question: "Why should I make an online portfolio?",
    answer:
      "An online portfolio helps you present your work professionally, build trust fast, and share your profile with a single link. It makes it easier for clients and recruiters to review your skills and contact you.",
  },
  {
    question: "What should I include in my online portfolio?",
    answer:
      "Include your best projects, a short about section, services or skills, testimonials if available, and a clear contact method. Keep the layout clean and focus on quality over quantity.",
  },
  {
    question: "Is it free to create an online portfolio with Craftedby.ai?",
    answer:
      "Yes, you can start with a free setup and publish quickly. You can upgrade later if you need more advanced customization, branding options, or extra features.",
  },
];

function ChevronDown() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-8 w-8 text-white/90 sm:h-9 sm:w-9"
    >
      <path
        d="M6 9L12 15L18 9"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="border-t border-white/50 px-6 py-18 sm:px-10 lg:px-20 xl:px-24">
      <div className="mx-auto w-full max-w-4xl">
        <h2 className="text-[clamp(1.8rem,2.3vw,3rem)] font-semibold leading-none tracking-[-0.02em] text-white">
          Frequently asked questions.
        </h2>

        <div className="mt-10 space-y-6">
          {faqItems.map((item, index) => (
            <div
              key={item.question}
              className="rounded-[16px] bg-[#535355] text-white transition hover:bg-[#5d5d60]"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="flex w-full items-center justify-between px-5 py-5 text-left sm:px-8 sm:py-5.5"
              >
                <span className="text-[clamp(1.25rem,1.75vw,2rem)] font-normal leading-tight">
                  {String(index + 1).padStart(2, "0")}) {item.question}
                </span>
                <span
                  className={`transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                >
                  <ChevronDown />
                </span>
              </button>

              {openIndex === index ? (
                <p className="border-t border-white/20 px-5 pb-5 pt-4 text-[clamp(0.95rem,1.1vw,1.1rem)] leading-relaxed text-white/90 sm:px-8">
                  {item.answer}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
