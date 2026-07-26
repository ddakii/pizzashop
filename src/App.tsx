import { useCallback, useState } from 'react'
import { Footer } from './components/layout/Footer'
import { LoadingScreen } from './components/layout/LoadingScreen'
import { Navbar } from './components/layout/Navbar'
import { About } from './components/sections/About'
import { CTA } from './components/sections/CTA'
import { DeliveryPlatforms } from './components/sections/DeliveryPlatforms'
import { FeaturedPizzas } from './components/sections/FeaturedPizzas'
import { Gallery } from './components/sections/Gallery'
import { Hero } from './components/sections/Hero'
import { Menu } from './components/sections/Menu'
import { OvenStory } from './components/sections/OvenStory'
import { Testimonials } from './components/sections/Testimonials'
import { WhyChooseUs } from './components/sections/WhyChooseUs'

export default function App() {
  const [ready, setReady] = useState(false)
  const onDone = useCallback(() => setReady(true), [])

  return (
    <>
      {!ready && <LoadingScreen onComplete={onDone} />}
      <div className={ready ? 'opacity-100' : 'opacity-0'} style={{ transition: 'opacity 0.45s ease' }}>
        <Navbar />
        <main>
          <Hero />
          <Menu />
          <About />
          <FeaturedPizzas />
          <OvenStory />
          <WhyChooseUs />
          <Testimonials />
          <Gallery />
          <DeliveryPlatforms />
          <CTA />
        </main>
        <Footer />
      </div>
    </>
  )
}
