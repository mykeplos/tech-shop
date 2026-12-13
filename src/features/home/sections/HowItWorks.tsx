import { motion, useReducedMotion, type Variants } from 'motion/react'
import { Reveal } from '../../../components/ui/Reveal'
import { SectionHeader } from '../../../components/ui/SectionHeader'

type Step = {
  title: string
  description: string
  /** SVG path data for a 24×24 line icon */
  icon: string
}

const STEPS: Step[] = [
  {
    title: 'Cuéntanos para qué lo usas',
    description: 'Estudiar, trabajar, jugar o solo lo básico. Partimos por tu día a día, no por la ficha técnica.',
    icon: 'M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4 4v-4h0A2 2 0 0 1 4 14zM8 9h8M8 12h5',
  },
  {
    title: 'Te explicamos qué mirar',
    description: 'Qué significa cada característica, cuánto basta para tu uso y en qué no vale la pena gastar de más.',
    icon: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  },
  {
    title: 'Te recomendamos modelos',
    description: 'Comparamos opciones frente a frente y te decimos cuál conviene, con argumentos claros.',
    icon: 'M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z',
  },
]

const EASE = [0.22, 1, 0.36, 1] as const

const grid: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

export function HowItWorks() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="como-funciona" aria-labelledby="como-funciona-title" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          id="como-funciona-title"
          title="Cómo funciona"
          intro="Elegir un equipo no debería ser complicado. Te acompañamos desde lo que necesitas hasta el modelo que te conviene."
        />

        <motion.ol
          variants={grid}
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-6 md:grid-cols-3"
        >
          {STEPS.map((step, index) => (
            <motion.li
              key={step.title}
              variants={item}
              className="relative flex flex-col gap-4 rounded-card border border-bone/10 p-6 glass transition-colors duration-300 hover:border-red-soft/40"
            >
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-xl border border-bone/10 bg-charcoal-700/60">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-none stroke-red-soft stroke-[1.5]">
                    <path d={step.icon} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span aria-hidden="true" className="font-display text-5xl leading-none text-bone/10">
                  {index + 1}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-bone">
                <span className="sr-only">Paso {index + 1}: </span>
                {step.title}
              </h3>
              <p className="text-base leading-body text-bone/70">{step.description}</p>
            </motion.li>
          ))}
        </motion.ol>

        <Reveal delay={0.1} className="mt-10 flex justify-center">
          <a
            href="/comparar"
            className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-red px-8 py-3.5 text-base font-semibold text-bone shadow-[0_0_24px_-4px_rgba(179,38,30,0.6)] transition-colors duration-300 hover:bg-red-600"
          >
            Empieza a comparar
            <svg
              viewBox="0 0 20 20"
              aria-hidden="true"
              className="size-4 fill-none stroke-current stroke-2 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1"
            >
              <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
