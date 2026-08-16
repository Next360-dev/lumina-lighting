"use client";

const stats = [
  { value: "5 Year", label: "Warranty" },
  { value: "100%", label: "Sustainable Wood" },
  { value: "Crafted", label: "In Portugal" },
  { value: "Free", label: "EU Shipping" },
];

export default function Stats() {
  return (
    <section id="about" className="py-24 bg-brand-secondary border-y border-border-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
          {stats.map((stat) => (
            <div key={stat.label} data-animation-on-scroll="">
              <p className="text-brand-accent text-3xl font-primary italic mb-2">
                {stat.value}
              </p>
              <h3 className="text-sm font-bold uppercase tracking-widest text-text-primary">
                {stat.label}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
