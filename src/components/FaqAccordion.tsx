"use client";

import { useState } from "react";
import { faqs } from "@/data/site";

export function FaqAccordion() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="faq-list">
      {faqs.map(([q, a], i) => (
        <div className={`faq ${openFaq === i ? "faq--open" : ""}`} key={q}>
          <button onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i}>
            <span>{q}</span>
            <i>
              <b />
              <b />
            </i>
          </button>
          <div className="faq__answer">
            <div>
              <p>{a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
