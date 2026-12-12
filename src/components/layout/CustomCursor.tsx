import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useMediaQuery } from '../../hooks/useMediaQuery'

const INTERACTIVE = 'a, button, [role="button"], [role="tab"], input, select, textarea, label'
const RING_SPRING = { stiffness: 350, damping: 30, mass: 0.5 }
const RING_SIZE = 36
const DOT_SIZE = 6

export function CustomCursor() {
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
  const reduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, reduceMotion ? { duration: 0 } : RING_SPRING)
  const ringY = useSpring(y, reduceMotion ? { duration: 0 } : RING_SPRING)

  useEffect(() => {
    if (!finePointer) return
    const root = document.documentElement
    root.classList.add('custom-cursor')

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      x.set(event.clientX)
      y.set(event.clientY)
      setVisible(true)
    }
    const onOver = (event: PointerEvent) => {
      const target = event.target as Element | null
      setHovering(Boolean(target?.closest(INTERACTIVE)))
    }
    const onLeave = () => setVisible(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver)
    root.addEventListener('pointerleave', onLeave)
    return () => {
      root.classList.remove('custom-cursor')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      root.removeEventListener('pointerleave', onLeave)
    }
  }, [finePointer, x, y])

  if (!finePointer) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80]">
      <motion.div
        style={{ x: ringX, y: ringY, width: RING_SIZE, height: RING_SIZE, left: -RING_SIZE / 2, top: -RING_SIZE / 2 }}
        className="absolute"
      >
        <motion.div
          animate={{ scale: hovering ? 1.8 : 1, opacity: visible ? 1 : 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
          className={`size-full rounded-full border transition-colors duration-300 ${
            hovering ? 'border-bone/80 bg-bone/5' : 'border-bone/50'
          }`}
        />
      </motion.div>
      <motion.div
        style={{ x, y, width: DOT_SIZE, height: DOT_SIZE, left: -DOT_SIZE / 2, top: -DOT_SIZE / 2 }}
        animate={{ opacity: visible ? 1 : 0, scale: hovering ? 0.5 : 1 }}
        transition={{ duration: 0.2 }}
        className="absolute rounded-full bg-red shadow-[0_0_8px_var(--color-red)]"
      />
    </div>
  )
}
