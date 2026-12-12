import { useRef, type PointerEvent } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { DEVICE_CATEGORY_LABELS, type Device } from '../../types/device'
import { FallbackImage } from './FallbackImage'

type DeviceCardProps = {
  device: Device
}

const EASE = [0.22, 1, 0.36, 1] as const
const TILT_DEG = 6
const SPRING = { stiffness: 220, damping: 22, mass: 0.5 }

export function DeviceCard({ device }: DeviceCardProps) {
  const ref = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { name, category, image, fallbackImage } = device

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
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-bone/10 bg-charcoal-600/70 transition-[border-color,box-shadow] duration-300 hover:border-red/60 hover:shadow-[0_0_32px_-8px_rgba(179,38,30,0.55)]"
    >
      {/* Diagonal shine sweeping across on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 -translate-x-full bg-linear-115 from-transparent from-35% via-bone/10 via-50% to-transparent to-65% transition-transform duration-700 ease-out group-hover:translate-x-full motion-reduce:hidden"
      />

      <div className="aspect-[300/260] overflow-hidden bg-charcoal-700/60">
        <FallbackImage
          src={image}
          fallbackSrc={fallbackImage}
          alt={name}
          loading="lazy"
          className="size-full object-contain p-4 transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="text-xs font-semibold tracking-[0.2em] text-bone/50 uppercase">
          {DEVICE_CATEGORY_LABELS[category]}
        </p>
        <h3 className="text-lg leading-tight font-semibold text-bone">{name}</h3>
      </div>
    </motion.article>
  )
}
