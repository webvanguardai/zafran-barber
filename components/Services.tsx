'use client'

import { motion } from 'framer-motion'

const services = [
  {
    id: '01',
    name: 'Signature Haircut',
    description: 'Precision cut tailored to your face shape and lifestyle. Includes consultation, shampoo, cut, and style.',
    price: 'AED 150',
    duration: '45 min',
    popular: false,
  },
  {
    id: '02',
    name: 'Royal Hot Towel Shave',
    description: 'A straight-razor ritual. Hot towel prep, pre-shave oil, single-blade cut, cold compress, post-shave balm.',
    price: 'AED 200',
    duration: '60 min',
    popular: true,
  },
  {
    id: '03',
    name: 'Beard Sculpt & Condition',
    description: 'Shape, define, trim, and treat your beard. Ends with premium beard oil for hydrated, healthy growth.',
    price: 'AED 120',
    duration: '30 min',
    popular: false,
  },
  {
    id: '04',
    name: 'Cut + Beard Combo',
    description: 'The essential duo: signature haircut paired with beard sculpting for a complete, polished look.',
    price: 'AED 250',
    duration: '75 min',
    popular: false,
  },
  {
    id: '05',
    name: 'Scalp & Hair Treatment',
    description: 'Deep conditioning scalp massage and protein treatment. Targets thinning, dryness, and dandruff.',
    price: 'AED 180',
    duration: '50 min',
    popular: false,
  },
  {
    id: '06',
    name: 'VIP Full Experience',
    description: 'The complete Zafran ritual: haircut, royal shave, beard treatment, scalp massage, and complimentary Arabic coffee.',
    price: 'AED 550',
    duration: '2.5 hrs',
    popular: true,
  },
]

export default function Services() {
  return (
    <section id="services" className="py-32 bg-[#0A0A0A]">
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
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#C0392B]">What We Offer</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
            <h2 className="font-serif font-black text-white" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.1 }}>
              The Services<span className="text-[#C0392B]">.</span>
            </h2>
            <p className="text-[#555555] text-sm leading-relaxed max-w-md">
              Every service at Zafran is a ritual — unhurried, deliberate, and executed with the tools and technique of a true craftsman.
            </p>
          </div>
        </motion.div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#1A1A1A]">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`relative p-8 group transition-colors duration-300 ${
                service.popular ? 'bg-[#181818]' : 'bg-[#111111] hover:bg-[#141414]'
              }`}
            >
              {service.popular && (
                <div className="absolute top-4 right-4 bg-[#C0392B] text-white text-[9px] uppercase tracking-wider px-2.5 py-1">
                  Popular
                </div>
              )}

              <p className="font-serif font-black text-[#2A2A2A] text-6xl mb-6 leading-none group-hover:text-[#C0392B]/10 transition-colors duration-500">
                {service.id}
              </p>

              <h3 className="font-serif font-bold text-white text-xl mb-3 group-hover:text-[#C0392B] transition-colors duration-300">
                {service.name}
              </h3>

              <p className="text-[#555555] text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              <div className="flex items-end justify-between pt-6 border-t border-[#1A1A1A]">
                <div>
                  <p className="font-serif font-black text-[#C0392B] text-2xl">{service.price}</p>
                  <p className="text-[10px] uppercase tracking-wider text-[#444444] mt-1">{service.duration}</p>
                </div>
                <a
                  href="#contact"
                  className="text-[10px] uppercase tracking-wider text-[#555555] hover:text-[#C0392B] transition-colors duration-200 flex items-center gap-1.5"
                >
                  Book
                  <svg width="10" height="10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-[#444444] text-xs mt-8 tracking-wide"
        >
          All prices in UAE Dirhams (AED) · Includes consultation · Walk-ins welcome, appointments preferred
        </motion.p>
      </div>
    </section>
  )
}
