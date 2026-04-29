import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import IntroSection from './components/IntroSection'
import PromoBar from './components/PromoBar'
import ServicesSection from './components/ServicesSection'
import TestimonialsSection from './components/TestimonialsSection'

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden text-[#102033]">
      <Header />
      <PromoBar />

      <main className="pt-[120px]">
        <Hero />
        <IntroSection />
        <ServicesSection />
        <TestimonialsSection />
      </main>

      <Footer />
    </div>
  )
}

export default App
