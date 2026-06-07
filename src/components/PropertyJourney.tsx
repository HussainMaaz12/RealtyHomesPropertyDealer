"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Initial Consultation",
    description: "A private meeting to understand your unique vision, lifestyle preferences, and specific property requirements.",
  },
  {
    number: "02",
    title: "Curated Selection",
    description: "We present a meticulously tailored portfolio of exclusive properties that match your discerning criteria.",
  },
  {
    number: "03",
    title: "Property Viewing",
    description: "Guided private tours of selected homes, providing expert insights into architecture, design, and investment value.",
  },
  {
    number: "04",
    title: "Seamless Acquisition",
    description: "Expert negotiation and comprehensive support through the closing process to ensure a flawless transition.",
  },
];

export default function PropertyJourney() {
  return (
    <section className="bg-[var(--color-brand-white)] py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
            className="text-[11px] md:text-[13px] uppercase tracking-[0.2em] font-semibold text-[var(--color-brand-gold)] mb-4"
          >
            Process
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-[var(--color-brand-black)]"
          >
            The Realty Homes Journey
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: index * 0.1 }}
              className="flex flex-col"
            >
              <div className="text-6xl font-serif font-medium text-[var(--color-brand-gold)] opacity-30 mb-6">
                {step.number}
              </div>
              <h3 className="font-serif font-medium text-2xl text-[var(--color-brand-black)] mb-4">
                {step.title}
              </h3>
              <p className="font-sans text-base text-[var(--color-brand-gray)] leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
