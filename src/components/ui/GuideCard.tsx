import { useRef, type PointerEvent } from 'react'
import { Link } from 'react-router'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { placeholderImage } from '../../lib/placeholderImage'
import type { GuideCardData } from '../../types/guide'
import { FallbackImage } from './FallbackImage'

type GuideCardProps = {
  guide: GuideCardData
  index: number
}

const EASE = [0.22, 1, 0.36, 1] as const
const TILT_DEG = 6
const SPRING = { stiffness: 220, damping: 22, mass: 0.5 }
const IMAGE_HOVER =
  'transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100'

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
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      whileHover={reduceMotion ? undefined : { y: -8 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="group relative h-full rounded-card"
    >
      {/* Lit border + outer glow, revealed with opacity only */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-40 rounded-[inherit] border border-red-soft/60 opacity-0 shadow-[0_0_36px_-8px_rgba(179,38,30,0.6)] transition-opacity duration-300 group-focus-within:opacity-100 group-hover:opacity-100"
      />

      <div className="relative flex h-full flex-col overflow-hidden rounded-[inherit] border border-bone/10 glass">
      {/* Diagonal shine sweeping across on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 -translate-x-full bg-linear-115 from-transparent from-35% via-bone/10 via-50% to-transparent to-65% transition-transform duration-700 ease-out group-hover:translate-x-full motion-reduce:hidden"
      />

      <div className="relative aspect-[300/220] overflow-hidden bg-charcoal-700/60">
        <FallbackImage
          src={`/guides/${slug}.webp`}
          fallbackSrc={placeholderImage(icon)}
          alt=""
          loading="lazy"
          className={`size-full object-cover ${IMAGE_HOVER}`}
          fallbackClassName={`size-full object-contain p-6 ${IMAGE_HOVER}`}
        />
        <span
          aria-hidden="true"
          className="absolute top-3 left-3 rounded-lg bg-charcoal/70 px-2.5 py-1 font-display text-2xl leading-none text-bone/70"
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="flex items-center gap-2 font-mono text-xs font-medium tracking-[0.15em] text-red-soft uppercase">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-none stroke-current stroke-[1.5]">
            <path
              d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5zM13 4h5.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H13z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Guía de compra
        </p>
        <h3 className="text-2xl leading-tight font-semibold text-bone">
          <Link to={`/guias/${slug}`} className="after:absolute after:inset-0 after:z-30 focus-visible:outline-none">
            {name}
          </Link>
        </h3>
        <p className="max-w-prose text-base leading-body text-bone/70">{summary}</p>
        <span className="mt-auto flex items-center gap-2 pt-3 text-base font-semibold text-bone">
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
      </div>
    </motion.article>
  )
}
