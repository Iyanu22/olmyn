"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Container from "../ui/Container";

const faqs = [
  {
    question: "Do I need any prior experience?",
    answer:
      "No — we start from the basics, including for complete beginners. No prior coding experience is required.",
  },
  {
    question: "How long is the training?",
    answer:
      "Classes run twice a week as part of a structured, multi-week program — currently [X weeks]. Exact dates and duration are confirmed when you enroll.",
  },
  {
    question: "Is it online or in person?",
    answer: "[Online / In-person / Hybrid — update this with the current cohort's format].",
  },
  {
    question: "Will I actually build projects?",
    answer:
      "Yes — the program is project-based throughout. You'll work through the Learning Roadmap step by step and build the kind of projects covered in Projects You'll Build, not just theory.",
  },
  {
    question: "Do I receive a certificate?",
    answer:
      "Yes. Completing the program includes a Certificate of Completion, the final step on the Learning Roadmap.",
  },
  {
    question: "Can I pay in installments?",
    answer: "[Add your installment/payment policy here].",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      aria-labelledby="faq-heading"
      className="py-20 md:py-28"
      style={{ backgroundColor: "var(--bg-section)" }}
    >
      <Container>
        <div className="max-w-2xl">
          <h2
            id="faq-heading"
            className="text-3xl md:text-4xl font-medium tracking-tight"
            style={{ color: "var(--brand-heading)" }}
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-base md:text-lg" style={{ color: "var(--text-secondary)" }}>
            Straight answers about how the program works.
          </p>
        </div>

        <div className="mt-10 flex max-w-3xl flex-col gap-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div
                key={faq.question}
                className="rounded-xl border"
                style={{ borderColor: "var(--border-default)" }}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    onClick={() => handleToggle(index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span
                      className="text-base font-medium md:text-lg"
                      style={{ color: "var(--brand-heading)" }}
                    >
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={20}
                      aria-hidden="true"
                      className={`shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      style={{ color: "var(--brand-cta)" }}
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p
                      className="px-5 pb-5 text-sm leading-relaxed md:text-base"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
