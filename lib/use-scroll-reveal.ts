"use client";

import { useEffect } from "react";

export function useScrollReveal() {
  useEffect(() => {
    // Word-by-Word Text Animation Setup
    const animateTextElements = document.querySelectorAll("[data-animate-text]");
    animateTextElements.forEach((el) => {
      const text = el.textContent || "";
      el.innerHTML = "";
      const words = text.split(/(\s+)/);
      words.forEach((word: string, index: number) => {
        if (word === "\n") {
          el.appendChild(document.createElement("br"));
          return;
        }
        if (word.trim() === "") {
          el.appendChild(document.createTextNode(word));
          return;
        }
        const span = document.createElement("span");
        span.textContent = word;
        span.className = "word-reveal";
        span.style.transitionDelay = `${index * 0.04}s`;
        el.appendChild(span);
      });
    });

    // Intersection Observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.hasAttribute("data-animation-on-scroll")) {
              entry.target.classList.add("animate-on-scroll-visible");
            }
            const words = entry.target.querySelectorAll(".word-reveal");
            if (words.length > 0) {
              words.forEach((word) => word.classList.add("visible"));
            } else if (entry.target.classList.contains("word-reveal")) {
              entry.target.classList.add("visible");
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll("[data-animation-on-scroll]").forEach((el) => {
      el.classList.add("animate-on-scroll-hidden");
      observer.observe(el);
    });

    document.querySelectorAll("[data-animate-text]").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);
}
