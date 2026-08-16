"use client";

const carouselImages = [
  {
    src: "https://images.unsplash.com/photo-1675608691851-6493dbbc111e?w=800&h=600&fit=crop",
    alt: "Minimalist brass floor lamp",
  },
  {
    src: "https://images.unsplash.com/photo-1765371512501-d25a6af94c91?w=800&h=600&fit=crop",
    alt: "Designer table lamp",
  },
  {
    src: "https://images.unsplash.com/photo-1585261450736-67d578ff00b4?w=800&h=600&fit=crop",
    alt: "Modern pendant light",
  },
  {
    src: "https://images.unsplash.com/photo-1566890463705-46b4fefa8a53?w=800&h=600&fit=crop",
    alt: "Architectural lighting",
  },
  {
    src: "https://images.unsplash.com/photo-1758448755969-8791367cf5c5?w=800&h=600&fit=crop",
    alt: "Luxury bedroom lighting",
  },
];

export default function Hero() {
  return (
    <section className="py-12 md:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="flex flex-col lg:flex-row items-end justify-between gap-12">
          <div className="w-full lg:w-2/3">
            <h1
              className="text-[56px] md:text-[90px] leading-[0.9] font-bold text-brand-primary tracking-tighter mb-8"
              data-animate-text=""
            >
              The Art of Perfect Light.
            </h1>
            <p
              className="text-xl md:text-2xl text-text-secondary leading-relaxed max-w-xl"
              data-animate-text=""
            >
              Architectural lighting for spaces that inspire. Discover our new
              collection of hand-finished brass and oak lamps.
            </p>
          </div>
          <div
            className="w-full lg:w-1/3 flex flex-col gap-6"
            data-animation-on-scroll=""
          >
            <div className="bg-brand-secondary p-8 rounded-xl border border-border-light">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-accent mb-2">
                New Arrival
              </p>
              <p className="text-lg font-medium">
                The Solstice Floor Lamp is now available in Matte Black. Limited
                edition of 200.
              </p>
            </div>
            <a
              href="#collections"
              className="bg-brand-primary text-white text-center py-5 rounded-full text-[13px] font-bold uppercase tracking-widest hover:bg-brand-accent transition-all shadow-xl"
            >
              Shop The Collection
            </a>
          </div>
        </div>
      </div>

      {/* Infinite Product Carousel */}
      <div className="relative w-full overflow-hidden mb-24">
        <div className="animate-infinite-scroll">
          {[...carouselImages, ...carouselImages].map((img, i) => (
            <img
              key={i}
              src={img.src}
              alt={img.alt}
              className="w-[450px] h-[350px] object-cover rounded-xl shadow-soft flex-shrink-0"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
