import { Reveal } from '../../../components/ui/Reveal'
import { ParallaxWord } from '../../../components/ui/ParallaxWord'
import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'motion/react'
import { DeviceCard } from '../../../components/ui/DeviceCard'
import { DEVICES } from '../../../data/devices'
import { DEVICE_CATEGORY_LABELS, type DeviceCategory } from '../../../types/device'

type Filter = 'all' | DeviceCategory

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Todos' },
  ...(Object.keys(DEVICE_CATEGORY_LABELS) as DeviceCategory[]).map((value) => ({
    value,
    label: DEVICE_CATEGORY_LABELS[value],
  })),
]

const EASE = [0.22, 1, 0.36, 1] as const

const item: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

const grid: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

export function Devices() {
  const [filter, setFilter] = useState<Filter>('all')
  const reduceMotion = useReducedMotion()

  const devices = useMemo(
    () => (filter === 'all' ? DEVICES : DEVICES.filter((d) => d.category === filter)),
    [filter],
  )

  return (
    <section id="dispositivos" className="relative isolate overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative mb-10 text-center md:text-left">
          <ParallaxWord
            className="absolute -top-6 left-1/2 -z-10 -translate-x-1/2 font-display text-[22vw] leading-none whitespace-nowrap text-bone/3 uppercase md:left-0 md:translate-x-0 md:text-[14vw]"
          >
            Equipos
          </ParallaxWord>
          <Reveal>
            <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-red uppercase">
              Los equipos de los que hablamos
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-5xl leading-none text-bone uppercase md:text-7xl">
              Dispositivos
            </h2>
          </Reveal>
        </div>

        <div role="tablist" aria-label="Filtrar por categoría" className="mb-10 flex flex-wrap justify-center gap-2 md:justify-start">
          {FILTERS.map(({ value, label }) => {
            const active = filter === value
            return (
              <button
                key={value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(value)}
                className={`relative rounded-full border px-5 py-2 text-sm font-semibold tracking-wide transition-colors duration-300 ${
                  active ? 'border-transparent text-bone' : 'border-bone/15 text-bone/60 hover:text-bone'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="device-filter-pill"
                    transition={
                      reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }
                    }
                    className="absolute inset-0 -z-10 rounded-full bg-red shadow-[0_0_20px_-4px_rgba(179,38,30,0.6)]"
                  />
                )}
                {label}
              </button>
            )
          })}
        </div>

        <motion.div
          variants={grid}
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {devices.map((device) => (
              <motion.div
                key={device.id}
                layout={!reduceMotion}
                exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.95, transition: { duration: 0.25 } }}
                variants={item}
              >
                <DeviceCard device={device} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
