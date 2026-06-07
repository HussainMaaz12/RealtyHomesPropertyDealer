"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="bg-[var(--color-brand-white)] py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left Column - Info */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
              className="text-[11px] md:text-[13px] uppercase tracking-[0.2em] font-semibold text-[var(--color-brand-gold)] mb-4"
            >
              Get in Touch
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: 0.1 }}
              className="text-4xl md:text-5xl font-serif font-medium tracking-tight text-[var(--color-brand-black)] mb-8"
            >
              Let's Discuss Your Real Estate Goals
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: 0.2 }}
              className="text-lg text-[var(--color-brand-gray)] mb-12 leading-relaxed"
            >
              Whether you are looking to acquire a prestigious estate or seeking expert valuation for your current property, our advisors are at your service.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: 0.3 }}
              className="space-y-6 font-sans"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.15em] font-semibold text-[var(--color-brand-gray)] mb-2">Office</p>
                <p className="text-[var(--color-brand-black)] font-medium">Ludhiana, Punjab<br />India</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.15em] font-semibold text-[var(--color-brand-gray)] mb-2">Contact</p>
                <p className="text-[var(--color-brand-black)] font-medium">+91 6280390481<br />+91 8427775197</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: 0.4 }}
              className="mt-12 w-full h-[250px] bg-neutral-200"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d109744.15016258953!2d75.76624953945952!3d30.90026970725513!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a837462345a7d%3A0x681102348ec60610!2sLudhiana%2C%20Punjab!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-90 contrast-125"
              ></iframe>
            </motion.div>
          </div>

          {/* Right Column - Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: 0.2 }}
          >
            <form className="space-y-12">
              <div className="relative">
                <input 
                  type="text" 
                  id="name"
                  placeholder="Your Name"
                  className="w-full bg-transparent border-b border-[var(--color-brand-gray)] border-opacity-30 py-4 text-[var(--color-brand-black)] focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors placeholder:text-[var(--color-brand-gray)] placeholder:opacity-50"
                />
              </div>
              <div className="relative">
                <input 
                  type="email" 
                  id="email"
                  placeholder="Email Address"
                  className="w-full bg-transparent border-b border-[var(--color-brand-gray)] border-opacity-30 py-4 text-[var(--color-brand-black)] focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors placeholder:text-[var(--color-brand-gray)] placeholder:opacity-50"
                />
              </div>
              <div className="relative">
                <input 
                  type="tel" 
                  id="phone"
                  placeholder="Phone Number (Optional)"
                  className="w-full bg-transparent border-b border-[var(--color-brand-gray)] border-opacity-30 py-4 text-[var(--color-brand-black)] focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors placeholder:text-[var(--color-brand-gray)] placeholder:opacity-50"
                />
              </div>
              <div className="relative">
                <textarea 
                  id="message"
                  rows={3}
                  placeholder="How can we assist you?"
                  className="w-full bg-transparent border-b border-[var(--color-brand-gray)] border-opacity-30 py-4 text-[var(--color-brand-black)] focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors placeholder:text-[var(--color-brand-gray)] placeholder:opacity-50 resize-none"
                ></textarea>
              </div>
              
              <button 
                type="submit"
                className="group flex items-center gap-4 text-[13px] uppercase tracking-[0.2em] font-semibold text-[var(--color-brand-black)] hover:text-[var(--color-brand-gold)] transition-colors"
              >
                Send Message
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
