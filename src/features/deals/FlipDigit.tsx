import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

type FlipDigitProps = {
  digit: string
}

const EASE = [0.22, 1, 0.36, 1] as const

export function FlipDigit({ digit }: FlipDigitProps) {
  const reduceMotion = useReducedMotion()

  return (
    <span className="relative inline-flex h-[1.1em] w-[0.62em] justify-center overflow-hidden">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={digit}
          initial={reduceMotion ? { opacity: 0 } : { y: '-100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { y: '100%', opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.15 : 0.45, ease: EASE }}
          className="inline-block"
        >
          {digit}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
