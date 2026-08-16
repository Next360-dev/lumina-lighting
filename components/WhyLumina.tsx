"use client";

import { Sparkle } from "lucide-react";

const cards = [
  {
    title: "Solid Brass Hardware",
    backTitle: "Aged to Perfection",
    backText:
      "We use heavy-gauge brass that develops a rich, unique patina over time. It doesn't just age; it tells the story of your home.",
    backBadge: "Honest Materials",
    backBg: "bg-brand-primary text-white",
    image:
      "https://images.pexels.com/photos/12733/pexels-photo-12733.jpeg?w=600&h=400&fit=crop",
  },
  {
    title: "Hand-Blown Glass",
    backTitle: "Organic Clarity",
    backText:
      "Each glass shade is individually blown by our master artisans in Portugal. Slight imperfections are the signature of a truly unique piece.",
    backBadge: "Atelier Craft",
    backBg: "bg-brand-accent text-brand-primary",
    image:
      "https://images.pexels.com/photos/7519888/pexels-photo-7519888.jpeg?w=600&h=400&fit=crop",
  },
  {
    title: "Modular Sustainability",
    backTitle: "Built to Last",
    backText:
      "We design for repairability. Every Lumina component is modular, allowing for easy updates or maintenance to ensure a lifetime of service.",
    backBadge: "Future Conscious",
    backBg: "bg-black text-white",
    image:
      "https://images.pexels.com/photos/2762957/pexels-photo-2762957.jpeg?w=600&h=400&fit=crop",
  },
];

export default function WhyLumina() {
  return (
    <section
      id="why-lumina"
      className="relative w-full flex flex-col items-center justify-center py-[120px] px-[30px] bg-white overflow-hidden"
    >
      {/* Side Decorative Lines */}
      <div className="absolute inset-0 pointer-events-none flex justify-center z-0">
        <div className="w-full max-w-[1300px] h-full relative">
          <div className="absolute left-[50px] w-[1px] h-full bg-border-light/40" />
          <div className="absolute right-[50px] w-[1px] h-full bg-border-light/40" />
        </div>
      </div>

      <div className="relative z-10 w-full max-w-[1060px] flex flex-col items-center gap-[56px]">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 text-center">
          <div
            className="inline-flex items-center gap-2 px-4 py-[9px] bg-white rounded-full border-[1.5px] border-border-light shadow-[0_4px_16px_rgba(0,0,0,0.03)]"
            data-animation-on-scroll=""
          >
            <Sparkle className="w-4 h-4 text-brand-accent" />
            <span className="text-[13px] font-bold uppercase tracking-widest text-brand-primary">
              Why Lumina
            </span>
          </div>
          <h2
            className="text-[44px] md:text-[56px] font-bold font-primary leading-[1.1] text-brand-primary tracking-tighter"
            data-animate-text=""
          >
            Architectural light, domestic soul
          </h2>
          <p
            className="text-[18px] text-text-secondary leading-[1.6] max-w-2xl"
            data-animate-text=""
          >
            Connoisseurs choose Lumina because we bridge the gap between
            industrial precision and the warmth of a lived-in home.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {cards.map((card, i) => (
            <div
              key={card.title}
              className="flip-card aspect-[337/350] w-full"
              data-animation-on-scroll=""
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="flip-card-inner">
                {/* Front */}
                <div className="front bg-brand-secondary border-[1.5px] border-border-light shadow-sm">
                  <div className="w-full h-2/3 rounded-xl overflow-hidden mb-6">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-[22px] font-bold font-primary text-brand-primary tracking-tight">
                    {card.title}
                  </h3>
                </div>
                {/* Back */}
                <div
                  className={`back ${card.backBg} shadow-xl`}
                >
                  <h3 className="text-[24px] font-bold font-primary mb-4">
                    {card.backTitle}
                  </h3>
                  <p className="text-[15px] leading-[1.6] opacity-80">
                    {card.backText}
                  </p>
                  <div className="mt-6 px-4 py-2 border border-current/20 rounded-full text-[10px] font-bold uppercase tracking-widest">
                    {card.backBadge}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
