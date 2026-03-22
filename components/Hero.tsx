'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0A0A0A]">
      {/* Background image with dark overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1600&q=80"
          alt="Zafran Barber Dubai interior"
          fill
          className="object-cover opacity-25"
          priority
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/30" />
      </div>

      {/* Red accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#C0392B] to-transparent z-10 ml-12 md:ml-20 opacity-60" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-20">
        <div className="max-w-3xl">
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-4 mb-8"
          >
            <span className="block w-12 h-px bg-[#C0392B]" />
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#C0392B]">
              Premium Men&apos;s Grooming · DIFC Dubai
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif font-black text-white leading-[0.95] mb-8"
            style={{ fontSize: 'clamp(3.5rem, 9vw, 8rem)' }}
          >
            Crafted
            <br />
            <span className="italic text-[#C0392B]">For</span>
            <br />
            The Modern
            <br />
            <span className="text-[#C8C8C8]">Gentleman</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="text-[#888888] text-lg max-w-md mb-12 leading-relaxed"
          >
            Dubai&apos;s most exclusive barbershop. Where Arabian grooming tradition meets razor-sharp modern precision. Est. 2018, DIFC.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-[#C0392B] text-white px-8 py-4 text-[11px] uppercase tracking-widest hover:bg-[#E74C3C] transition-colors duration-300"
            >
              Book Your Session
              <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-3 border border-[#2A2A2A] text-[#888888] hover:text-white hover:border-[#555555] px-8 py-4 text-[11px] uppercase tracking-widest transition-all duration-300"
            >
              Our Services
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex gap-12 mt-20 pt-12 border-t border-[#1A1A1A]"
          >
            {[
              { num: '8+', label: 'Years in Dubai' },
              { num: '312+', label: 'Five-star reviews' },
              { num: '4', label: 'Master barbers' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-serif font-black text-white text-3xl">{stat.num}</p>
                <p className="text-[10px] uppercase tracking-wider text-[#555555] mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 right-12 flex flex-col items-center gap-2"
      >
        <span className="text-[9px] uppercase tracking-[0.3em] text-[#555555] [writing-mode:vertical-lr]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-12 bg-gradient-to-b from-[#555555] to-transparent"
        />
      </motion.div>
    </section>
  )
}
