import { useRef } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react'
import { wrap } from '../../../lib/wrap'

const PHRASE = 'Envío rápido • Garantía • Soporte experto • '
const COPIES = 4
const BASE_SPEED = 3 // % of the track per second

export function Marquee() {
  const reduceMotion = useReducedMotion()
  const baseX = useMotionValue(0)
  const direction = useRef(-1)

  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 })
  const velocityFactor = useTransform(smoothVelocity, [-1000, 0, 1000], [-4, 0, 4], { clamp: false })

  // One copy is 1/COPIES of the track, so wrapping in that range loops seamlessly
  const x = useTransform(baseX, (value) => `${wrap(-100 / COPIES, 0, value)}%`)

  useAnimationFrame((_, delta) => {
    if (reduceMotion) return
    const factor = velocityFactor.get()
    if (factor < 0) direction.current = 1
    else if (factor > 0) direction.current = -1

    const speed = BASE_SPEED * (1 + Math.abs(factor))
    baseX.set(baseX.get() + direction.current * speed * (delta / 1000))
  })

  return (
    <section aria-label="Beneficios" className="overflow-hidden border-y border-bone/10 py-6 select-none">
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { x }}
        className="flex w-max font-display text-6xl leading-none whitespace-nowrap text-bone/10 uppercase md:text-8xl"
      >
        {Array.from({ length: COPIES }, (_, i) => (
          <span key={i} className="pr-[0.3em]">
            {PHRASE}
          </span>
        ))}
      </motion.div>
      <p className="sr-only">Envío rápido, garantía y soporte experto.</p>
    </section>
  )
}
