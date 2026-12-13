import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { motion, useReducedMotion, type Variants } from 'motion/react'
import { FallbackImage } from '../components/ui/FallbackImage'
import { ParallaxWord } from '../components/ui/ParallaxWord'
import { Reveal } from '../components/ui/Reveal'
import { compareUrl, findModel, type ModelEntry } from '../data/models'
import { SpecTable } from '../features/models/SpecTable'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { usePreloader } from '../hooks/usePreloader'
import { formatClp, formatDateEsCl } from '../lib/formatClp'
import { placeholderImage } from '../lib/placeholderImage'
import { GUIDE_PROFILE_LABELS, MODEL_TIER_LABELS } from '../types/guide'
import { NotFoundPage } from './NotFoundPage'

const EASE = [0.22, 1, 0.36, 1] as const

const heroContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
}

const heroItem: Variants = {
  hidden: { opacity: 0, y: 32, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: EASE } },
}

const photoItem: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.9, ease: EASE } },
}

export function ModelPage() {
  const { id } = useParams()
  const entry = findModel(id)
  if (!entry) return <NotFoundPage />
  return <ModelContent key={entry.model.id} entry={entry} />
}

type ModelContentProps = {
  entry: ModelEntry
}

function ModelContent({ entry }: ModelContentProps) {
  const { model, guide } = entry
  const { done } = usePreloader()
  const reduceMotion = useReducedMotion()
  const [min, max] = model.priceRangeCLP
  const siblings = guide.models.filter((other) => other.id !== model.id)
  useDocumentTitle(`${model.brand} ${model.model}`)

  return (
    <>
      <section className="relative isolate overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24">
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 -z-10 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red/20 blur-3xl"
        />
        <ParallaxWord
          distance={-20}
          className="absolute top-1/2 left-0 -z-10 -translate-y-1/2 font-display text-[32vw] leading-none whitespace-nowrap text-bone/[0.04] uppercase md:text-[22vw]"
        >
          {model.brand}
        </ParallaxWord>

        <motion.div
          variants={heroContainer}
          initial={reduceMotion ? false : 'hidden'}
          animate={done ? 'visible' : 'hidden'}
          className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16"
        >
          <motion.figure variants={photoItem} className="flex flex-col gap-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-card border border-bone/10 bg-charcoal-600 shadow-[0_0_60px_-20px_rgba(179,38,30,0.5)]">
              <FallbackImage
                src={model.image}
                fallbackSrc={placeholderImage(guide.icon)}
                alt={`${model.brand} ${model.model}`}
                className="size-full object-cover"
                fallbackClassName="size-full object-contain p-16 opacity-80"
              />
              <span className="absolute top-4 left-4 rounded-full border border-bone/20 bg-charcoal/80 px-3 py-1 text-xs font-semibold font-mono tracking-[0.15em] text-bone uppercase backdrop-blur-sm">
                Gama {MODEL_TIER_LABELS[model.tier].toLowerCase()}
              </span>
            </div>
            {model.credit && (
              <figcaption className="text-xs text-bone/40">
                Foto:{' '}
                <a href={model.credit.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-bone/70">
                  {model.credit.author} / {model.credit.source}
                </a>
              </figcaption>
            )}
          </motion.figure>

          <div className="flex min-w-0 flex-col">
            <motion.nav variants={heroItem} aria-label="Ruta" className="mb-6 text-xs font-semibold tracking-[0.3em] uppercase">
              <Link to="/#guias" className="text-bone/60 transition-colors duration-300 hover:text-red">
                Guías
              </Link>
              <span className="mx-3 text-bone/30">/</span>
              <Link to={`/guias/${guide.slug}#modelos`} className="text-bone/60 transition-colors duration-300 hover:text-red">
                {guide.name}
              </Link>
              <span className="mx-3 text-bone/30">/</span>
              <span className="text-red-soft">Ficha</span>
            </motion.nav>

            <motion.p variants={heroItem} className="text-xs font-semibold font-mono tracking-[0.25em] text-red-soft uppercase">
              {model.brand}
            </motion.p>
            <motion.h1
              variants={heroItem}
              className="mt-2 font-display text-5xl leading-[0.95] tracking-wide text-bone uppercase md:text-7xl"
            >
              {model.model}
            </motion.h1>

            <motion.div variants={heroItem} className="mt-6">
              <p className="font-mono text-2xl text-bone md:text-3xl">
                {formatClp(min)} <span className="text-bone/40">–</span> {formatClp(max)}
              </p>
              <p className="mt-1 text-sm text-bone/50">Precio referencial en Chile al {formatDateEsCl(guide.pricesUpdatedAt)}</p>
            </motion.div>

            <motion.ul variants={heroItem} className="mt-6 flex flex-col gap-2 text-bone/80">
              {model.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3">
                  <span aria-hidden="true" className="text-red-soft">
                    ·
                  </span>
                  {highlight}
                </li>
              ))}
            </motion.ul>

            <motion.div variants={heroItem} className="mt-6">
              <p className="mb-2 text-xs font-semibold font-mono tracking-[0.15em] text-bone/60 uppercase">Ideal para</p>
              <ul className="flex flex-wrap gap-2">
                {model.bestFor.map((profile) => (
                  <li key={profile} className="rounded-full border border-bone/15 px-4 py-1 text-sm text-bone/70">
                    {GUIDE_PROFILE_LABELS[profile]}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={heroItem} className="mt-8 flex flex-wrap gap-3">
              <Link
                to={compareUrl([model.id])}
                className="rounded-full bg-red px-6 py-3 text-sm font-semibold text-bone shadow-[0_0_20px_-4px_rgba(179,38,30,0.7)] transition-colors duration-300 hover:bg-red-600"
              >
                Comparar
              </Link>
              <Link
                to={`/guias/${guide.slug}`}
                className="rounded-full border border-bone/20 px-6 py-3 text-sm font-semibold text-bone transition-[border-color,color] duration-300 hover:border-red hover:text-red-soft"
              >
                Ver guía de {guide.name.toLowerCase()}
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <div className="mx-auto flex max-w-7xl flex-col gap-20 px-6 pb-24 md:gap-28">
        <ModelBlock id="por-que" eyebrow="Nuestra opinión" title="Por qué lo recomendamos">
          <Reveal amount={0.3}>
            <p className="max-w-3xl border-l-2 border-red pl-6 text-lg text-bone/85 md:text-2xl">{model.why}</p>
          </Reveal>
        </ModelBlock>

        <ModelBlock id="specs" eyebrow="Datos del fabricante" title="Ficha técnica">
          <Reveal amount={0.1}>
            <SpecTable specs={model.specs} />
            <p className="mt-4 text-sm text-bone/50">
              Solo mostramos datos verificados; lo que no pudimos confirmar queda fuera. Las fichas oficiales están en las{' '}
              <Link to={`/guias/${guide.slug}#fuentes`} className="underline transition-colors duration-300 hover:text-bone">
                fuentes de la guía
              </Link>
              .
            </p>
          </Reveal>
        </ModelBlock>

        {siblings.length > 0 && (
          <nav aria-label="Otros modelos de la guía" className="border-t border-bone/10 pt-10">
            <p className="mb-5 text-xs font-semibold font-mono tracking-[0.2em] text-bone/60 uppercase">
              Otros modelos de {guide.name.toLowerCase()}
            </p>
            <ul className="flex flex-wrap gap-3">
              {siblings.map((other) => (
                <li key={other.id} className="flex">
                  <Link
                    to={`/modelos/${other.id}`}
                    className="block rounded-full border border-bone/15 px-5 py-2 text-sm font-semibold text-bone/70 transition-[border-color,color,box-shadow] duration-300 hover:border-red hover:text-bone hover:shadow-[0_0_16px_-4px_rgba(179,38,30,0.7)]"
                  >
                    {other.brand} {other.model}
                  </Link>
                </li>
              ))}
              <li className="flex">
                <Link
                  to={compareUrl(guide.models.map((other) => other.id).slice(0, 3))}
                  className="block rounded-full border border-red/50 px-5 py-2 text-sm font-semibold text-red-soft transition-[border-color,color] duration-300 hover:border-red hover:text-bone"
                >
                  Comparar los {Math.min(guide.models.length, 3)}
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </>
  )
}

type ModelBlockProps = {
  id: string
  eyebrow: string
  title: string
  children: ReactNode
}

function ModelBlock({ id, eyebrow, title, children }: ModelBlockProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20">
      <Reveal className="mb-8">
        <p className="mb-3 text-xs font-semibold font-mono tracking-[0.2em] text-red-soft uppercase">{eyebrow}</p>
        <h2 id={`${id}-title`} className="font-display text-4xl leading-none text-bone uppercase md:text-6xl">
          {title}
        </h2>
      </Reveal>
      {children}
    </section>
  )
}
