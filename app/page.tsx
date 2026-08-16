import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Collections from "@/components/Collections";
import Testimonials from "@/components/Testimonials";
import WhyLumina from "@/components/WhyLumina";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="font-secondary bg-neutral-background text-text-primary overflow-x-hidden min-h-screen flex flex-col w-full relative">
      <Header />
      <main className="flex-grow pt-24">
        <Hero />
        <Stats />
        <Collections />
        <Testimonials />
        <WhyLumina />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
