import { Mail, MapPin, Phone } from 'lucide-react'
import { useState } from 'react'

function Footer() {
  const [showLogoText, setShowLogoText] = useState(false)

  return (
    <footer id="contact" className="relative mt-10 overflow-hidden bg-[#07182B] pt-16 text-[#F8F5EF]">
      <div className="footer-wave pointer-events-none absolute -top-7 left-0 h-16 w-full" />

      <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-4 pb-8 pt-8 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:px-8">
        <div>
          {!showLogoText && (
            <img
              src="/src/assets/logo.png"
              alt="Noa's Art logo"
              className="h-16 w-auto object-contain"
              onError={() => setShowLogoText(true)}
            />
          )}
          {showLogoText && (
            <>
              <p className="font-['Playfair_Display'] text-3xl sm:text-4xl">Noa&apos;s Art</p>
              <p className="font-['Cormorant_Garamond'] text-2xl text-[#E7C873]">Painting & Remodeling</p>
            </>
          )}
          <p className="mt-4 max-w-xl font-['Cormorant_Garamond'] text-3xl italic text-[#E7C873]">
            Where remodeling becomes art
          </p>
          <p className="mt-2 max-w-xl text-[#d6dbe1]">
            Transforming homes across Vero Beach with precision and style.
          </p>

          <div className="mt-6 space-y-2 text-sm text-[#eef2f6]">
            <p className="inline-flex items-center gap-2">
              <Phone size={16} className="text-[#E7C873]" /> (772) 000-0000
            </p>
            <p className="inline-flex items-center gap-2">
              <Mail size={16} className="text-[#E7C873]" /> hello@verobeachremodeling.com
            </p>
            <p className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-[#E7C873]" /> Vero Beach, FL
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between lg:items-end">
          <div className="flex gap-3">
            {['F', 'I', 'X'].map((social) => (
              <a
                key={social}
                href="#contact"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E7C873]/60 bg-[#12395C]/40 text-[#E7C873] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#12395C]"
                aria-label="Social media"
              >
                <span className="font-semibold">{social}</span>
              </a>
            ))}
          </div>
          <p className="mt-8 text-sm text-[#d2d8de] lg:text-right">
            © 2026 Noa&apos;s Art. Painting & Remodeling. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
