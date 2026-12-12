import { CartDrawer } from './components/cart/CartDrawer'
import { CartToast } from './components/cart/CartToast'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { CartProvider } from './features/cart/CartContext'
import { FeaturedProducts } from './features/home/sections/FeaturedProducts'
import { Hero } from './features/home/sections/Hero'
import { Tips } from './features/home/sections/Tips'
import { CheckoutResultPage, readCheckoutStatus } from './pages/CheckoutResultPage'

const checkoutStatus = readCheckoutStatus(window.location.search)

export default function App() {
  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          {checkoutStatus ? (
            <CheckoutResultPage status={checkoutStatus} />
          ) : (
            <>
              <Hero />
              <FeaturedProducts />
              <Tips />
            </>
          )}
        </main>
        <Footer />
      </div>
      <CartDrawer />
      <CartToast />
    </CartProvider>
  )
}
