"use client";

import { motion } from "framer-motion";

const opportunities = [
  {
    title: "Prime Commercial Portfolios",
    description: "High-yield commercial assets in emerging financial districts. Capitalize on the growing demand for premium office and retail spaces.",
    roi: 12.5,
    duration: "5-7 Years",
    progress: 75,
  },
  {
    title: "Luxury Residential Developments",
    description: "Exclusive pre-market access to landmark residential towers. Secure preferred pricing on ultra-luxury penthouses and apartments.",
    roi: 15.0,
    duration: "3-5 Years",
    progress: 40,
  },
  {
    title: "Boutique Hospitality Ventures",
    description: "Invest in bespoke resort and hotel properties in high-demand tourist destinations, offering both capital appreciation and operational yields.",
    roi: 18.2,
    duration: "7-10 Years",
    progress: 60,
  },
  {
    title: "Strategic Land Banking",
    description: "Acquisition of prime undeveloped parcels in the path of urban expansion, yielding substantial long-term returns as development encroaches.",
    roi: 22.0,
    duration: "10+ Years",
    progress: 25,
  },
];

export default function InvestmentOpportunities() {
  return (
    <section className="bg-[var(--color-brand-black)] text-[var(--color-brand-white)] py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
          className="mb-16 md:mb-24"
        >
          <p className="text-[11px] md:text-[13px] uppercase tracking-[0.2em] font-semibold text-[var(--color-brand-gold)] mb-6">
            Wealth Creation
          </p>
          <h2 className="font-serif font-medium text-4xl md:text-5xl lg:text-6xl tracking-tight leading-tight max-w-3xl">
            Investment Opportunities
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {opportunities.map((opp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] as const }}
              className="bg-[var(--color-brand-dark-surface)] p-8 md:p-10 border border-white/5 hover:border-[var(--color-brand-gold)]/30 transition-colors duration-500 flex flex-col h-full"
            >
              <h3 className="font-serif font-medium text-2xl md:text-3xl mb-4">
                {opp.title}
              </h3>
              <p className="text-neutral-400 text-base leading-relaxed mb-10 flex-grow">
                {opp.description}
              </p>

              <div className="space-y-6">
                <div className="flex justify-between items-end border-b border-white/10 pb-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-widest text-neutral-500 mb-1">Projected ROI</p>
                    <p className="font-serif font-medium text-2xl text-[var(--color-brand-gold)]">{opp.roi}%</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] uppercase tracking-widest text-neutral-500 mb-1">Hold Period</p>
                    <p className="font-serif font-medium text-xl">{opp.duration}</p>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-neutral-400 uppercase tracking-wider">Funded</span>
                    <span className="text-[var(--color-brand-gold)]">{opp.progress}%</span>
                  </div>
                  <div className="w-full h-1 bg-white/10 relative overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${opp.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
                      className="absolute top-0 left-0 h-full bg-[var(--color-brand-gold)]"
                    ></motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
