import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const testimonials = [
  {
    text: 'Very clean and professional. My house looks amazing.',
  },
  {
    text: 'Incredible work, highly recommended.',
  },
]

function TestimonialsSection() {
  return (
    <section id="gallery" className="relative py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="section-kicker">Client Experiences</p>
          <h2 className="font-['Playfair_Display'] text-3xl text-[#07182B] sm:text-5xl">
            What Our Clients Say / Opiniones de Nuestros Clientes
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[#102033]/80">
            Fast response. Professional service. No commitment.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="mt-10 grid gap-6 md:grid-cols-2"
        >
          {testimonials.map((item) => (
            <article
              key={item.text}
              className="glass-card rounded-3xl border border-[#d7e6f3] px-6 py-8 shadow-[0_24px_45px_rgba(7,24,43,0.12)]"
            >
              <div className="mb-5 flex gap-1 text-[#C99A3E]">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="font-['Cormorant_Garamond'] text-3xl leading-tight text-[#12395C]">
                “{item.text}”
              </p>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default TestimonialsSection
