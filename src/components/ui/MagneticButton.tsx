import { useRef, type PointerEvent, type ReactNode, type Ref } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

type MagneticButtonProps = {
  children: ReactNode
  className?: string
  /** Fraction of the cursor offset the button follows (0–1) */
  strength?: number
} & ({ href: string; onClick?: never } | { onClick: () => void; href?: never })

const SPRING = { stiffness: 200, damping: 15, mass: 0.4 }

export function MagneticButton({ href, onClick, children, className, strength = 0.35 }: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const x = useSpring(useMotionValue(0), SPRING)
  const y = useSpring(useMotionValue(0), SPRING)

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (reduceMotion || event.pointerType !== 'mouse' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength)
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength)
  }

  function handlePointerLeave() {
    x.set(0)
    y.set(0)
  }

  const shared = {
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerLeave,
    style: { x, y },
    className: `inline-block ${className ?? ''}`,
    'data-cursor': 'button',
  }

  if (href !== undefined) {
    return (
      <motion.a ref={ref as Ref<HTMLAnchorElement>} href={href} {...shared}>
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button ref={ref as Ref<HTMLButtonElement>} type="button" onClick={onClick} {...shared}>
      {children}
    </motion.button>
  )
}
