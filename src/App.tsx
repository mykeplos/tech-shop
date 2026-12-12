import { CustomCursor } from './components/layout/CustomCursor'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { Preloader } from './components/layout/Preloader'
import { PreloaderProvider } from './components/layout/PreloaderContext'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { Contact } from './features/home/sections/Contact'
import { Devices } from './features/home/sections/Devices'
import { Hero } from './features/home/sections/Hero'
import { Marquee } from './features/home/sections/Marquee'
import { Tips } from './features/home/sections/Tips'
import { useSmoothScroll } from './hooks/useSmoothScroll'

export default function App() {
  useSmoothScroll()

  return (
    <PreloaderProvider>
      <Preloader />
      <ScrollProgress />
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <Marquee />
          <Tips />
          <Devices />
          <Contact />
        </main>
        <Footer />
      </div>
      <CustomCursor />
    </PreloaderProvider>
  )
}
