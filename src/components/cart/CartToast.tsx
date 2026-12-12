import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useCart } from '../../features/cart/useCart'

const EASE = [0.22, 1, 0.36, 1] as const
const TOAST_DURATION_MS = 2200

export function CartToast() {
  const { notice, dismissNotice } = useCart()
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!notice) return
    const timeout = window.setTimeout(dismissNotice, TOAST_DURATION_MS)
    return () => window.clearTimeout(timeout)
  }, [notice, dismissNotice])

  return createPortal(
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-6">
      <AnimatePresence>
        {notice && (
          <motion.div
            key={notice.id}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="flex items-center gap-3 rounded-full border border-red/50 bg-charcoal-600/95 px-5 py-3 text-sm text-bone shadow-[0_0_32px_-8px_rgba(179,38,30,0.6)] backdrop-blur-md"
          >
            <span className="flex size-5 items-center justify-center rounded-full bg-red">
              <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                <path d="M5 12l5 5L19 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="font-semibold">Agregado al carrito</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>,
    document.body,
  )
}
