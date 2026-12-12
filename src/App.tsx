import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { FeaturedProducts } from './features/home/sections/FeaturedProducts'
import { Hero } from './features/home/sections/Hero'
import { Tips } from './features/home/sections/Tips'

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <FeaturedProducts />
        <Tips />
      </main>
      <Footer />
    </div>
  )
}
