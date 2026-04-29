import clsx from 'clsx'
import { motion } from 'framer-motion'
import {
  Brush,
  Hammer,
  Home,
  Paintbrush,
  PanelsTopLeft,
  Sofa,
  Sparkles,
  Wrench,
} from 'lucide-react'

const services = [
  {
    title: 'Interior Painting',
    subtitle: 'Flawless finishes',
    icon: Paintbrush,
  },
  {
    title: 'Cabinets & Kitchen Painting',
    subtitle: 'Modern cabinet transformations',
    icon: PanelsTopLeft,
  },
  {
    title: 'Furniture Restoration',
    subtitle: 'Elegant makeovers',
    icon: Sofa,
  },
  {
    title: 'Exterior Painting',
    subtitle: 'Premium protection',
    icon: Home,
  },
  {
    title: 'Drywall Repair',
    subtitle: 'Cracks, holes, and texture repair',
    icon: Hammer,
  },
  {
    title: 'Luxury Finishes',
    subtitle: 'Venetian, decorative, and artistic finishes',
    icon: Sparkles,
  },
  {
    title: 'Wood Staining',
    subtitle: 'Premium staining and sealing',
    icon: Brush,
  },
  {
    title: 'Surface Preparation',
    subtitle: 'Professional prep for lasting results',
    icon: Wrench,
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

function ServicesSection() {
  return (
    <section id="services" className="relative py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="section-kicker">Premium Craftsmanship</p>
          <h2 className="font-['Playfair_Display'] text-3xl text-[#07182B] sm:text-5xl">
            Our Services / Nuestros Servicios
          </h2>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4"
        >
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.article
                key={service.title}
                variants={item}
                className={clsx(
                  'glass-card rounded-3xl border px-6 py-7',
                  index % 2 === 0 ? 'border-[#d5e7f4]' : 'border-[#d9c08a]',
                )}
              >
                <div className="mb-4 inline-flex rounded-full border border-[#E7C873]/60 bg-[#fdf6e7] p-3 text-[#C99A3E]">
                  <Icon size={22} />
                </div>
                <h3 className="font-['Playfair_Display'] text-xl text-[#12395C]">{service.title}</h3>
                <p className="mt-2 text-sm text-[#102033]/82">{service.subtitle}</p>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default ServicesSection
