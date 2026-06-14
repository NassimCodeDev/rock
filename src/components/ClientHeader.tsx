"use client";
import React, { useEffect, useState } from "react";

export default function ClientHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0.1 }
    );

    document.querySelectorAll("section[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* 
        Sticky Navigation 
        Removed shadows, shadow-sm, and glass completely. 
        It is now a flawless border-only transition that maintains high editorial breathing room.
      */}
      <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-700 ${scrolled ? "py-5 bg-background border-b border-basalt/5" : "pt-10 pb-6 bg-transparent"} px-6 md:px-12 lg:px-20 flex items-center justify-between`}>
        <a href="#hero" className="flex flex-col items-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay">
          <span className="font-heading text-2xl md:text-[1.75rem] leading-none text-basalt tracking-tight">AuraStone</span>
          <span className={`font-sans text-[0.55rem] md:text-[0.6rem] tracking-[0.25em] uppercase text-whisper mt-2 font-medium transition-opacity duration-300 ${scrolled ? "opacity-0 h-0 overflow-hidden" : "opacity-100"}`}>Thermal Massage Protocol</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-12 font-sans text-[0.65rem] uppercase text-basalt tracking-[0.15em] font-semibold">
          <a href="#use-cases" className={`transition-colors duration-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay ${activeSection === "use-cases" ? "text-clay" : "text-basalt/60 hover:text-basalt"}`}>Moments</a>
          <a href="#protocol" className={`transition-colors duration-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay ${activeSection === "protocol" ? "text-clay" : "text-basalt/60 hover:text-basalt"}`}>The Science</a>
          <a href="#ritual" className={`transition-colors duration-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay ${activeSection === "ritual" ? "text-clay" : "text-basalt/60 hover:text-basalt"}`}>Protocol</a>
          
          <a href="#acquire" className={`flex items-center gap-4 transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay ${scrolled ? "bg-basalt text-background px-6 py-[0.8rem] text-[0.6rem] tracking-[0.2em] hover:bg-clay" : "text-basalt hover:text-clay"}`}>
            <span>Buy The Set</span>
            {!scrolled && <span className="w-6 h-[1px] bg-basalt inline-block"></span>}
          </a>
        </div>
      </nav>

      {/* Floating Mobile CTA */}
      <div className={`fixed bottom-6 left-6 right-6 z-50 md:hidden transition-all duration-700 ${scrolled ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"}`}>
        <a href="#acquire" aria-label="Add The Complete Thermal Set to Cart" className="flex items-center justify-between bg-basalt text-background w-full px-6 py-[1.15rem] shadow-[0_30px_60px_-10px_rgba(24,24,22,0.4)] text-[0.7rem] uppercase tracking-widest font-sans font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay">
          <span>Add To Cart</span>
          <span className="text-white/60 font-light">$129</span>
        </a>
      </div>
    </>
  );
}
