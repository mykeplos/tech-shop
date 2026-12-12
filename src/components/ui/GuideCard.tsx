import { useRef, type PointerEvent } from 'react'
import { Link } from 'react-router'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { placeholderImage } from '../../lib/placeholderImage'
import type { Guide } from '../../types/guide'

type GuideCardProps = {
  guide: Guide
  index: number
}

const EASE = [0.22, 1, 0.36, 1] as const
const TILT_DEG = 6
const SPRING = { stiffness: 220, damping: 22, mass: 0.5 }

export function GuideCard({ guide, index }: GuideCardProps) {
  const ref = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { slug, name, summary, icon } = guide

  // Pointer position normalized to [-0.5, 0.5] across the card
  const pointerX = useSpring(useMotionValue(0), SPRING)
  const pointerY = useSpring(useMotionValue(0), SPRING)
  const rotateY = useTransform(pointerX, [-0.5, 0.5], [-TILT_DEG, TILT_DEG])
  const rotateX = useTransform(pointerY, [-0.5, 0.5], [TILT_DEG, -TILT_DEG])

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (reduceMotion || event.pointerType !== 'mouse' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5)
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  function handlePointerLeave() {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <motion.article
      ref={ref}
      data-cursor="guide"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      whileHover={reduceMotion ? undefined : { y: -8 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-bone/10 bg-charcoal-600/70 transition-[border-color,box-shadow] duration-300 focus-within:border-red/60 hover:border-red/60 hover:shadow-[0_0_32px_-8px_rgba(179,38,30,0.55)]"
    >
      {/* Diagonal shine sweeping across on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 -translate-x-full bg-linear-115 from-transparent from-35% via-bone/10 via-50% to-transparent to-65% transition-transform duration-700 ease-out group-hover:translate-x-full motion-reduce:hidden"
      />

      <div className="relative aspect-[300/220] overflow-hidden bg-charcoal-700/60">
        <span
          aria-hidden="true"
          className="absolute top-4 left-5 font-display text-5xl leading-none text-bone/10"
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <img
          src={placeholderImage(icon)}
          alt=""
          loading="lazy"
          className="size-full object-contain p-6 transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="text-xs font-semibold tracking-[0.2em] text-red uppercase">Guía de compra</p>
        <h3 className="font-display text-3xl leading-none tracking-wide text-bone uppercase">
          <Link to={`/guias/${slug}`} className="after:absolute after:inset-0 after:z-30 focus-visible:outline-none">
            {name}
          </Link>
        </h3>
        <p className="text-sm text-bone/60">{summary}</p>
        <span className="mt-auto flex items-center gap-2 pt-3 text-sm font-semibold tracking-wide text-bone uppercase">
          Ver guía
          <svg
            viewBox="0 0 20 20"
            aria-hidden="true"
            className="size-4 fill-none stroke-red stroke-2 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1.5"
          >
            <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </motion.article>
  )
}
