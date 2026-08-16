"use client";

import { Lamp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-primary pt-24 text-white relative overflow-hidden border-t border-white-10">
      {/* Footer Top / Testimonial Area */}
      <div className="max-w-7xl mx-auto px-6 pb-24 grid grid-cols-1 md:grid-cols-3 gap-12 items-center relative z-10">
        <div data-animation-on-scroll="">
          <span className="text-brand-accent text-5xl font-primary leading-none">
            &ldquo;
          </span>
          <h3
            className="font-primary text-3xl md:text-4xl leading-snug mt-2"
            data-animate-text=""
          >
            Illuminating spaces in their absolute best light
          </h3>
          <div className="mt-8 bg-brand-accent p-4 inline-block text-brand-primary rounded-lg">
            <span className="text-2xl">💡</span>
          </div>
        </div>

        <div
          className="flex justify-center relative"
          data-animation-on-scroll=""
        >
          <div className="w-64 h-64 rounded-full overflow-hidden border-4 border-white-10 relative">
            <img
              src="https://images.pexels.com/photos/36279913/pexels-photo-36279913.jpeg?w=600&h=600&fit=crop"
              alt="Lead Designer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute bottom-0 right-0 md:right-10 bg-brand-accent rounded-full p-6 text-brand-primary font-bold text-xs uppercase tracking-widest flex flex-col items-center justify-center w-24 h-24 rotate-12 shadow-lg transform translate-y-4">
            <span>View</span>
            <span className="mt-1 text-sm">▶</span>
          </div>
        </div>

        <div className="text-left md:text-right" data-animation-on-scroll="">
          <p className="font-primary italic text-brand-accent text-lg mb-4">
            Our Philosophy
          </p>
          <h3
            className="text-2xl font-light leading-relaxed"
            data-animate-text=""
          >
            We explore heritage every day, defining modern atmosphere.
          </h3>
          <a
            href="#"
            className="inline-block mt-8 border border-white/30 px-6 py-3 text-[11px] font-bold uppercase tracking-widest hover:bg-white hover:text-brand-primary transition-colors duration-300"
          >
            Read Journal
          </a>
        </div>
      </div>

      {/* Footer Marquee */}
      <div className="py-6 border-y bg-black border-white-10 text-white-60 marquee-container flex items-center">
        <div className="marquee-content font-primary text-lg tracking-wider uppercase flex items-center gap-8">
          {[
            "Hand Finished",
            "FSC Certified Wood",
            "Solid Brass",
            "Hand-Blown Glass",
            "5-Year Warranty",
            "Hand Finished",
            "FSC Certified Wood",
            "Solid Brass",
            "Hand-Blown Glass",
            "5-Year Warranty",
          ].map((item, i) => (
            <span key={i} className="flex items-center gap-8">
              {item} <span className="text-brand-accent text-xs">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="bg-brand-primary py-16 px-6 md:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white-10 pb-12">
          <div>
            <p className="text-xs font-bold text-brand-accent uppercase tracking-widest mb-6">
              Ateliers
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="border border-white-20 rounded-full px-4 py-2 text-[10px] font-bold uppercase hover:bg-white-10 cursor-pointer transition">
                London
              </div>
              <div className="border border-white-20 rounded-full px-4 py-2 text-[10px] font-bold uppercase hover:bg-white-10 cursor-pointer transition">
                Paris
              </div>
              <div className="bg-brand-accent text-brand-primary rounded-full px-4 py-2 text-[10px] font-bold uppercase">
                Porto HQ
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-brand-accent uppercase tracking-widest mb-6">
              Socials
            </p>
            <div className="flex gap-4">
              {["Instagram", "Pinterest", "LinkedIn"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="border border-white-20 text-white rounded-full p-2 hover:bg-white-10 cursor-pointer transition text-sm"
                >
                  {social.charAt(0)}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="text-xs font-bold text-brand-accent uppercase tracking-widest mb-6">
              Newsletter
            </p>
            <div className="flex border-b border-white-20 pb-2">
              <input
                type="email"
                placeholder="Get design updates &amp; early access..."
                className="bg-transparent w-full outline-none text-white placeholder-white-40 font-light text-sm"
              />
              <button className="text-xs font-bold uppercase hover:text-brand-accent transition tracking-widest">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] text-white-40 uppercase tracking-widest">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <Lamp className="w-4 h-4 text-brand-accent" />
            <span className="text-white font-bold">
              Lumina Lighting Atelier
            </span>
          </div>
          <p>&copy; 2024 Lumina. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
