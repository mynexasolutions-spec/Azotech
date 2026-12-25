"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const FAQS = [
  {
    question: "Do you provide EN 10204 3.1 / 3.2 Mill Test Certificates and PMI reports?",
    answer:
      "Yes. All plates, pipes, tubes, flanges, fittings, valves, fasteners, gaskets, and welding consumables supplied by Azotech India Pvt. Ltd. are backed by EN 10204 3.1 (or 3.2 upon request) Mill Test Certificates, Positive Material Identification (PMI), and full heat-number traceability.",
  },
  {
    question: "Can Azotech manufacture Inconel ferrules and fabricated parts to customer drawings?",
    answer:
      "Yes. We specialize in precision-formed metallic and ceramic-lined ferrules in Inconel 600, 601, 602CA, 625, and 718, as well as ASME Sec. VIII Div. 1 & Sec. IX custom pressure vessels, heat exchangers, piping spools, and vessel internals built strictly to your drawings and ITPs.",
  },
  {
    question: "Do you support international exports and Third-Party Inspection (TPI)?",
    answer:
      "Yes. We supply Pan-India and export globally with fumigated ISPM-15 seaworthy crating, VCI moisture protection, and full export documentation. We regularly coordinate witness inspections with TUV, BV, SGS, Lloyd's Register, DNV, and client-appointed TPI engineers.",
  },
  {
    question: "How fast can I receive a commercial quotation for urgent requirements?",
    answer:
      "For standard stocked items (stainless steel, duplex, carbon/alloy steel, fasteners, and spiral wound gaskets), our sales desk typically issues pricing and stock availability within 24 business hours. Custom fabrication and exotic alloy packages are quoted promptly after engineering review.",
  },
  {
    question: "What information helps speed up my RFQ response?",
    answer:
      "Sharing the product form, standard (ASTM/ASME/API/DIN/EJMA), material grade (e.g., Inconel 625, SS 316L, A193 B7), nominal size/schedule or pressure rating (150# to 2500#), quantity, required coatings, and any TPI/NDT requirements allows us to quote accurately on the first response.",
  },
];

export function ContactFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {FAQS.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.question}
            className={`rounded-2xl border transition-all ${
              isOpen
                ? "bg-white border-[#C8922B] shadow-[0_8px_24px_rgba(15,43,77,0.06)]"
                : "bg-white border-[#DBE3EE] hover:border-[#94A3B8]"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <HelpCircle
                  className={`h-5 w-5 shrink-0 ${
                    isOpen ? "text-[#C8922B]" : "text-[#0F2B4D]/60"
                  }`}
                />
                <span className="text-sm sm:text-base font-bold text-[#0F2B4D]">
                  {faq.question}
                </span>
              </div>
              <ChevronDown
                className={`h-5 w-5 shrink-0 transition-transform ${
                  isOpen ? "rotate-180 text-[#C8922B]" : "text-[#64748B]"
                }`}
              />
            </button>

            {isOpen && (
              <div className="px-4 sm:px-6 pb-5 pt-2 sm:pl-14 text-xs sm:text-sm text-[#475569] leading-relaxed border-t border-[#F1F5F9]">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
