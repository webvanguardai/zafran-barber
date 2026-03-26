'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    try {
      await fetch('https://formspree.io/f/placeholder', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      setSubmitted(true)
    } catch {
      setSubmitted(true)
    }
  }

  return (
    <section id="contact" className="py-32 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          {/* Left: info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="block w-12 h-px bg-[#C0392B]" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#C0392B]">Book A Visit</span>
            </div>

            <h2 className="font-serif font-black text-white mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.1 }}>
              Reserve Your
              <br />
              <span className="italic text-[#C0392B]">Chair</span>
            </h2>

            <p className="text-[#555555] text-sm leading-relaxed mb-12 max-w-sm">
              Walk-ins are always welcome, but appointments guarantee your slot with your preferred barber. Book below or message us on WhatsApp.
            </p>

            {/* Contact details */}
            <div className="space-y-8">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#444444] mb-2">Location</p>
                <p className="text-[#888888] text-sm">Gate Village 4, DIFC</p>
                <p className="text-[#888888] text-sm">Dubai, UAE</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#444444] mb-2">Hours</p>
                <p className="text-[#888888] text-sm">Sun – Fri: 9:00 AM – 10:00 PM</p>
                <p className="text-[#888888] text-sm">Saturday: 10:00 AM – 9:00 PM</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#444444] mb-2">Contact</p>
                <a href="tel:+971500000000" className="text-[#888888] hover:text-[#C0392B] text-sm transition-colors block">
                  +971 50 000 0000
                </a>
                <a href="mailto:hello@zafranbarber.ae" className="text-[#888888] hover:text-[#C0392B] text-sm transition-colors block">
                  hello@zafranbarber.ae
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full gap-6 py-16">
                <div className="w-16 h-16 bg-[#C0392B]/10 border border-[#C0392B]/30 flex items-center justify-center">
                  <svg width="24" height="24" fill="none" stroke="#C0392B" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="text-center">
                  <h3 className="font-serif font-bold text-white text-xl mb-2">Booking Received</h3>
                  <p className="text-[#555555] text-sm">We&apos;ll confirm your appointment within 2 hours via WhatsApp.</p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                action="https://formspree.io/f/placeholder"
                method="POST"
                className="space-y-5"
              >
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.3em] text-[#444444] mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Your name"
                      className="w-full bg-[#111111] border border-[#2A2A2A] text-white text-sm px-4 py-3 placeholder-[#333333] focus:border-[#C0392B] focus:outline-none transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.3em] text-[#444444] mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+971 XX XXX XXXX"
                      className="w-full bg-[#111111] border border-[#2A2A2A] text-white text-sm px-4 py-3 placeholder-[#333333] focus:border-[#C0392B] focus:outline-none transition-colors duration-200"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.3em] text-[#444444] mb-2">Service</label>
                  <select
                    name="service"
                    required
                    className="w-full bg-[#111111] border border-[#2A2A2A] text-[#888888] text-sm px-4 py-3 focus:border-[#C0392B] focus:outline-none transition-colors duration-200 appearance-none"
                  >
                    <option value="">Select a service</option>
                    <option value="signature-haircut">Signature Haircut — AED 150</option>
                    <option value="royal-shave">Royal Hot Towel Shave — AED 200</option>
                    <option value="beard-sculpt">Beard Sculpt & Condition — AED 120</option>
                    <option value="cut-beard-combo">Cut + Beard Combo — AED 250</option>
                    <option value="scalp-treatment">Scalp & Hair Treatment — AED 180</option>
                    <option value="vip-full">VIP Full Experience — AED 550</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.3em] text-[#444444] mb-2">Preferred Date & Time</label>
                  <input
                    type="text"
                    name="datetime"
                    placeholder="e.g. Monday 3 PM, or flexible"
                    className="w-full bg-[#111111] border border-[#2A2A2A] text-white text-sm px-4 py-3 placeholder-[#333333] focus:border-[#C0392B] focus:outline-none transition-colors duration-200"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.3em] text-[#444444] mb-2">Message (optional)</label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Any special requests or notes..."
                    className="w-full bg-[#111111] border border-[#2A2A2A] text-white text-sm px-4 py-3 placeholder-[#333333] focus:border-[#C0392B] focus:outline-none transition-colors duration-200 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#C0392B] text-white text-[11px] uppercase tracking-widest py-4 hover:bg-[#E74C3C] transition-colors duration-300 flex items-center justify-center gap-3"
                >
                  Confirm Booking
                  <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </button>

                <p className="text-[#333333] text-[10px] text-center">
                  Or book instantly via{' '}
                  <a href="https://wa.me/971585324519" className="text-[#C0392B] hover:underline">
                    WhatsApp
                  </a>
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
