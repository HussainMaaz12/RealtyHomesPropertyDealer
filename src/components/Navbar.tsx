"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        scrolled
          ? "bg-white/95 backdrop-blur-md text-[var(--color-brand-black)] border-b border-[var(--color-brand-gray-light)] shadow-sm py-4"
          : "bg-transparent text-white py-6"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="group flex flex-col justify-center"
        >
          <span className="font-serif text-2xl md:text-3xl tracking-tight uppercase flex items-center gap-1.5 leading-none">
            <span className="font-bold">Realty</span>
            <span className="font-light text-[var(--color-brand-gold)]">Homes</span>
          </span>
          <span className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] font-medium mt-1.5 text-inherit opacity-60 group-hover:opacity-100 transition-opacity duration-500">
            Luxury Real Estate
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          {["Properties", "Developments", "Services", "About", "Contact"].map((item) => (
            <Link
              key={item}
              href={`/${item.toLowerCase()}`}
              className={`text-[13px] uppercase tracking-[0.1em] font-medium transition-colors duration-300 hover:text-[var(--color-brand-gold)] ${
                scrolled ? "text-[var(--color-brand-black)]" : "text-white"
              }`}
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Link
            href="/contact"
            className={`px-6 py-3 text-[13px] uppercase tracking-[0.1em] font-medium transition-all duration-300 border ${
              scrolled
                ? "border-[var(--color-brand-black)] text-[var(--color-brand-black)] hover:bg-[var(--color-brand-black)] hover:text-[var(--color-brand-surface)]"
                : "border-white text-white hover:bg-white hover:text-black"
            }`}
          >
            Inquire Now
          </Link>
        </div>

        {/* Mobile Menu Toggle (simplified for aesthetics) */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex flex-col justify-center items-center gap-[6px] w-8 h-8 z-[60]"
        >
          <span
            className={`block h-[1px] w-full transition-transform duration-300 origin-center ${
              mobileMenuOpen ? "rotate-45 translate-y-[7px] bg-[var(--color-brand-black)]" : scrolled ? "bg-[var(--color-brand-black)]" : "bg-white"
            }`}
          />
          <span
            className={`block h-[1px] w-full transition-opacity duration-300 ${
              mobileMenuOpen ? "opacity-0" : "opacity-100"
            } ${scrolled ? "bg-[var(--color-brand-black)]" : "bg-white"}`}
          />
          <span
            className={`block h-[1px] transition-all duration-300 origin-center ${
              mobileMenuOpen ? "w-full -rotate-45 -translate-y-[7px] bg-[var(--color-brand-black)]" : `w-3/4 self-end ${scrolled ? "bg-[var(--color-brand-black)]" : "bg-white"}`
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-white/95 backdrop-blur-xl flex flex-col items-center justify-center min-h-screen">
          <nav className="flex flex-col items-center gap-8">
            {["Properties", "Developments", "Services", "About", "Contact"].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-serif text-[var(--color-brand-black)] hover:text-[var(--color-brand-gold)] transition-colors duration-300"
              >
                {item}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-8 px-8 py-4 border border-[var(--color-brand-black)] text-[var(--color-brand-black)] text-[13px] uppercase tracking-[0.1em] font-medium hover:bg-[var(--color-brand-black)] hover:text-white transition-colors duration-300"
            >
              Inquire Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
