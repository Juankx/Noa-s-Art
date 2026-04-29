import { useState } from 'react'
import { PaintbrushVertical } from 'lucide-react'

function IntroSection() {
  const [showBrushFallback, setShowBrushFallback] = useState(false)

  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="watercolor-block mx-auto grid w-full max-w-7xl items-center gap-10 rounded-[32px] px-6 py-12 sm:px-10 lg:grid-cols-2 lg:px-12">
        <div>
          <p className="section-kicker">Our Signature Style</p>
          <h2 className="font-['Playfair_Display'] text-4xl text-[#07182B] sm:text-5xl">
            Remodeling is Our{' '}
            <span className="font-['Cormorant_Garamond'] text-[#C99A3E] italic">Art</span>
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-[#102033]">
            Every project is treated like a piece of art - clean lines, premium finishes, and
            attention to every detail.
          </p>
        </div>

        <div className="relative flex min-h-[220px] items-center justify-center rounded-[28px] border border-[#c7dbed] bg-white/50 p-8">
          {!showBrushFallback && (
            <img
              src="/src/assets/paint-brush.png"
              alt="Decorative paint brush"
              className="h-52 w-auto max-w-full object-contain opacity-95"
              onError={() => setShowBrushFallback(true)}
            />
          )}
          {showBrushFallback && (
            <div className="flex h-52 w-full max-w-sm items-center justify-center rounded-2xl bg-gradient-to-br from-[#12395C] to-[#D8ECF8] text-[#F8F5EF] shadow-lg">
              <PaintbrushVertical size={34} className="text-[#E7C873]" />
              <span className="ml-3 font-['Cormorant_Garamond'] text-3xl italic">
                Decorative Brush Placeholder
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default IntroSection
