"use client";

import { motion } from "framer-motion";

export default function PremiumCTA() {
  return (
    <section className="relative bg-[var(--color-brand-black)] py-32 md:py-40 overflow-hidden">
      {/* Background Image & Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/city-skyline.png')" }}
      />
      <div className="absolute inset-0 z-0 bg-black/80" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 text-center flex flex-col items-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
          className="text-5xl md:text-6xl font-serif font-medium tracking-tight text-white mb-10 max-w-4xl"
        >
          Ready to find your dream property?
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: 0.1 }}
        >
          <a
            href="#contact"
            className="inline-block px-10 py-5 bg-[var(--color-brand-gold)] text-white text-sm uppercase tracking-[0.2em] font-semibold hover:bg-white hover:text-[var(--color-brand-black)] transition-colors duration-300"
          >
            Schedule a Consultation
          </a>
        </motion.div>
      </div>
    </section>
  );
}
