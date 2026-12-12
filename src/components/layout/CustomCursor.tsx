import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { CursorIcon, isCursorIconName, type CursorIconName } from '../ui/cursorIcons'

const INTERACTIVE = 'a, button, [role="button"], [role="tab"], select, label, [data-cursor]'
/** Elements that keep the native cursor (text caret) */
const NATIVE = 'input, textarea, [contenteditable="true"]'
const RING_SPRING = { stiffness: 350, damping: 30, mass: 0.5 }
const RING_SIZE = 36
const DOT_SIZE = 6
const EASE = [0.22, 1, 0.36, 1] as const

function resolveIcon(target: Element | null): CursorIconName | null {
  const tagged = target?.closest<HTMLElement>('[data-cursor]')
  const name = tagged?.dataset.cursor
  if (isCursorIconName(name)) return name
  return target?.closest(INTERACTIVE) ? 'default' : null
}

export function CustomCursor() {
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
  const reduceMotion = useReducedMotion()
  const enabled = finePointer && !reduceMotion

  const [visible, setVisible] = useState(false)
  const [native, setNative] = useState(false)
  const [icon, setIcon] = useState<CursorIconName | null>(null)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, RING_SPRING)
  const ringY = useSpring(y, RING_SPRING)

  useEffect(() => {
    if (!enabled) return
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
      const overNative = Boolean(target?.closest(NATIVE))
      setNative(overNative)
      setIcon(overNative ? null : resolveIcon(target))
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
  }, [enabled, x, y])

  if (!enabled) return null

  const shown = visible && !native

  return (
    <motion.div
      aria-hidden="true"
      animate={{ opacity: shown ? 1 : 0 }}
      transition={{ duration: 0.2 }}
      className="pointer-events-none fixed inset-0 z-[80]"
    >
      <motion.div
        style={{ x: ringX, y: ringY, width: RING_SIZE, height: RING_SIZE, left: -RING_SIZE / 2, top: -RING_SIZE / 2 }}
        className="absolute flex items-center justify-center text-bone"
      >
        {/* Base ring: collapses while an icon is shown */}
        <motion.div
          animate={icon ? { scale: 0.4, opacity: 0 } : { scale: 1, opacity: 1 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="absolute inset-0 rounded-full border border-bone/50"
        />

        <AnimatePresence>
          {icon && (
            <motion.div
              key={icon}
              initial={{ scale: 0.4, opacity: 0, rotate: -45 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.4, opacity: 0, rotate: 45 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="absolute drop-shadow-[0_0_6px_rgba(179,38,30,0.6)]"
            >
              <CursorIcon name={icon} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <motion.div
        style={{ x, y, width: DOT_SIZE, height: DOT_SIZE, left: -DOT_SIZE / 2, top: -DOT_SIZE / 2 }}
        animate={{ scale: icon ? 0.5 : 1 }}
        transition={{ duration: 0.2 }}
        className="absolute rounded-full bg-red shadow-[0_0_8px_var(--color-red)]"
      />
    </motion.div>
  )
}
