import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

type RevealProps = {
  children: ReactNode
  delay?: number
  className?: string
  /** Fraction of the element that must be visible to trigger; lower it for tall blocks */
  amount?: number
}

const EASE = [0.22, 1, 0.36, 1] as const

export function Reveal({ children, delay = 0, className, amount = 0.6 }: RevealProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24, filter: 'blur(8px)' }}
      whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount }}
      transition={{ duration: reduceMotion ? 0.3 : 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}
