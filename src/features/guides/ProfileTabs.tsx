import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { GUIDE_PROFILE_LABELS, type GuideProfile } from '../../types/guide'

type ProfileTabsProps = {
  profiles: GuideProfile[]
}

const EASE = [0.22, 1, 0.36, 1] as const

export function ProfileTabs({ profiles }: ProfileTabsProps) {
  const baseId = useId()
  const reduceMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const profile = profiles[activeIndex]

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const last = profiles.length - 1
    const next =
      event.key === 'ArrowRight'
        ? activeIndex === last ? 0 : activeIndex + 1
        : event.key === 'ArrowLeft'
          ? activeIndex === 0 ? last : activeIndex - 1
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? last
              : null
    if (next === null) return
    event.preventDefault()
    setActiveIndex(next)
    tabRefs.current[next]?.focus()
  }

  const tabId = (index: number) => `${baseId}-tab-${index}`
  const panelId = `${baseId}-panel`

  return (
    <div>
      <div
        role="tablist"
        aria-label="Perfiles de uso"
        onKeyDown={handleKeyDown}
        className="isolate mb-8 flex flex-wrap gap-2"
      >
        {profiles.map(({ id }, index) => {
          const selected = index === activeIndex
          return (
            <button
              key={id}
              ref={(element) => {
                tabRefs.current[index] = element
              }}
              id={tabId(index)}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              className={`relative min-h-11 rounded-full border px-5 text-sm font-semibold tracking-wide transition-colors duration-300 ${
                selected ? 'border-transparent text-bone' : 'border-bone/15 text-bone/60 hover:text-bone'
              }`}
            >
              {selected && (
                <motion.span
                  layoutId={`${baseId}-profile-pill`}
                  transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full bg-red shadow-[0_0_20px_-4px_rgba(179,38,30,0.6)]"
                />
              )}
              {GUIDE_PROFILE_LABELS[id]}
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={profile.id}
          id={panelId}
          role="tabpanel"
          aria-labelledby={tabId(activeIndex)}
          tabIndex={0}
          initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } }}
          exit={{ opacity: 0, y: reduceMotion ? 0 : -8, transition: { duration: 0.2, ease: EASE } }}
          className="grid gap-6 rounded-card border border-bone/10 glass p-6 md:p-8 lg:grid-cols-[1.2fr_1fr] lg:gap-10"
        >
          <dl className="grid gap-px overflow-hidden rounded-xl border border-bone/10 bg-bone/10 sm:grid-cols-2">
            {profile.specs.map(({ label, value }) => (
              <div key={label} className="flex flex-col gap-1 bg-charcoal-600 p-4">
                <dt className="text-xs font-semibold font-mono tracking-[0.15em] text-bone/60 uppercase">{label}</dt>
                <dd className="font-mono text-sm font-medium text-bone">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-col justify-center gap-3 border-l-2 border-red pl-5">
            <p className="text-xs font-semibold font-mono tracking-[0.2em] text-red-soft uppercase">Por qué</p>
            <p className="text-bone/80 md:text-lg">{profile.why}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
