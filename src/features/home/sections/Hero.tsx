import { useRef, type PointerEvent } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from 'motion/react'
import heroProduct from '../../../assets/hero-product.svg'
import { FallbackImage } from '../../../components/ui/FallbackImage'
import { MagneticButton } from '../../../components/ui/MagneticButton'
import { ParallaxWord } from '../../../components/ui/ParallaxWord'
import { usePreloader } from '../../../hooks/usePreloader'

type Badge = {
  title: string
  description: string
  /** SVG path data for a 24×24 line icon */
  icon: string
}

type TitleWord = {
  text: string
  accent?: boolean
}

const BADGES: Badge[] = [
  {
    title: 'Guías de compra',
    description: 'Qué mirar antes de elegir',
    icon: 'M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5zM13 4h5.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H13zM7 8h1M7 11h1M16 8h1M16 11h1',
  },
  {
    title: 'Comparativas',
    description: 'Equipos frente a frente, sin rodeos',
    icon: 'M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0zM8 21h8',
  },
  {
    title: 'Tips prácticos',
    description: 'Saca más provecho a lo que ya tienes',
    icon: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3z',
  },
]

type HeroPhoto = {
  src: string
  alt: string
  /** Grid placement inside the collage */
  className: string
}

const HERO_PHOTOS: HeroPhoto[] = [
  {
    src: '/home/hero-1.webp',
    alt: 'Persona estudiando con un notebook',
    className: 'col-span-3 row-span-2',
  },
  {
    src: '/home/hero-2.webp',
    alt: 'Celular en la mano mostrando una app',
    className: 'col-span-2',
  },
  {
    src: '/home/hero-3.webp',
    alt: 'Audífonos sobre un escritorio con luz roja',
    className: 'col-span-2',
  },
]

const TITLE: TitleWord[] = [{ text: '¿Qué' }, { text: 'equipo' }, { text: 'necesitas?', accent: true }]

const EASE = [0.22, 1, 0.36, 1] as const
const TILT_DEG = 12
const GLOW_SIZE = 640
const SPRING = { stiffness: 120, damping: 20, mass: 0.5 }

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}

