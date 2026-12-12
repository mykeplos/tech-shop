import { motion, useReducedMotion, type Variants } from 'motion/react'
import { MagneticButton } from '../components/ui/MagneticButton'
import { ParallaxWord } from '../components/ui/ParallaxWord'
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
    <section className="relative isolate flex min-h-[75vh] items-center overflow-hidden py-24">
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -z-10 size-[32rem] -translate-1/2 rounded-full bg-red/20 blur-3xl"
      />
      <ParallaxWord
        distance={-20}
        className="absolute top-1/2 left-1/2 -z-10 -translate-1/2 font-display text-[45vw] leading-none text-bone/[0.04] md:text-[32vw]"
      >
        404
      </ParallaxWord>

      <motion.div
        variants={container}
        initial={reduceMotion ? false : 'hidden'}
        animate={done ? 'visible' : 'hidden'}
        className="mx-auto max-w-3xl px-6 text-center"
      >
        <motion.p variants={item} className="mb-4 text-xs font-semibold font-mono tracking-[0.2em] text-red-soft uppercase">
          Error 404
        </motion.p>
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
            className="rounded-full bg-red px-8 py-3.5 text-sm font-semibold tracking-wide text-bone uppercase shadow-[0_0_24px_-4px_rgba(179,38,30,0.6)] transition-colors duration-300 hover:bg-red-600"
          >
            Volver al inicio
          </MagneticButton>
          <a
            href="/#guias"
            className="text-sm font-semibold tracking-wide text-bone/70 uppercase transition-colors duration-300 hover:text-red"
          >
            Ver guías
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
