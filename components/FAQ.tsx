"use client";

import { useState } from "react";
import { Plus, Mail } from "lucide-react";

const faqs = [
  {
    question: "What materials define the Lumina collection?",
    answer:
      "We exclusively use honest, raw materials that age beautifully. This includes heavy-gauge solid brass, hand-blown crystalline glass from Portugal, and FSC-certified European oak. Each material is selected for its tactile quality and durability.",
  },
  {
    question: "Are your lamps compatible with smart home systems?",
    answer:
      "Yes. All our integrated LED fixtures and bulb-based lamps are fully dimmable and compatible with major smart home systems including Philips Hue, Lutron, and Nest when paired with appropriate dimming modules.",
  },
  {
    question: "What is the standard lead time for an order?",
    answer:
      "In-stock items ship within 2-3 business days. For our hand-finished artisan pieces, please allow 4-6 weeks for assembly and finishing in our Porto atelier. You will receive a personalized timeline upon order confirmation.",
  },
  {
    question: "Do you offer a warranty on your fixtures?",
    answer:
      "We stand by our craftsmanship. Every Lumina lamp comes with a comprehensive 5-year warranty covering technical components and structural integrity. We also provide modular replacement parts to ensure your lamp lasts a lifetime.",
  },
  {
    question: "Do you have a trade program for interior designers?",
    answer:
      "Absolutely. We partner with architects and designers globally. Members of our trade program receive exclusive pricing, priority lead times, and dedicated project management support for large-scale installations.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 md:py-32 bg-white" id="faq">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 md:gap-24">
          {/* FAQ Header */}
          <div className="lg:w-2/5" data-animation-on-scroll="">
            <div className="inline-block px-4 py-2 bg-brand-accent/10 rounded-full text-[11px] font-bold uppercase tracking-[0.2em] text-brand-accent mb-6">
              Support &amp; Care
            </div>
            <h2
              className="text-4xl md:text-6xl font-bold tracking-tighter leading-[1.1] text-brand-primary font-primary"
              data-animate-text=""
            >
              Frequently Asked Questions
            </h2>
            <p
              className="mt-8 text-text-secondary text-lg max-w-sm"
              data-animate-text=""
            >
              Everything you need to know about our craftsmanship, shipping, and
              technical specifications.
            </p>
            <div className="mt-12 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-secondary flex items-center justify-center border border-border-light">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-accent">
                  Still have questions?
                </p>
                <a
                  href="mailto:atelier@lumina.com"
                  className="text-sm font-medium hover:text-brand-accent transition-colors"
                >
                  atelier@lumina.com
                </a>
              </div>
            </div>
          </div>

          {/* FAQ List */}
          <div className="lg:w-3/5 space-y-4" data-animation-on-scroll="">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`border border-border-light rounded-2xl overflow-hidden transition-all duration-300 ${
                  openIndex === i ? "bg-white" : "bg-brand-secondary/30"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex justify-between items-center p-6 md:p-8 text-left group"
                >
                  <span className="font-primary font-bold text-lg md:text-xl text-brand-primary">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full border border-border-light flex items-center justify-center flex-shrink-0 ml-4 transition-all duration-300 ${
                      openIndex === i
                        ? "bg-brand-primary border-brand-primary rotate-45"
                        : "group-hover:bg-brand-primary group-hover:border-brand-primary"
                    }`}
                  >
                    <Plus
                      className={`w-4 h-4 transition-colors ${
                        openIndex === i
                          ? "text-white"
                          : "text-brand-primary group-hover:text-white"
                      }`}
                    />
                  </div>
                </button>
                <div
                  className="overflow-hidden transition-all duration-500 ease-in-out"
                  style={{
                    maxHeight: openIndex === i ? "300px" : "0",
                  }}
                >
                  <p className="px-6 md:px-8 pb-8 text-text-secondary leading-relaxed max-w-2xl">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
