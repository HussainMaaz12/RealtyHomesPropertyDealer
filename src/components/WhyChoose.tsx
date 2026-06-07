"use client";

import { motion } from "framer-motion";

const features = [
  {
    number: "01",
    title: "Unrivaled Market Insight",
    description: "We possess an unparalleled understanding of the luxury real estate market, ensuring you make informed and strategic decisions.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 20V10m0 10l-3-3m3 3l3-3m5 3A9 9 0 1112 3a9 9 0 019 18z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Bespoke Curation",
    description: "Our portfolio is meticulously selected. We present only the finest properties that meet our exacting standards of design and provenance.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Discreet Transactions",
    description: "Privacy is paramount. We handle every negotiation and transaction with the utmost confidentiality and professionalism.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Global Network",
    description: "Our extensive connections with high-net-worth individuals and industry leaders worldwide open doors to exclusive opportunities.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    number: "05",
    title: "End-to-End Concierge",
    description: "From initial consultation to final acquisition and beyond, we provide comprehensive support tailored to your every need.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
      </svg>
    ),
  },
  {
    number: "06",
    title: "Architectural Appreciation",
    description: "Our keen eye for architectural significance and design pedigree ensures you invest in properties of enduring value.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
];

export default function WhyChoose() {
  return (
    <section className="bg-[var(--color-brand-white)] py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <p className="text-[11px] md:text-[13px] uppercase tracking-[0.2em] font-semibold text-[var(--color-brand-gold)] mb-6">
            Our Advantage
          </p>
          <h2 className="font-serif font-medium text-4xl md:text-5xl lg:text-6xl text-[var(--color-brand-black)] tracking-tight leading-tight">
            Why Choose Realty Homes
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] as const }}
              className="group p-8 md:p-10 bg-[var(--color-brand-surface)] shadow-[0_10px_40px_rgba(0,0,0,0.03)] flex flex-col h-full hover:-translate-y-1 transition-transform duration-500"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="text-[var(--color-brand-gold)]">
                  {feature.icon}
                </div>
                <span className="text-3xl font-serif font-medium text-neutral-200 group-hover:text-[var(--color-brand-gold)] transition-colors duration-500">
                  {feature.number}
                </span>
              </div>
              <h3 className="font-serif font-medium text-xl md:text-2xl text-[var(--color-brand-black)] mb-4">
                {feature.title}
              </h3>
              <p className="text-[var(--color-brand-gray)] text-base leading-relaxed mt-auto">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
