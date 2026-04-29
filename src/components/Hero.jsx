import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

function Hero() {
  return (
    <section id="home" className="relative min-h-[620px] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "linear-gradient(105deg, rgba(7,24,43,0.84) 16%, rgba(7,24,43,0.5) 54%, rgba(7,24,43,0.72) 100%), url('/src/assets/hero-home.jpg')",
        }}
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(216,236,248,0.18),transparent_50%)]" />

      <div className="relative mx-auto flex min-h-[620px] w-full max-w-7xl items-center px-4 pb-30 pt-24 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <p className="mb-5 inline-flex rounded-full border border-[#E7C873]/70 bg-[#07182b80] px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#E7C873]">
            Noa&apos;s Art
          </p>
          <h1 className="font-['Playfair_Display'] text-4xl leading-[1.05] text-[#F8F5EF] sm:text-5xl md:text-6xl lg:text-7xl">
            Where Remodeling
            <br />
            Becomes Art
          </h1>
          <p className="mt-6 font-['Cormorant_Garamond'] text-2xl italic text-[#E7C873] sm:text-3xl">
            Precision. Detail. Transforming homes with an artistic touch.
          </p>
          <p className="mt-4 max-w-2xl text-base text-[#F8F5EF]/88 sm:text-lg">
            Premium painting, remodeling, cabinet refinishing, and restoration services in
            Vero Beach.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a href="#contact" className="cta-gold justify-center sm:justify-start">
              Get a Free Estimate
            </a>
            <a href="#contact" className="cta-whatsapp">
              <MessageCircle size={18} />
              WhatsApp Us
            </a>
          </div>
        </motion.div>
      </div>

      <div className="hero-wave" />
    </section>
  )
}

export default Hero
