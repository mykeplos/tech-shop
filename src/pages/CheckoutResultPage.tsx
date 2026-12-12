import { useEffect } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { useCart } from '../features/cart/useCart'

export type CheckoutStatus = 'success' | 'failure' | 'pending'

const CHECKOUT_STATUSES: readonly CheckoutStatus[] = ['success', 'failure', 'pending']

/** Reads the `?status=` param Mercado Pago returns to via back_urls. */
export function readCheckoutStatus(search: string): CheckoutStatus | null {
  const status = new URLSearchParams(search).get('status')
  return CHECKOUT_STATUSES.find((value) => value === status) ?? null
}

const CONTENT: Record<CheckoutStatus, { word: string; title: string; message: string }> = {
  success: {
    word: 'Listo',
    title: '¡Pago aprobado!',
    message: 'Gracias por tu compra. Te enviaremos la confirmación y el seguimiento de tu pedido.',
  },
  failure: {
    word: 'Error',
    title: 'El pago no se completó',
    message: 'No se realizó ningún cargo. Tu carrito sigue guardado para que lo intentes nuevamente.',
  },
  pending: {
    word: 'Espera',
    title: 'Pago pendiente',
    message: 'Tu pago está en proceso. Te avisaremos apenas se confirme.',
  },
}

const EASE = [0.22, 1, 0.36, 1] as const

type CheckoutResultPageProps = {
  status: CheckoutStatus
}

export function CheckoutResultPage({ status }: CheckoutResultPageProps) {
  const { clear } = useCart()
  const reduceMotion = useReducedMotion()
  const { word, title, message } = CONTENT[status]

  useEffect(() => {
    if (status === 'success') clear()
  }, [status, clear])

  return (
    <section className="relative isolate flex min-h-[70vh] items-center overflow-hidden py-24">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 text-center font-display text-[28vw] leading-none text-bone/[0.03] uppercase select-none"
      >
        {word}
      </span>

      <motion.div
        initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="mx-auto flex max-w-xl flex-col items-center gap-5 px-6 text-center"
        role="status"
      >
        <span
          className={`size-3 rounded-full ${status === 'success' ? 'bg-bone' : 'bg-red'} shadow-[0_0_24px_4px] shadow-red/50`}
          aria-hidden="true"
        />
        <h1 className="font-display text-5xl tracking-wide text-bone uppercase md:text-6xl">{title}</h1>
        <p className="text-bone/60">{message}</p>
        <a
          href="/"
          className="mt-4 rounded-full bg-red px-8 py-3 text-sm font-semibold tracking-wide text-bone uppercase shadow-[0_0_24px_-6px] shadow-red/60 transition-opacity hover:opacity-90"
        >
          Volver a la tienda
        </a>
      </motion.div>
    </section>
  )
}
