"use client";

import { useEffect, useRef } from "react";

const collections = [
  {
    title: "Table Lamps",
    series: "Series 01",
    image:
      "https://images.unsplash.com/photo-1770646403987-64cf5c08c870?w=600&h=800&fit=crop",
  },
  {
    title: "Floor Lamps",
    series: "Series 02",
    image:
      "https://images.unsplash.com/photo-1659100171587-a8a5e9d9417a?w=600&h=800&fit=crop",
  },
  {
    title: "Pendant Lights",
    series: "Series 03",
    image:
      "https://images.unsplash.com/photo-1763525398198-d154a309f356?w=600&h=800&fit=crop",
  },
  {
    title: "Wall Sconces",
    series: "Series 04",
    image:
      "https://images.unsplash.com/photo-1770277375251-d394346bd4cf?w=600&h=800&fit=crop",
  },
  {
    title: "Limited Editions",
    series: "Series 05",
    image:
      "https://images.unsplash.com/photo-1692856135967-89f9b37aa8ba?w=600&h=800&fit=crop",
  },
];

export default function Collections() {
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("spread-active");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(trigger);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="collections"
      className="py-32 bg-brand-primary text-white overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-6 text-center mb-16">
        <p
          className="text-brand-accent text-sm font-bold uppercase tracking-[0.2em] mb-4"
          data-animation-on-scroll=""
        >
          The Atelier Editions
        </p>
        <h2
          className="text-4xl md:text-7xl font-bold tracking-tighter font-primary"
          data-animate-text=""
        >
          Browse Our Collections
        </h2>
      </div>

      <div
        ref={triggerRef}
        className="relative w-full max-w-6xl mx-auto h-[500px] md:h-[650px] flex items-center justify-center perspective-1000"
      >
        {collections.map((col, i) => (
          <div
            key={col.title}
            className="deck-card group"
            style={{ "--index": i } as React.CSSProperties}
          >
            <img
              src={col.image}
              alt={col.title}
              className="w-full h-full object-cover"
            />
            <div className="deck-card-overlay">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-accent mb-2">
                {col.series}
              </span>
              <h4 className="font-primary text-3xl font-bold text-white">
                {col.title}
              </h4>
              <p className="text-xs text-white/60 mt-2 uppercase tracking-widest">
                Explore Collection
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
