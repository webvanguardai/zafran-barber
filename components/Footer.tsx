'use client'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#080808] border-t border-[#1A1A1A] py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-[#C0392B] flex items-center justify-center">
                <span className="font-serif font-black text-white text-lg leading-none">Z</span>
              </div>
              <div>
                <span className="font-serif font-black text-white text-xl tracking-tight">ZAFRAN</span>
                <span className="block text-[9px] uppercase tracking-[0.3em] text-[#555555] -mt-1">Barber · Dubai</span>
              </div>
            </div>
            <p className="text-[#444444] text-sm leading-relaxed max-w-xs mt-4">
              Premium men&apos;s grooming at the intersection of Arabian heritage and modern craft. DIFC, Dubai since 2018.
            </p>
          </div>

          {/* Services */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#555555] mb-4">Services</p>
            <ul className="space-y-2">
              {['Signature Haircut', 'Royal Hot Towel Shave', 'Beard Sculpting', 'VIP Packages', 'Hair Treatments'].map(s => (
                <li key={s}>
                  <a href="#services" className="text-[#444444] hover:text-[#C0392B] text-sm transition-colors duration-200">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#555555] mb-4">Find Us</p>
            <address className="not-italic space-y-2">
              <p className="text-[#444444] text-sm">Gate Village 4, DIFC</p>
              <p className="text-[#444444] text-sm">Dubai, UAE</p>
              <a href="tel:+971500000000" className="text-[#444444] hover:text-[#C0392B] text-sm transition-colors block mt-4">
                +971 50 000 0000
              </a>
              <a href="mailto:hello@zafranbarber.ae" className="text-[#444444] hover:text-[#C0392B] text-sm transition-colors block">
                hello@zafranbarber.ae
              </a>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-[#1A1A1A]">
          <p className="text-[#333333] text-xs">
            © {year} Zafran Barber. All rights reserved.
          </p>
          <p className="text-[#222222] text-xs">
            Website by{' '}
            <a href="https://webvanguardai.github.io" className="hover:text-[#C0392B] transition-colors duration-200">
              Web Vanguard
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
