"use client";

import { useState } from "react";
import { List, X, Lamp } from "lucide-react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-border-light/40">
        <nav className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          {/* Menu Toggle */}
          <button
            onClick={() => setMenuOpen(true)}
            className="p-3 hover:bg-brand-secondary rounded-full transition-colors flex items-center justify-center group"
          >
            <List className="w-6 h-6 text-brand-primary group-hover:text-brand-accent transition-colors" />
          </button>

          {/* Centered Logo */}
          <a
            href="/"
            className="flex flex-col items-center group absolute left-1/2 -translate-x-1/2"
          >
            <Lamp className="w-6 h-6 mb-1 text-brand-accent group-hover:scale-110 transition-transform duration-500" />
            <span className="text-xl font-bold text-brand-primary tracking-[0.25em] uppercase">
              Lumina
            </span>
          </a>

          {/* CTA Button */}
          <a
            href="#collections"
            className="hidden md:inline-block bg-brand-primary hover:bg-brand-accent text-white px-8 py-3 rounded-full font-bold text-[11px] uppercase tracking-[0.15em] shadow-lg transition-all transform hover:scale-105 active:scale-95"
          >
            Shop Now
          </a>
        </nav>
      </header>

      {/* Fullscreen Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-brand-primary z-[60] flex flex-col items-center justify-center space-y-12 transition-all duration-500 ${
          menuOpen
            ? "opacity-100 pointer-events-auto visible"
            : "opacity-0 pointer-events-none invisible"
        }`}
      >
        <button
          onClick={() => setMenuOpen(false)}
          className="absolute top-8 left-6 p-3 hover:bg-white/10 rounded-full transition-colors"
        >
          <X className="w-8 h-8 text-white" />
        </button>

        <div className="flex flex-col items-center space-y-8 text-center">
          {["Home", "Collections", "The Atelier", "Our Story", "Journal"].map(
            (item) => (
              <a
                key={item}
                href={item === "Home" ? "/" : `#${item.toLowerCase().replace(" ", "-")}`}
                onClick={() => setMenuOpen(false)}
                className="text-5xl font-primary font-bold text-white hover:text-brand-accent transition-colors menu-link"
              >
                {item}
              </a>
            )
          )}
          <div className="pt-6">
            <a
              href="#collections"
              onClick={() => setMenuOpen(false)}
              className="bg-brand-accent hover:bg-white text-brand-primary px-10 py-4 rounded-full font-bold text-[13px] uppercase tracking-[0.2em] shadow-xl transition-all transform hover:scale-105 active:scale-95 menu-link inline-block"
            >
              Shop Now
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center gap-6 pt-12">
          <p className="text-[11px] font-bold text-brand-accent uppercase tracking-widest">
            Follow Our Story
          </p>
          <div className="flex gap-8">
            {["Instagram", "Pinterest", "Behance"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-white/40 hover:text-white transition-colors text-lg"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
