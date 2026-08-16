"use client";

export default function FinalCTA() {
  return (
    <section className="py-32 bg-brand-secondary">
      <div
        className="max-w-4xl mx-auto px-6 text-center"
        data-animation-on-scroll=""
      >
        <h2
          className="text-5xl md:text-7xl font-bold mb-10 text-brand-primary font-primary"
          data-animate-text=""
        >
          Illuminate Your Home.
        </h2>
        <p
          className="text-xl text-text-secondary mb-12"
          data-animate-text=""
        >
          Discover lighting that blends architectural precision with domestic
          warmth.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <a
            href="#collections"
            className="bg-brand-primary text-white px-12 py-5 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-brand-accent transition-all shadow-xl"
          >
            Shop The Collection
          </a>
          <a
            href="#"
            className="border border-brand-primary/20 text-brand-primary px-12 py-5 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white transition-all"
          >
            Request a Catalog
          </a>
        </div>
      </div>
    </section>
  );
}
