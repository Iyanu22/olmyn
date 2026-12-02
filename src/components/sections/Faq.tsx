"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Container from "../ui/Container";
import { generalFaqs, type FaqItem } from "../../data/faq";

type FaqProps = {
  items?: FaqItem[];
  description?: string;
};

export default function FAQ({
  items = generalFaqs,
  description = "Straight answers about how our training and project process works.",
}: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      aria-labelledby="faq-heading"
      className="py-20 md:py-28"
      style={{ backgroundColor: "var(--bg-page)" }}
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
            {description}
          </p>
        </div>

        <div className="mt-10 flex max-w-3xl flex-col gap-4">
          {items.map((faq, index) => {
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
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-cta)] focus-visible:ring-inset"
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
