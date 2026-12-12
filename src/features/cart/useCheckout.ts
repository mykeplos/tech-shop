import { useCallback, useEffect, useState } from 'react'
import type { CartItem } from '../../types/cart'

type CheckoutResponse = {
  init_point?: unknown
  error?: unknown
}

const GENERIC_ERROR = 'No pudimos iniciar el pago. Intenta nuevamente.'

/** Creates a Mercado Pago checkout on the server and redirects to it. */
export function useCheckout() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Reset loading if the user comes back from Mercado Pago via the back button (bfcache)
  useEffect(() => {
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) setIsLoading(false)
    }
    window.addEventListener('pageshow', onPageShow)
    return () => window.removeEventListener('pageshow', onPageShow)
  }, [])

  const checkout = useCallback(async (items: CartItem[]) => {
    setIsLoading(true)
    setError(null)
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Only ids and quantities: prices are resolved by the server
        body: JSON.stringify({
          items: items.map(({ product, quantity }) => ({ id: product.id, quantity })),
        }),
      })
      const data = (await response.json().catch(() => ({}))) as CheckoutResponse

      if (!response.ok || typeof data.init_point !== 'string' || !data.init_point.startsWith('https://')) {
        setError(typeof data.error === 'string' ? data.error : GENERIC_ERROR)
        setIsLoading(false)
        return
      }

      // Keep loading state while the browser navigates away
      window.location.assign(data.init_point)
    } catch {
      setError(GENERIC_ERROR)
      setIsLoading(false)
    }
  }, [])

  return { checkout, isLoading, error }
}
