"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "The level of service provided was nothing short of extraordinary. They understood our needs before we even articulated them.",
    author: "Elena Rodriguez",
    role: "Property Investor",
  },
  {
    quote: "Finding a home in this competitive market seemed impossible, but their expertise and exclusive network made it seamless.",
    author: "James Harrington",
    role: "CEO, TechFlow",
  },
  {
    quote: "Their attention to detail and uncompromising commitment to excellence redefined our expectations of luxury real estate.",
    author: "Sophia Laurent",
    role: "Architectural Designer",
  },
  {
    quote: "A truly bespoke experience. We were guided with complete transparency, and the result was the perfect estate for our family.",
    author: "Marcus Chen",
    role: "Private Client",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[var(--color-brand-surface)] py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
            className="text-[11px] md:text-[13px] uppercase tracking-[0.2em] font-semibold text-[var(--color-brand-gold)] mb-4"
          >
            Client Stories
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-[var(--color-brand-black)]"
          >
            What Our Clients Say
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: index * 0.1 }}
              className="p-10 shadow-[0_10px_40px_rgba(0,0,0,0.03)] bg-[var(--color-brand-surface)] flex flex-col"
            >
              <Quote className="w-10 h-10 text-[var(--color-brand-gold)] opacity-50 mb-6" />
              <p className="font-serif font-medium text-lg italic text-[var(--color-brand-gray)] mb-8 flex-grow leading-relaxed">
                "{testimonial.quote}"
              </p>
              <div className="w-full h-px bg-[var(--color-brand-gray)] opacity-20 mb-6"></div>
              <div>
                <p className="font-sans font-semibold text-[var(--color-brand-black)] text-base">
                  {testimonial.author}
                </p>
                <p className="font-sans text-[var(--color-brand-gray)] text-sm mt-1">
                  {testimonial.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