const titleWords: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const titleWord: Variants = {
  hidden: { y: '110%' },
  visible: { y: '0%', transition: { duration: 0.8, ease: EASE } },
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { done } = usePreloader()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])

  // Pointer position normalized to [-0.5, 0.5] across the section
  const pointerX = useSpring(useMotionValue(0), SPRING)
  const pointerY = useSpring(useMotionValue(0), SPRING)
  const rotateY = useTransform(pointerX, [-0.5, 0.5], [-TILT_DEG, TILT_DEG])
  const rotateX = useTransform(pointerY, [-0.5, 0.5], [TILT_DEG, -TILT_DEG])
  const imageX = useTransform(pointerX, [-0.5, 0.5], [-16, 16])
  const imageY = useTransform(pointerY, [-0.5, 0.5], [-16, 16])

  // Glow position in px relative to the section
  const glowX = useSpring(useMotionValue(0), SPRING)
  const glowY = useSpring(useMotionValue(0), SPRING)
  const glowOpacity = useSpring(0, { stiffness: 80, damping: 20 })

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (reduceMotion || event.pointerType !== 'mouse' || !sectionRef.current) return
    const rect = sectionRef.current.getBoundingClientRect()
    const localX = event.clientX - rect.left
    const localY = event.clientY - rect.top
    pointerX.set(localX / rect.width - 0.5)
    pointerY.set(localY / rect.height - 0.5)
    glowX.set(localX - GLOW_SIZE / 2)
    glowY.set(localY - GLOW_SIZE / 2)
    glowOpacity.set(1)
  }

  function handlePointerLeave() {
    pointerX.set(0)
    pointerY.set(0)
    glowOpacity.set(0)
  }

  const initial = reduceMotion ? false : 'hidden'
  const entrance = done ? 'visible' : 'hidden'

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative isolate overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24"
    >
      {/* Cursor-following red glow */}
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ x: glowX, y: glowY, opacity: glowOpacity, width: GLOW_SIZE, height: GLOW_SIZE }}
          className="pointer-events-none absolute top-0 left-0 -z-10 rounded-full bg-[radial-gradient(circle,rgba(179,38,30,0.22)_0%,transparent_65%)]"
        />
      )}

      {/* Giant background word with scroll parallax */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { y: bgY }}
        className="pointer-events-none absolute inset-x-0 top-8 -z-10 flex justify-center select-none"
      >
        <ParallaxWord
          distance={-20}
          className="font-display text-[38vw] leading-none tracking-tight text-bone/3 uppercase md:text-[30vw]"
        >
          Tech
        </ParallaxWord>
      </motion.div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
        {/* Copy */}
        <motion.div
          variants={container}
          initial={initial}
          animate={entrance}
          className="text-center md:text-left"
        >
          <motion.p
            variants={item}
            className="mb-4 text-xs font-semibold font-mono tracking-[0.2em] text-red-soft uppercase"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-bone/10 px-3 py-1.5 glass">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-red-soft" />
              Guías y consejos sin tecnicismos
            </span>
          </motion.p>

          <motion.h1
            variants={titleWords}
            className="font-display text-5xl leading-[0.95] text-bone uppercase sm:text-6xl lg:text-7xl"
          >
            {TITLE.map((word, index) => (
              <span key={index} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span
                  variants={titleWord}
                  className={`inline-block ${word.accent ? 'text-red-soft' : ''}`}
                >
                  {word.text}
                </motion.span>
                {index < TITLE.length - 1 && ' '}
              </span>
            ))}
          </motion.h1>

          <motion.p
            variants={item}
            className="mx-auto mt-6 max-w-prose text-base leading-body text-bone/75 md:mx-0 md:text-lg"
          >
            Te contamos qué mirar, cuánto basta y qué evitar según cómo lo vas a usar. Sin jerga, sin
            gastar de más.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-col items-center gap-4 sm:flex-row md:justify-start"
          >
            <MagneticButton
              href="/#guias"
              className="rounded-full bg-red px-8 py-3.5 text-base font-semibold text-bone shadow-[0_0_24px_-4px_rgba(179,38,30,0.6)] transition-colors duration-300 hover:bg-red-600"
            >
              Ver guías
            </MagneticButton>

            <a
              href="/comparar"
              className="group inline-flex items-center gap-2 rounded-full border border-bone/15 px-7 py-3.5 text-base font-semibold text-bone glass transition-colors duration-300 hover:border-red-soft/60"
            >
              Comparar
              <svg
                viewBox="0 0 20 20"
                aria-hidden="true"
                className="size-4 fill-none stroke-red-soft stroke-[1.75] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1"
              >
                <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </motion.div>
        </motion.div>

        {/* Product image with red glow and 3D tilt */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
          animate={done ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
          className="relative mx-auto w-full max-w-md perspective-[1000px]"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 m-auto size-3/4 rounded-full bg-red/40 blur-3xl"
          />
          <motion.div
            style={reduceMotion ? undefined : { rotateX, rotateY, x: imageX, y: imageY }}
            className="transform-3d"
          >
            <motion.div
              animate={reduceMotion ? undefined : { y: [-8, 8] }}
              transition={{ duration: 4, ease: 'easeInOut', repeat: Infinity, repeatType: 'mirror' }}
            >
              <div className="grid aspect-[5/6] grid-cols-5 grid-rows-2 gap-3 drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]">
                {HERO_PHOTOS.map((photo) => (
                  <div
                    key={photo.src}
                    className={`overflow-hidden rounded-card border border-bone/10 bg-charcoal-700/80 ${photo.className}`}
                  >
                    <FallbackImage
                      src={photo.src}
                      fallbackSrc={heroProduct}
                      alt={photo.alt}
                      className="size-full object-cover"
                      fallbackClassName="size-full object-contain p-6"
                    />
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Badges */}
      <motion.ul
        variants={container}
        initial={initial}
        whileInView={done ? 'visible' : undefined}
        viewport={{ once: true, amount: 0.4 }}
        className="mx-auto mt-16 grid max-w-7xl gap-4 px-6 sm:grid-cols-3"
      >
        {BADGES.map((badge) => (
          <motion.li
            key={badge.title}
            variants={item}
            className="flex items-start gap-4 rounded-card border border-bone/10 p-5 glass transition-colors duration-300 hover:border-red-soft/40"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-bone/10 bg-charcoal-700/60">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="size-5 fill-none stroke-red-soft stroke-[1.5]"
              >
                <path d={badge.icon} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span>
              <span className="block text-lg font-semibold text-bone">{badge.title}</span>
              <span className="mt-1 block text-base leading-body text-bone/70">{badge.description}</span>
            </span>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  )
}
