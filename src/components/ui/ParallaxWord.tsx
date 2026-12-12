import { useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

type ParallaxWordProps = {
  children: ReactNode
  className?: string
  /** Horizontal travel in % of the word width across the viewport pass; negative moves left */
  distance?: number
}

export function ParallaxWord({ children, className, distance = -15 }: ParallaxWordProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], [`${-distance / 2}%`, `${distance / 2}%`])

  return (
    <motion.span
      ref={ref}
      aria-hidden="true"
      style={reduceMotion ? undefined : { x }}
      className={`pointer-events-none inline-block select-none will-change-transform ${className ?? ''}`}
    >
      {children}
    </motion.span>
  )
}
