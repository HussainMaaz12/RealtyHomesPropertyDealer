"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutConsultants() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section className="bg-[var(--color-brand-surface)] py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Image with offset and overlay */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="relative"
          >
            {/* Gold Accent Box */}
            <motion.div
              variants={itemVariants}
              className="absolute -top-6 -left-6 w-3/4 h-full border border-[var(--color-brand-gold)] opacity-30 z-0 hidden md:block"
            ></motion.div>

            {/* Main Image */}
            <motion.div
              variants={itemVariants}
              className="relative z-10 w-full aspect-[3/4] md:w-[90%] md:ml-auto overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.08)]"
            >
              {/* Fallback color while image loads */}
              <div className="absolute inset-0 bg-neutral-200"></div>
              <Image
                src="/images/luxury-interior.png"
                alt="Luxury Interior"
                fill
                className="object-cover transition-transform duration-1000 hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </motion.div>

            {/* Overlapping Info Box */}
            <motion.div
              variants={itemVariants}
              className="absolute -bottom-8 right-0 md:-right-8 bg-[var(--color-brand-white)] p-6 md:p-8 shadow-[0_20px_40px_rgba(0,0,0,0.06)] z-20 w-[80%] md:w-auto"
            >
              <h3 className="font-serif font-medium text-xl md:text-2xl text-[var(--color-brand-black)] mb-1">
                Shashi &amp; Abhishek
              </h3>
              <p className="text-[11px] md:text-[13px] uppercase tracking-[0.2em] font-semibold text-[var(--color-brand-gold)]">
                Founding Partners
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column: Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="flex flex-col justify-center"
          >
            <motion.p
              variants={itemVariants}
              className="text-[11px] md:text-[13px] uppercase tracking-[0.2em] font-semibold text-[var(--color-brand-gold)] mb-6"
            >
              About Us
            </motion.p>
            <motion.h2
              variants={itemVariants}
              className="font-serif font-medium text-4xl md:text-5xl lg:text-6xl text-[var(--color-brand-black)] tracking-tight mb-8 leading-tight"
            >
              Your Trusted Real Estate Partners
            </motion.h2>

            <motion.div variants={itemVariants} className="space-y-6">
              <p className="text-[var(--color-brand-gray)] text-base md:text-lg leading-relaxed">
                With a passion for excellence and an uncompromising commitment to detail, we have curated a portfolio of the most exclusive properties in the region. Our approach transcends traditional real estate, offering a bespoke advisory experience tailored to your unique lifestyle aspirations and investment goals.
              </p>
              <p className="text-[var(--color-brand-gray)] text-base md:text-lg leading-relaxed">
                We believe that true luxury is defined not just by the aesthetics of a property, but by the seamless, discreet, and highly personalized service that accompanies its acquisition. Allow us to guide you home.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-neutral-200"
            >
              <div>
                <p className="text-4xl font-serif font-medium text-[var(--color-brand-gold)] mb-2">
                  15+
                </p>
                <p className="text-sm text-[var(--color-brand-gray)]">
                  Years of Experience
                </p>
              </div>
              <div>
                <p className="text-4xl font-serif font-medium text-[var(--color-brand-gold)] mb-2">
                  $500M
                </p>
                <p className="text-sm text-[var(--color-brand-gray)]">
                  Sales Volume
                </p>
              </div>
              <div>
                <p className="text-4xl font-serif font-medium text-[var(--color-brand-gold)] mb-2">
                  250+
                </p>
                <p className="text-sm text-[var(--color-brand-gray)]">
                  Happy Families
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
