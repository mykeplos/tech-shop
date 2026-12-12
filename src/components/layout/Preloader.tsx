import { useEffect, useState } from 'react'
import { AnimatePresence, motion, type Variants } from 'motion/react'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { SITE_NAME_ACCENT, SITE_NAME_BASE } from '../../config/site'
import { usePreloader } from '../../hooks/usePreloader'

type Letter = {
  char: string
  accent: boolean
}

const toLetters = (word: string, accent: boolean): Letter[] =>
  word.toUpperCase().split('').map((char) => ({ char, accent }))

// "TECH USO": base in bone, accent in red
const LETTERS: Letter[] = [
  ...toLetters(SITE_NAME_BASE, false),
  { char: ' ', accent: false },
  ...toLetters(SITE_NAME_ACCENT, true),
]
const HOLD_MS = 700 // letters reveal, then the curtain lifts (~0.5s) → ~1.2s total
const EASE = [0.76, 0, 0.24, 1] as const

const letters: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04, delayChildren: 0.05 } },
}

const letter: Variants = {
  hidden: { y: '110%', opacity: 0 },
  visible: { y: '0%', opacity: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
}

export function Preloader() {
  const { enabled, markDone } = usePreloader()
  const [visible, setVisible] = useState(enabled)

  useLockBodyScroll(visible)

  useEffect(() => {
    if (!visible) return
    const timer = window.setTimeout(() => setVisible(false), HOLD_MS)
    return () => window.clearTimeout(timer)
  }, [visible])

  return (
    <AnimatePresence onExitComplete={markDone}>
      {visible && (
        <motion.div
          aria-hidden="true"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.5, ease: EASE }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-charcoal"
        >
          <motion.span
            variants={letters}
            initial="hidden"
            animate="visible"
            className="flex overflow-hidden font-display text-6xl leading-none tracking-wide text-bone uppercase md:text-8xl"
          >
            {LETTERS.map(({ char, accent }, index) => (
              <motion.span
                key={index}
                variants={letter}
                className={`inline-block ${char === ' ' ? 'w-[0.3em]' : ''} ${accent ? 'text-red' : ''}`}
              >
                {char === ' ' ? ' ' : char}
              </motion.span>
            ))}
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
