"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full bg-[var(--color-brand-black)] text-white flex flex-col justify-center items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          initial={{ scale: 1 }}
          animate={{ scale: 1.1 }}
          transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
          className="relative w-full h-full"
        >
          <Image
            src="/images/hero-bg.png"
            alt="Luxury Real Estate"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/80 pointer-events-none" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 text-center flex flex-col items-center justify-center pt-24">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.2, delayChildren: 0.2 },
            },
          }}
        >
          <motion.span 
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
            }}
            className="block text-[11px] md:text-[13px] uppercase tracking-[0.2em] font-semibold text-[var(--color-brand-gold)] mb-6"
          >
            Exclusive Real Estate
          </motion.span>
          
          <motion.h1 
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
            }}
            className="text-5xl md:text-7xl font-serif font-medium tracking-tight leading-[1.1] max-w-5xl mx-auto"
          >
            Discover Unparalleled <span className="text-[var(--color-brand-gold)] italic">Luxury</span> &amp; Prime <span className="text-[var(--color-brand-gold)] italic">Investment</span>
          </motion.h1>
          
          <motion.p 
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
            }}
            className="text-lg md:text-xl font-sans text-neutral-300 font-light mt-6 max-w-2xl mx-auto leading-relaxed"
          >
            Curating exceptional properties for discerning clients. Experience the pinnacle of sophisticated living and architectural brilliance.
          </motion.p>

          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
            }}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <button className="px-8 py-4 bg-[var(--color-brand-gold)] text-[var(--color-brand-black)] text-[13px] uppercase tracking-[0.1em] font-medium hover:bg-white transition-colors duration-500 w-full sm:w-auto">
              View Portfolio
            </button>
            <button className="px-8 py-4 border border-white text-white text-[13px] uppercase tracking-[0.1em] font-medium hover:bg-white hover:text-[var(--color-brand-black)] transition-colors duration-500 w-full sm:w-auto">
              Contact an Agent
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <span className="text-[11px] uppercase tracking-[0.2em] text-neutral-400">Scroll</span>
        <div className="w-[1px] h-12 bg-neutral-600 relative overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 w-full h-full bg-[var(--color-brand-gold)]"
            initial={{ y: "-100%" }}
            animate={{ y: "100%" }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
