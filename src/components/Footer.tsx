"use client";

import { motion } from "framer-motion";
import Link from "next/link";


export default function Footer() {
  return (
    <footer className="bg-[var(--color-brand-black)] text-white py-16">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Col 1 */}
          <div className="flex flex-col">
            <h4 className="font-serif font-medium text-2xl tracking-tight mb-6">Realty Homes</h4>
            <p className="text-white/60 text-sm leading-relaxed mb-8 max-w-xs">
              Curating exceptional properties for discerning clients worldwide. Experience the pinnacle of luxury real estate.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-white/60 hover:text-[var(--color-brand-gold)] transition-colors text-xs uppercase tracking-widest">
                IG
              </a>
              <a href="#" className="text-white/60 hover:text-[var(--color-brand-gold)] transition-colors text-xs uppercase tracking-widest">
                LI
              </a>
              <a href="#" className="text-white/60 hover:text-[var(--color-brand-gold)] transition-colors text-xs uppercase tracking-widest">
                FB
              </a>
              <a href="#" className="text-white/60 hover:text-[var(--color-brand-gold)] transition-colors text-xs uppercase tracking-widest">
                X
              </a>
            </div>
          </div>

          {/* Col 2 */}
          <div className="flex flex-col">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[var(--color-brand-gold)] mb-6">Properties</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-white/60 hover:text-white transition-colors text-sm">Exclusive Listings</Link></li>
              <li><Link href="#" className="text-white/60 hover:text-white transition-colors text-sm">Off&middot;Market Estates</Link></li>
              <li><Link href="#" className="text-white/60 hover:text-white transition-colors text-sm">Penthouses</Link></li>
              <li><Link href="#" className="text-white/60 hover:text-white transition-colors text-sm">International</Link></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="flex flex-col">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[var(--color-brand-gold)] mb-6">Company</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-white/60 hover:text-white transition-colors text-sm">About Us</Link></li>
              <li><Link href="#" className="text-white/60 hover:text-white transition-colors text-sm">Our Advisors</Link></li>
              <li><Link href="#" className="text-white/60 hover:text-white transition-colors text-sm">Journal</Link></li>
              <li><Link href="#" className="text-white/60 hover:text-white transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div className="flex flex-col">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[var(--color-brand-gold)] mb-6">Newsletter</h4>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Subscribe to receive curated portfolios and market insights.
            </p>
            <form className="relative mt-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email Address"
                className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors placeholder:text-white/40 text-sm"
              />
              <button 
                type="submit"
                className="absolute right-0 top-1/2 -translate-y-1/2 text-[11px] uppercase tracking-[0.1em] font-semibold text-[var(--color-brand-gold)] hover:text-white transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        <div className="w-full h-px bg-white/10 mb-8"></div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs">
            &copy; {new Date().getFullYear()} Realty Homes. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-white/40 hover:text-white transition-colors text-xs">Privacy Policy</Link>
            <Link href="#" className="text-white/40 hover:text-white transition-colors text-xs">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
