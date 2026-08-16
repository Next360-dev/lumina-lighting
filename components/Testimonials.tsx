"use client";

import { Star } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="px-6 py-24 max-w-7xl mx-auto overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div data-animation-on-scroll="">
          <p className="text-brand-accent text-sm font-bold uppercase tracking-[0.2em] mb-3">
            Community Stories
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-brand-primary font-primary tracking-tighter"
            data-animate-text=""
          >
            Lumina in Atmosphere
          </h2>
        </div>
        <div data-animation-on-scroll="">
          <button className="bg-white border border-border-light px-8 py-3 rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-brand-secondary transition-colors text-text-primary shadow-sm">
            View All Projects
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
        {/* Testimonial Card */}
        <div
          data-animation-on-scroll=""
          className="md:col-span-4 bg-brand-secondary p-8 md:p-10 rounded-[2.5rem] shadow-soft flex flex-col justify-between border border-border-light relative overflow-hidden group"
        >
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-8">
              <img
                src="https://images.pexels.com/photos/36279931/pexels-photo-36279931.jpeg?w=200&h=200&fit=crop"
                alt="Elena Rossi"
                className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm"
              />
              <div>
                <h4 className="font-bold text-brand-primary font-primary text-lg">
                  Elena Rossi
                </h4>
                <p className="text-[10px] text-text-secondary uppercase tracking-[0.15em] font-bold">
                  Studio Rossi, Milan
                </p>
              </div>
            </div>

            <div className="flex gap-1 text-brand-accent mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-brand-accent text-brand-accent" />
              ))}
            </div>

            <h5 className="font-primary font-bold text-2xl mb-4 text-brand-primary">
              Unparalleled Warmth
            </h5>
            <p className="text-text-secondary text-base leading-relaxed mb-8 italic">
              &quot;Working with Lumina has completely redefined how we approach
              residential lighting. The weight of the hand-finished brass and the
              specific Kelvin temperature of their LEDs create a mood that simply
              cannot be replicated by mass-market fixtures.&quot;
            </p>
          </div>

          <a
            href="#"
            className="text-brand-primary font-bold text-[11px] uppercase tracking-widest hover:text-brand-accent flex items-center gap-2 group relative z-10"
          >
            Read full story
            <span className="group-hover:translate-x-1 transition-transform">
              →
            </span>
          </a>
        </div>

        {/* Highlight Images */}
        <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8 h-full">
          <div
            data-animation-on-scroll=""
            className="relative h-[400px] md:h-full min-h-[350px] rounded-[2.5rem] overflow-hidden group shadow-card"
          >
            <img
              src="https://images.pexels.com/photos/6580404/pexels-photo-6580404.jpeg?w=800&h=1000&fit=crop"
              alt="Lumina in a luxury Milanese apartment"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
            <div className="absolute bottom-0 left-0 w-full p-8 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent mb-2">
                Project 01
              </p>
              <p className="font-primary font-bold text-2xl">
                Milanese Penthouse
              </p>
            </div>
          </div>

          <div
            data-animation-on-scroll=""
            className="relative h-[400px] md:h-full min-h-[350px] rounded-[2.5rem] overflow-hidden group shadow-card"
          >
            <img
              src="https://images.pexels.com/photos/7439756/pexels-photo-7439756.jpeg?w=800&h=1000&fit=crop"
              alt="Lumina lamp craftsmanship detail"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/40 transition-colors cursor-pointer z-10">
              <div className="w-20 h-20 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/30 hover:scale-110 hover:bg-brand-accent hover:border-brand-accent transition-all duration-500">
                <span className="text-white text-2xl ml-1">▶</span>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/80 via-transparent to-transparent opacity-60" />
            <div className="absolute bottom-0 left-0 w-full p-8 text-white">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent mb-2">
                Atelier Film
              </p>
              <p className="font-primary font-bold text-2xl">
                The Casting Process
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
