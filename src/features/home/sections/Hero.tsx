import { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from 'motion/react'
import heroProduct from '../../../assets/hero-product.svg'

type Badge = {
  title: string
  description: string
}

const BADGES: Badge[] = [
  { title: 'Envío rápido', description: '24-48 h a todo el país' },
  { title: 'Garantía', description: '12 meses en todos los equipos' },
  { title: 'Soporte experto', description: 'Asesoría antes y después' },
]

const EASE = [0.22, 1, 0.36, 1] as const

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])

  const initial = reduceMotion ? false : 'hidden'

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24"
    >
      {/* Giant background word with scroll parallax */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { y: bgY }}
        className="pointer-events-none absolute inset-x-0 top-8 -z-10 flex justify-center select-none"
      >
        <span className="font-display text-[38vw] leading-none tracking-tight text-bone/3 uppercase md:text-[30vw]">
          Tech
        </span>
      </motion.div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
        {/* Copy */}
        <motion.div
          variants={container}
          initial={initial}
          animate="visible"
          className="text-center md:text-left"
        >
          <motion.p
            variants={item}
            className="mb-4 text-xs font-semibold tracking-[0.3em] text-red uppercase"
          >
            Nueva temporada
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display text-5xl leading-[0.95] text-bone uppercase sm:text-6xl lg:text-7xl"
          >
            Tecnología que <span className="text-red">habla</span> por ti
          </motion.h1>

          <motion.p
            variants={item}
            className="mx-auto mt-6 max-w-md text-base text-bone/70 md:mx-0 md:text-lg"
          >
            Equipos seleccionados por expertos, con el rendimiento y el diseño que tu día a día
            merece.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-col items-center gap-6 sm:flex-row md:justify-start"
          >
            <a
              href="#productos"
              className="rounded-full bg-red px-8 py-3.5 text-sm font-semibold tracking-wide text-bone uppercase shadow-[0_0_24px_-4px_rgba(179,38,30,0.6)] transition-colors duration-300 hover:bg-red-600"
            >
              Explorar productos
            </a>

            <div className="flex items-center gap-3" aria-label="Valoración 4,9 de 5">
              <div className="flex gap-0.5 text-red" aria-hidden="true">
                {Array.from({ length: 5 }, (_, i) => (
                  <svg key={i} viewBox="0 0 20 20" className="size-4 fill-current">
                    <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm text-bone/70">
                <span className="font-semibold text-bone">4,9</span> · +2.000 reseñas
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Product image with red glow */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 m-auto size-3/4 rounded-full bg-red/40 blur-3xl"
          />
          <motion.div
            animate={reduceMotion ? undefined : { y: [-8, 8] }}
            transition={{ duration: 4, ease: 'easeInOut', repeat: Infinity, repeatType: 'mirror' }}
          >
            <motion.img
              src={heroProduct}
              alt="Smartphone de última generación"
              whileHover={reduceMotion ? undefined : { rotate: -4, scale: 1.03 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="relative w-full drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Badges */}
      <motion.ul
        variants={container}
        initial={initial}
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        className="mx-auto mt-16 grid max-w-7xl gap-4 px-6 sm:grid-cols-3"
      >
        {BADGES.map((badge) => (
          <motion.li
            key={badge.title}
            variants={item}
            className="rounded-2xl border border-bone/10 bg-charcoal-600/60 p-5 backdrop-blur-sm transition-colors duration-300 hover:border-red/40"
          >
            <p className="font-display text-lg tracking-wide text-bone uppercase">{badge.title}</p>
            <p className="mt-1 text-sm text-bone/60">{badge.description}</p>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  )
}
