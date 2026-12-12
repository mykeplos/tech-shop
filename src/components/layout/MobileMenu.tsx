import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'motion/react'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'

type MobileMenuLink = {
  label: string
  href: string
}

type MobileMenuProps = {
  id: string
  open: boolean
  links: MobileMenuLink[]
  onClose: () => void
}

const EASE = [0.22, 1, 0.36, 1] as const

export function MobileMenu({ id, open, links, onClose }: MobileMenuProps) {
  const reduceMotion = useReducedMotion()
  useLockBodyScroll(open)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  const panel: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.3, ease: EASE, staggerChildren: reduceMotion ? 0 : 0.07, delayChildren: 0.1 },
    },
    exit: { opacity: 0, transition: { duration: 0.25, ease: EASE } },
  }

  const item: Variants = {
    hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
  }

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          id={id}
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación"
          variants={panel}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-40 flex flex-col overflow-hidden bg-charcoal px-6 pt-24 pb-10 md:hidden"
        >
          {/* Giant background word */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 bottom-0 font-display text-[40vw] leading-none text-bone/[0.03] uppercase select-none"
          >
            Menú
          </span>

          <nav className="relative flex flex-1 flex-col">
            <ul className="flex flex-col gap-2">
              {links.map((link, index) => (
                <motion.li key={link.href} variants={item}>
                  <a
                    href={link.href}
                    onClick={onClose}
                    className="group flex items-baseline gap-4 py-2 font-display text-5xl tracking-wide text-bone uppercase transition-colors hover:text-red sm:text-6xl"
                  >
                    <span className="font-sans text-sm text-bone/30 transition-colors group-hover:text-red">
                      0{index + 1}
                    </span>
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            <motion.a
              variants={item}
              href="/#consejos"
              onClick={onClose}
              className="mt-auto rounded-full bg-red px-6 py-4 text-center font-semibold text-bone shadow-[0_0_32px_-8px] shadow-red/60 transition-colors hover:bg-red-600"
            >
              Ver consejos
            </motion.a>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
