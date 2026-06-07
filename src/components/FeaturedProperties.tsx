"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const PROPERTIES = [
  {
    id: 1,
    title: "The Belvedere Estate",
    location: "Beverly Hills, CA",
    price: "$24,500,000",
    image: "/images/property-1.png",
    beds: 6,
    baths: 8,
    sqft: "12,400",
  },
  {
    id: 2,
    title: "Oceanfront Villa",
    location: "Malibu, CA",
    price: "$18,250,000",
    image: "/images/property-2.png",
    beds: 5,
    baths: 6,
    sqft: "8,900",
  },
  {
    id: 3,
    title: "Penthouse Symphony",
    location: "Manhattan, NY",
    price: "$32,000,000",
    image: "/images/property-3.png",
    beds: 4,
    baths: 5,
    sqft: "6,200",
  },
];

export default function FeaturedProperties() {
  return (
    <section className="bg-[var(--color-brand-white)] py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Header */}
        <motion.div
          className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
        >
          <div>
            <span className="block text-[11px] md:text-[13px] uppercase tracking-[0.2em] font-semibold text-[var(--color-brand-gold)] mb-4">
              Curated Portfolio
            </span>
            <h2 className="font-serif font-medium text-4xl md:text-5xl lg:text-6xl tracking-tight text-[var(--color-brand-black)] leading-tight">
              Featured Properties
            </h2>
          </div>
          <button className="text-[13px] uppercase tracking-[0.1em] font-medium text-[var(--color-brand-black)] border-b border-[var(--color-brand-black)] pb-1 hover:text-[var(--color-brand-gold)] hover:border-[var(--color-brand-gold)] transition-colors duration-300 whitespace-nowrap">
            View All Properties
          </button>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {PROPERTIES.map((property, index) => (
            <motion.article
              key={property.id}
              className="bg-[var(--color-brand-surface)] rounded-none shadow-[0_10px_40px_rgba(0,0,0,0.03)] group overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] as const }}
            >
              {/* Image Container */}
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <Image
                  src={property.image}
                  alt={property.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute top-4 right-4 bg-[var(--color-brand-surface)] px-4 py-2 shadow-sm z-10">
                  <span className="text-[11px] uppercase tracking-[0.15em] font-medium text-[var(--color-brand-black)]">
                    For Sale
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="font-serif font-medium text-2xl text-[var(--color-brand-black)] mb-2 group-hover:text-[var(--color-brand-gold)] transition-colors duration-300">
                  {property.title}
                </h3>
                <p className="text-[var(--color-brand-gray)] text-sm mb-6 font-light">
                  {property.location}
                </p>
                
                <div className="flex items-center gap-3 text-sm text-[var(--color-brand-gray)] font-light mb-6">
                  <span>{property.beds} Beds</span>
                  <span className="text-[var(--color-brand-gold)]">&middot;</span>
                  <span>{property.baths} Baths</span>
                  <span className="text-[var(--color-brand-gold)]">&middot;</span>
                  <span>{property.sqft} Sq Ft</span>
                </div>

                <div className="pt-6 border-t border-[var(--color-brand-gray-light)] flex justify-between items-center">
                  <span className="font-sans text-xl text-[var(--color-brand-gold)] font-medium">
                    {property.price}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.1em] text-[var(--color-brand-black)] font-medium underline underline-offset-4 decoration-[var(--color-brand-gray-light)] group-hover:decoration-[var(--color-brand-gold)] transition-colors duration-300">
                    Explore
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
