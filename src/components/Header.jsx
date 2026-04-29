import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showLogoText, setShowLogoText] = useState(false)

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#07182be0] backdrop-blur-lg"
    >
      <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="shrink-0 leading-tight text-[#F8F5EF]">
          {!showLogoText && (
            <img
              src="/src/assets/logo.png"
              alt="Noa's Art logo"
              className="h-10 w-auto object-contain"
              onError={() => setShowLogoText(true)}
            />
          )}
          {showLogoText && (
            <>
              <p className="font-['Playfair_Display'] text-lg tracking-wide sm:text-xl">
                Noa&apos;s Art
              </p>
              <p className="font-['Cormorant_Garamond'] text-sm text-[#E7C873]">Painting & Remodeling</p>
            </>
          )}
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium tracking-wide text-[#F8F5EF] transition-colors duration-300 hover:text-[#E7C873]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#contact" className="cta-gold hidden sm:inline-flex">
            Free Estimate
          </a>

          <button
            type="button"
            className="inline-flex rounded-md border border-white/25 p-2 text-white lg:hidden"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="border-t border-white/10 bg-[#07182bf2] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-sm tracking-wide text-[#F8F5EF] transition-colors duration-300 hover:text-[#E7C873]"
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="cta-gold w-fit">
              Free Estimate
            </a>
          </nav>
        </div>
      )}
    </motion.header>
  )
}

export default Header
