'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function About() {
  return (
    <section id="about" className="py-32 bg-[#0D0D0D] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
          {/* Image column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800&q=80"
                alt="Master barber at Zafran"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              {/* Red corner accent */}
              <div className="absolute top-0 left-0 w-12 h-12 border-l-2 border-t-2 border-[#C0392B]" />
              <div className="absolute bottom-0 right-0 w-12 h-12 border-r-2 border-b-2 border-[#C0392B]" />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute -right-6 -bottom-6 bg-[#C0392B] p-6 w-28 h-28 flex flex-col items-center justify-center"
            >
              <span className="font-serif font-black text-white text-2xl leading-none">Est.</span>
              <span className="font-serif font-black text-white text-2xl leading-none">2018</span>
            </motion.div>
          </motion.div>

          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="block w-12 h-px bg-[#C0392B]" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#C0392B]">Our Story</span>
            </div>

            <h2 className="font-serif font-black text-white mb-8" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1.1 }}>
              The Craft of
              <br />
              <span className="italic text-[#C0392B]">True Grooming</span>
            </h2>

            <div className="space-y-5 text-[#555555] text-sm leading-relaxed">
              <p>
                Zafran Barber was born from a simple belief: every man deserves to look and feel extraordinary. Founded in 2018 in the heart of DIFC, we brought the ancient art of Arabian barbering into one of the world&apos;s most dynamic cities.
              </p>
              <p>
                Our master barbers have trained across London, Beirut, and Milan, combining heritage techniques — the straight razor, the hot towel, the precise fade — with contemporary style sensibilities suited to Dubai&apos;s global clientele.
              </p>
              <p>
                We don&apos;t cut hair. We shape identities.
              </p>
            </div>

            {/* Values */}
            <div className="grid grid-cols-2 gap-6 mt-12">
              {[
                { icon: '✦', label: 'Precision', desc: 'Every cut calculated to the millimeter' },
                { icon: '◆', label: 'Heritage', desc: 'Traditional Arabian grooming rituals' },
                { icon: '●', label: 'Premium', desc: 'Only the finest tools and products' },
                { icon: '▲', label: 'Discretion', desc: 'A private sanctuary in the city' },
              ].map((v) => (
                <div key={v.label} className="group">
                  <p className="text-[#C0392B] text-sm mb-1">{v.icon} <span className="text-[#888888] uppercase tracking-wider text-[10px]">{v.label}</span></p>
                  <p className="text-[#444444] text-xs leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 mt-10 bg-transparent border border-[#C0392B] text-[#C0392B] hover:bg-[#C0392B] hover:text-white px-8 py-4 text-[11px] uppercase tracking-widest transition-all duration-300"
            >
              Meet the Team
              <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
