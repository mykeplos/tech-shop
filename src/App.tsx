import { CartDrawer } from './components/cart/CartDrawer'
import { CartToast } from './components/cart/CartToast'
import { CustomCursor } from './components/layout/CustomCursor'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { Preloader } from './components/layout/Preloader'
import { PreloaderProvider } from './components/layout/PreloaderContext'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { CartProvider } from './features/cart/CartContext'
import { Deals } from './features/home/sections/Deals'
import { FeaturedProducts } from './features/home/sections/FeaturedProducts'
import { Hero } from './features/home/sections/Hero'
import { Marquee } from './features/home/sections/Marquee'
import { Contact } from './features/home/sections/Contact'
import { Tips } from './features/home/sections/Tips'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { CheckoutResultPage, readCheckoutStatus } from './pages/CheckoutResultPage'

const checkoutStatus = readCheckoutStatus(window.location.search)

export default function App() {
  useSmoothScroll()

  return (
    <PreloaderProvider>
      <CartProvider>
        <Preloader />
        <ScrollProgress />
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            {checkoutStatus ? (
              <CheckoutResultPage status={checkoutStatus} />
            ) : (
              <>
                <Hero />
                <Marquee />
                <FeaturedProducts />
                <Deals />
                <Tips />
                <Contact />
              </>
            )}
          </main>
          <Footer />
        </div>
        <CartDrawer />
        <CartToast />
        <CustomCursor />
      </CartProvider>
    </PreloaderProvider>
  )
}
