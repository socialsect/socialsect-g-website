"use client";

import { useState } from "react";
import { FAQ } from "@/lib/data/types";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

interface FAQAccordionProps {
  faqs: FAQ[];
}

export function FAQAccordion({ faqs }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-gray editorial-border">
      {faqs.map((faq, index) => (
        <Reveal key={faq.question} delay={index * 0.05}>
          <div className="bg-white">
            <button
              className="w-full flex items-center justify-between p-6 md:p-8 text-left transition-colors duration-200 hover:bg-surface"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              aria-expanded={openIndex === index}
            >
              <span className="font-body font-medium text-body-md md:text-body-lg text-charcoal pr-8">
                {faq.question}
              </span>
              <span
                className={cn(
                  "flex-shrink-0 w-8 h-8 flex items-center justify-center border border-gray rounded transition-transform duration-300",
                  openIndex === index && "rotate-45 border-primary"
                )}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                </svg>
              </span>
            </button>
            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-editorial",
                openIndex === index ? "max-h-96" : "max-h-0"
              )}
            >
              <p className="px-6 md:px-8 pb-6 md:pb-8 prose-editorial max-w-prose">{faq.answer}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
