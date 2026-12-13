import { motion, useReducedMotion, type Variants } from 'motion/react'
import { MagneticButton } from '../components/ui/MagneticButton'
import { TextLink } from '../components/ui/TextLink'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { usePreloader } from '../hooks/usePreloader'

const EASE = [0.22, 1, 0.36, 1] as const

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 32, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: EASE } },
}

export function NotFoundPage() {
  const { done } = usePreloader()
  const reduceMotion = useReducedMotion()
  useDocumentTitle('Página no encontrada')

  return (
    <section className="flex min-h-[75vh] items-center py-24">
      <motion.div
        variants={container}
        initial={reduceMotion ? false : 'hidden'}
        animate={done ? 'visible' : 'hidden'}
        className="mx-auto max-w-3xl px-6 text-center"
      >
        <motion.h1
          variants={item}
          className="font-display text-6xl leading-[0.9] tracking-wide text-bone uppercase md:text-8xl"
        >
          Página no <span className="text-red-soft">encontrada</span>
        </motion.h1>
        <motion.p variants={item} className="mx-auto mt-6 max-w-md text-bone/70 md:text-lg">
          El enlace está roto o la página ya no existe. Vuelve al inicio o revisa nuestras guías.
        </motion.p>
        <motion.div variants={item} className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row">
          <MagneticButton
            href="/"
            className="rounded-full bg-red px-8 py-3.5 text-base font-semibold text-bone shadow-[0_0_24px_-4px_rgba(179,38,30,0.6)] transition-colors duration-300 hover:bg-red-600"
          >
            Volver al inicio
          </MagneticButton>
          <TextLink href="/#guias">Ver guías</TextLink>
        </motion.div>
      </motion.div>
    </section>
  )
}
