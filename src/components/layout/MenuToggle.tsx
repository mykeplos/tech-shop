import { motion, useReducedMotion } from 'motion/react'

type MenuToggleProps = {
  open: boolean
  onToggle: () => void
  controls: string
}

const EASE = [0.22, 1, 0.36, 1] as const

export function MenuToggle({ open, onToggle, controls }: MenuToggleProps) {
  const reduceMotion = useReducedMotion()
  const transition = { duration: reduceMotion ? 0 : 0.35, ease: EASE }
  const lineClass = 'absolute left-0 block h-0.5 w-6 rounded-full bg-bone'

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls={controls}
      aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
      className="relative -mr-2 flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-bone/5 md:hidden"
    >
      <span className="relative block h-4 w-6">
        <motion.span
          className={`${lineClass} top-0`}
          animate={open ? { y: 7, rotate: 45 } : { y: 0, rotate: 0 }}
          transition={transition}
        />
        <motion.span
          className={`${lineClass} top-[7px]`}
          animate={open ? { opacity: 0, scaleX: 0.4 } : { opacity: 1, scaleX: 1 }}
          transition={transition}
        />
        <motion.span
          className={`${lineClass} top-[14px]`}
          animate={open ? { y: -7, rotate: -45 } : { y: 0, rotate: 0 }}
          transition={transition}
        />
      </span>
    </button>
  )
}
