import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useCart } from '../../features/cart/useCart'

export function CartButton() {
  const { count, notice, open } = useCart()
  const reduceMotion = useReducedMotion()

  return (
    <button
      type="button"
      onClick={open}
      aria-label={`Abrir carrito (${count} productos)`}
      className="relative flex size-10 items-center justify-center rounded-full border border-bone/15 text-bone/80 transition-colors hover:border-red hover:text-bone"
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M6 7h12l-1 13H7L6 7z" strokeLinejoin="round" />
        <path d="M9 7V6a3 3 0 016 0v1" strokeLinecap="round" />
      </svg>

      <AnimatePresence>
        {count > 0 && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute -top-1 -right-1"
          >
            <motion.span
              // Re-mount on every add to replay the pop
              key={notice?.id ?? 'badge'}
              initial={reduceMotion ? false : { scale: 0.4 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 600, damping: 15 }}
              className="flex h-5 min-w-5 items-center justify-center rounded-full bg-red px-1 text-[0.65rem] font-bold text-bone tabular-nums shadow-[0_0_12px_-2px_rgba(179,38,30,0.8)]"
            >
              {count > 99 ? '99+' : count}
            </motion.span>
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  )
}
