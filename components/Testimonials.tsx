'use client'

import { motion } from 'framer-motion'

const testimonials = [
  {
    name: 'Omar Al Rashidi',
    role: 'Investment Director, DIFC',
    text: "I've been coming to Zafran every two weeks for three years. The Royal Shave is a ritual I look forward to every time. No barbershop in Dubai comes close.",
    rating: 5,
    initial: 'O',
  },
  {
    name: 'James Whitfield',
    role: 'Partner, McKinsey & Co.',
    text: "Walked in before a major board meeting, walked out looking like I owned the room. The barbers here understand precision. Truly the best in Dubai.",
    rating: 5,
    initial: 'J',
  },
  {
    name: 'Khalid Al Mansouri',
    role: 'CEO, Mansouri Group',
    text: "The VIP package is worth every dirham. Arabic coffee while they work, zero rush, perfect results every time. It's not just a haircut — it's an experience.",
    rating: 5,
    initial: 'K',
  },
  {
    name: 'Rami Khoury',
    role: 'Creative Director, JWT Dubai',
    text: "Finally a barbershop that gets it. The craft, the atmosphere, the attention to detail — Zafran is in a completely different league. My go-to since day one.",
    rating: 5,
    initial: 'R',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-32 bg-[#0D0D0D] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="block w-12 h-px bg-[#C0392B]" />
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#C0392B]">Client Reviews</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="font-serif font-black text-white" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.1 }}>
              What They Say<span className="text-[#C0392B]">.</span>
            </h2>
            <div className="flex items-center gap-4">
              {[1,2,3,4,5].map(i => (
                <svg key={i} width="16" height="16" fill="#C0392B" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
              <span className="text-[#888888] text-sm">4.9 / 5 (312 reviews)</span>
            </div>
          </div>
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#111111] border border-[#1A1A1A] p-8 hover:border-[#C0392B]/20 transition-colors duration-500 group"
            >
              {/* Quote mark */}
              <p className="font-serif text-7xl text-[#C0392B]/15 leading-none mb-4 group-hover:text-[#C0392B]/25 transition-colors duration-500">&ldquo;</p>

              <p className="text-[#888888] text-sm leading-relaxed mb-8 -mt-4">
                {t.text}
              </p>

              <div className="flex items-center gap-4 pt-6 border-t border-[#1A1A1A]">
                {/* Avatar */}
                <div className="w-10 h-10 bg-[#C0392B] flex items-center justify-center flex-shrink-0">
                  <span className="font-serif font-black text-white text-base">{t.initial}</span>
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{t.name}</p>
                  <p className="text-[#444444] text-[11px] tracking-wide">{t.role}</p>
                </div>
                <div className="ml-auto flex gap-1">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <svg key={j} width="10" height="10" fill="#C0392B" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google Maps CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#444444] hover:text-[#C0392B] text-xs uppercase tracking-widest transition-colors duration-200"
          >
            Read all 312 reviews on Google →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
