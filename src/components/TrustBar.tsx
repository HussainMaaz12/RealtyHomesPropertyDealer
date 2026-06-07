"use client";

import { motion } from "framer-motion";
import { Home, Building2, Key, MapPin, Landmark } from "lucide-react";

const TRUST_ITEMS = [
  { icon: Home, label: "Luxury Homes" },
  { icon: Building2, label: "Commercial" },
  { icon: Landmark, label: "Estates" },
  { icon: MapPin, label: "Prime Locations" },
  { icon: Key, label: "Turnkey Access" },
];

export default function TrustBar() {
  return (
    <section className="bg-[var(--color-brand-surface)] text-[var(--color-brand-black)] py-12 border-b border-[var(--color-brand-gray-light)]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex flex-wrap items-start justify-center gap-10 md:gap-4 md:justify-between">
          {TRUST_ITEMS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                className="flex flex-col items-center text-center group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] as const }}
              >
                <div className="p-4 rounded-full bg-transparent transition-transform duration-500 group-hover:-translate-y-2">
                  <Icon
                    size={36}
                    strokeWidth={1}
                    className="text-[var(--color-brand-gold)]"
                  />
                </div>
                <span className="text-[11px] md:text-[13px] tracking-wide uppercase text-[var(--color-brand-gray)] mt-2 font-medium">
                  {item.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
