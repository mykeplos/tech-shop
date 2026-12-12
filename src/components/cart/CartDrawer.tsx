import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useCart } from '../../features/cart/useCart'
import { MAX_QUANTITY } from '../../features/cart/cartReducer'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { formatPrice } from '../../lib/formatPrice'
import { env } from '../../lib/env'
import { placeholderImage } from '../../lib/placeholderImage'
import { FallbackImage } from '../ui/FallbackImage'
import { buildOrderMessage, buildWhatsAppUrl } from '../../features/cart/whatsapp'
import { useCheckout } from '../../features/cart/useCheckout'

const EASE = [0.22, 1, 0.36, 1] as const

export function CartDrawer() {
  const { items, count, total, isOpen, close, remove, setQty } = useCart()
  const { checkout, isLoading: isCheckingOut, error: checkoutError } = useCheckout()
  const reduceMotion = useReducedMotion()
  useLockBodyScroll(isOpen)

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, close])

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60]">
          <motion.div
            aria-hidden="true"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="absolute inset-0 bg-charcoal-700/60 backdrop-blur-sm"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            initial={reduceMotion ? { opacity: 0 } : { x: '100%' }}
            animate={reduceMotion ? { opacity: 1 } : { x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.45, ease: EASE }}
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col overflow-hidden border-l border-bone/10 bg-charcoal shadow-[0_0_60px_-12px_rgba(179,38,30,0.45)]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 bottom-0 font-display text-[9rem] leading-none text-bone/[0.03] uppercase select-none"
            >
              Carrito
            </span>

            <header className="relative flex items-center justify-between border-b border-bone/10 px-6 py-5">
              <h2 id="cart-title" className="font-display text-3xl tracking-wide text-bone uppercase">
                Tu carrito <span className="text-red">({count})</span>
              </h2>
              <button
                type="button"
                onClick={close}
                aria-label="Cerrar carrito"
                className="flex size-10 items-center justify-center rounded-full border border-bone/15 text-bone/70 transition-colors hover:border-red hover:text-bone"
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </header>

            {items.length === 0 ? (
              <div className="relative flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <p className="font-display text-4xl text-bone/80 uppercase">Está vacío</p>
                <p className="text-sm text-bone/50">Agrega productos y aparecerán aquí.</p>
                <button
                  type="button"
                  onClick={close}
                  className="mt-2 rounded-full border border-red bg-red/10 px-6 py-2.5 text-sm font-semibold tracking-wide text-bone uppercase transition-colors hover:bg-red"
                >
                  Seguir comprando
                </button>
              </div>
            ) : (
              <>
                <ul className="relative flex-1 divide-y divide-bone/10 overflow-y-auto px-6">
                  {items.map(({ product, quantity }) => (
                    <li key={product.id} className="flex gap-4 py-5">
                      <FallbackImage
                        src={product.image}
                        fallbackSrc={placeholderImage(product.category)}
                        alt=""
                        className="size-20 shrink-0 rounded-xl border border-bone/10 bg-charcoal-700/60 object-contain p-2"
                      />
                      <div className="flex flex-1 flex-col gap-2">
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="text-sm leading-tight font-semibold text-bone">{product.name}</h3>
                          <button
                            type="button"
                            onClick={() => remove(product.id)}
                            aria-label={`Eliminar ${product.name}`}
                            className="shrink-0 text-bone/40 transition-colors hover:text-red"
                          >
                            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                              <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 002 2h6a2 2 0 002-2l1-12M9 7V4h6v3" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </button>
                        </div>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center rounded-full border border-bone/15">
                            <button
                              type="button"
                              onClick={() => setQty(product.id, quantity - 1)}
                              aria-label={`Quitar una unidad de ${product.name}`}
                              className="flex size-8 items-center justify-center rounded-full text-bone/70 transition-colors hover:text-red"
                            >
                              −
                            </button>
                            <span className="w-8 text-center text-sm font-semibold text-bone tabular-nums" aria-live="polite">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => setQty(product.id, quantity + 1)}
                              disabled={quantity >= MAX_QUANTITY}
                              aria-label={`Agregar una unidad de ${product.name}`}
                              className="flex size-8 items-center justify-center rounded-full text-bone/70 transition-colors hover:text-red disabled:opacity-30"
                            >
                              +
                            </button>
                          </div>
                          <span className="text-sm font-bold text-bone">
                            {formatPrice(product.price * quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <footer className="relative flex flex-col gap-3 border-t border-bone/10 bg-charcoal-600/80 px-6 py-6">
                  <div className="mb-2 flex items-baseline justify-between">
                    <span className="text-sm tracking-[0.2em] text-bone/60 uppercase">Subtotal</span>
                    <span className="text-2xl font-bold text-bone">{formatPrice(total)}</span>
                  </div>
                  {env.whatsappNumber ? (
                    <a
                      href={buildWhatsAppUrl(env.whatsappNumber, buildOrderMessage(items, total))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-red px-6 py-3 text-center text-sm font-semibold tracking-wide text-bone uppercase shadow-[0_0_24px_-6px] shadow-red/60 transition-opacity hover:opacity-90"
                    >
                      Pedir por WhatsApp
                    </a>
                  ) : (
                    <>
                      <button
                        type="button"
                        disabled
                        aria-describedby="whatsapp-unavailable"
                        className="rounded-full bg-red px-6 py-3 text-sm font-semibold tracking-wide text-bone uppercase shadow-[0_0_24px_-6px] shadow-red/60 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        Pedir por WhatsApp
                      </button>
                      <p id="whatsapp-unavailable" className="text-center text-xs text-red">
                        Pedidos por WhatsApp no disponibles por ahora.
                      </p>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => checkout(items)}
                    disabled={isCheckingOut}
                    aria-busy={isCheckingOut}
                    aria-describedby={checkoutError ? 'checkout-error' : undefined}
                    className="flex items-center justify-center gap-2 rounded-full border border-bone/20 px-6 py-3 text-sm font-semibold tracking-wide text-bone uppercase transition-colors hover:border-red hover:bg-red/10 disabled:cursor-wait disabled:opacity-60"
                  >
                    {isCheckingOut && (
                      <span
                        aria-hidden="true"
                        className="size-4 animate-spin rounded-full border-2 border-bone/30 border-t-bone motion-reduce:animate-none"
                      />
                    )}
                    {isCheckingOut ? 'Redirigiendo…' : 'Pagar online'}
                  </button>
                  {checkoutError ? (
                    <p id="checkout-error" role="alert" className="text-center text-xs text-red">
                      {checkoutError}
                    </p>
                  ) : (
                    <p className="text-center text-xs text-bone/40">Pago seguro con Mercado Pago</p>
                  )}
                </footer>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
