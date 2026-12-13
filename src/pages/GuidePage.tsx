import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { motion, useReducedMotion, type Variants } from 'motion/react'
import { Accordion } from '../components/ui/Accordion'
import { ParallaxWord } from '../components/ui/ParallaxWord'
import { Reveal } from '../components/ui/Reveal'
import { findGuide, GUIDES } from '../data/guides'
import { GuideToc, type GuideSection } from '../features/guides/GuideToc'
import { ProfileTabs } from '../features/guides/ProfileTabs'
import { RecommendedModels } from '../features/guides/RecommendedModels'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { usePreloader } from '../hooks/usePreloader'
import type { Guide, GuideSource } from '../types/guide'
import { NotFoundPage } from './NotFoundPage'

const SECTIONS: GuideSection[] = [
  { id: 'para-que-sirve', label: 'Para qué sirve' },
  { id: 'que-mirar', label: 'Qué mirar al elegir' },
  { id: 'perfiles', label: 'Según tu perfil' },
  { id: 'modelos', label: 'Modelos recomendados' },
  { id: 'errores', label: 'Errores comunes' },
  { id: 'mitos', label: 'Mitos' },
  { id: 'fuentes', label: 'Fuentes' },
]

const EASE = [0.22, 1, 0.36, 1] as const

const heroContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const heroItem: Variants = {
  hidden: { opacity: 0, y: 32, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: EASE } },
}

export function GuidePage() {
  const { slug } = useParams()
  const guide = findGuide(slug)
  if (!guide) return <NotFoundPage />
  // Keyed so tab/accordion state resets when moving between guides
  return <GuideContent key={guide.slug} guide={guide} />
}

type GuideContentProps = {
  guide: Guide
}

function GuideContent({ guide }: GuideContentProps) {
  const { done } = usePreloader()
  const reduceMotion = useReducedMotion()
  const otherGuides = GUIDES.filter((other) => other.slug !== guide.slug)
  useDocumentTitle(`Guía: ${guide.name}`)
  const sources = guideSources(guide)

  return (
    <>
      <section className="relative isolate overflow-hidden pt-16 pb-16 md:pt-24 md:pb-24">
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 -z-10 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red/20 blur-3xl"
        />
        <ParallaxWord
          distance={-20}
          className="absolute top-1/2 left-0 -z-10 -translate-y-1/2 font-display text-[32vw] leading-none whitespace-nowrap text-bone/[0.04] uppercase md:text-[22vw]"
        >
          {guide.name}
        </ParallaxWord>

        <motion.div
          variants={heroContainer}
          initial={reduceMotion ? false : 'hidden'}
          animate={done ? 'visible' : 'hidden'}
          className="mx-auto max-w-7xl px-6"
        >
          <motion.nav variants={heroItem} aria-label="Ruta" className="mb-6 text-xs font-semibold tracking-[0.3em] uppercase">
            <Link to="/#guias" className="text-bone/60 transition-colors duration-300 hover:text-red">
              Guías
            </Link>
            <span className="mx-3 text-bone/30">/</span>
            <span className="text-red-soft">{guide.name}</span>
          </motion.nav>

          <motion.h1
            variants={heroItem}
            className="font-display text-6xl leading-[0.9] tracking-wide text-bone uppercase sm:text-7xl md:text-9xl"
          >
            {guide.name}
          </motion.h1>

          <motion.p variants={heroItem} className="mt-6 max-w-2xl text-base text-bone/70 md:text-xl">
            {guide.summary}
          </motion.p>

          <motion.ul variants={heroItem} className="mt-8 flex flex-wrap gap-3 text-sm text-bone/60">
            <li className="rounded-full border border-bone/15 px-4 py-1.5">{guide.specs.length} specs explicadas</li>
            <li className="rounded-full border border-bone/15 px-4 py-1.5">{guide.profiles.length} perfiles de uso</li>
            <li className="rounded-full border border-bone/15 px-4 py-1.5">{guide.models.length} modelos recomendados</li>
          </motion.ul>
        </motion.div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-10 px-6 pb-24 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
        <aside className="hidden lg:block">
          <GuideToc sections={SECTIONS} orientation="vertical" className="sticky top-28" />
        </aside>

        <div className="flex min-w-0 flex-col gap-20 md:gap-28">
          <GuideToc
            sections={SECTIONS}
            orientation="horizontal"
            className="sticky top-16 z-10 -mx-6 border-b border-bone/10 bg-charcoal/85 px-6 py-3 backdrop-blur-md lg:hidden"
          />

          <GuideBlock id="para-que-sirve" eyebrow="Usos principales" title="Para qué sirve">
            <ol className="grid gap-4 md:grid-cols-2">
              {guide.uses.map((use, index) => (
                <li key={use}>
                  <Reveal delay={(index % 2) * 0.08} amount={0.4} className="flex h-full gap-4 rounded-card border border-bone/10 glass p-5">
                    <span className="font-display text-3xl leading-none text-red-soft">{String(index + 1).padStart(2, '0')}</span>
                    <p className="text-bone/80">{use}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </GuideBlock>

          <GuideBlock id="que-mirar" eyebrow="Specs clave, en simple" title="Qué mirar al elegir">
            <div className="grid gap-4 md:grid-cols-2">
              {guide.specs.map((spec, index) => (
                <Reveal
                  key={spec.name}
                  delay={(index % 2) * 0.08}
                  amount={0.3}
                  className="flex flex-col gap-4 rounded-card border border-bone/10 glass p-6 transition-[border-color] duration-300 hover:border-red/40"
                >
                  <h3 className="text-xl leading-tight font-semibold text-bone">{spec.name}</h3>
                  <div>
                    <p className="mb-1 text-xs font-semibold font-mono tracking-[0.15em] text-bone/60 uppercase">Qué es</p>
                    <p className="text-sm text-bone/70">{spec.what}</p>
                  </div>
                  <div className="mt-auto border-l-2 border-red pl-4">
                    <p className="mb-1 text-xs font-semibold font-mono tracking-[0.15em] text-red-soft uppercase">Cuánto basta</p>
                    <p className="text-sm text-bone">{spec.enough}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </GuideBlock>

          <GuideBlock id="perfiles" eyebrow="Lo recomendado para ti" title="Según tu perfil">
            <Reveal amount={0.2}>
              <ProfileTabs profiles={guide.profiles} />
            </Reveal>
          </GuideBlock>

          <GuideBlock id="modelos" eyebrow="Marcas y precios en Chile" title="Modelos recomendados">
            <Reveal amount={0.1}>
              <RecommendedModels models={guide.models} pricesUpdatedAt={guide.pricesUpdatedAt} icon={guide.icon} />
            </Reveal>
          </GuideBlock>

          <GuideBlock id="errores" eyebrow="Para no arrepentirte" title="Errores comunes">
            <Reveal amount={0.2}>
              <Accordion
                items={guide.mistakes.map((mistake, index) => ({
                  id: `error-${index}`,
                  title: mistake.title,
                  content: <p>{mistake.body}</p>,
                }))}
              />
            </Reveal>
          </GuideBlock>

          <GuideBlock id="mitos" eyebrow="Lo que se dice vs. la realidad" title="Mitos">
            <Reveal amount={0.2}>
              <Accordion
                items={guide.myths.map((myth, index) => ({
                  id: `mito-${index}`,
                  title: (
                    <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="text-xs font-semibold font-mono tracking-[0.15em] text-red-soft uppercase">Mito</span>
                      {myth.title}
                    </span>
                  ),
                  content: (
                    <p>
                      <span className="mr-2 text-xs font-semibold tracking-[0.2em] text-bone uppercase">Realidad</span>
                      {myth.body}
                    </p>
                  ),
                }))}
              />
            </Reveal>
          </GuideBlock>

          <GuideBlock id="fuentes" eyebrow="Para profundizar" title="Fuentes">
            <Reveal amount={0.2}>
              <ul className="flex flex-col gap-3">
                {sources.map((source) => (
                  <li key={source.url + source.label}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 rounded-card border border-bone/10 glass px-5 py-4 transition-[border-color] duration-300 hover:border-red/40"
                    >
                      <span className="min-w-0">
                        <span className="block text-bone">{source.label}</span>
                        <span className="block truncate font-mono text-xs text-bone/50">{new URL(source.url).hostname}</span>
                      </span>
                      <span aria-hidden="true" className="text-red-soft transition-transform duration-300 group-hover:translate-x-1">
                        ↗
                      </span>
                      <span className="sr-only">(se abre en una pestaña nueva)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </GuideBlock>

          <nav aria-label="Otras guías" className="border-t border-bone/10 pt-10">
            <p className="mb-5 text-xs font-semibold font-mono tracking-[0.2em] text-bone/60 uppercase">Otras guías</p>
            <ul className="flex flex-wrap gap-3">
              {otherGuides.map((other) => (
                <li key={other.slug}>
                  <Link
                    to={`/guias/${other.slug}`}
                    className="block rounded-full border border-bone/15 px-5 py-2 text-sm font-semibold text-bone/70 transition-[border-color,color,box-shadow] duration-300 hover:border-red hover:text-bone hover:shadow-[0_0_16px_-4px_rgba(179,38,30,0.7)]"
                  >
                    {other.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </>
  )
}

type GuideBlockProps = {
  id: string
  eyebrow: string
  title: string
  children: ReactNode
}

function GuideBlock({ id, eyebrow, title, children }: GuideBlockProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 lg:scroll-mt-8">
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

/** Guide sources plus the spec sheets of its models, without duplicates */
function guideSources(guide: Guide): GuideSource[] {
  const specSheets = guide.models.flatMap((model) => (model.specsSource ? [model.specsSource] : []))
  const seen = new Set<string>()
  return [...guide.sources, ...specSheets].filter((source) => {
    if (seen.has(source.url)) return false
    seen.add(source.url)
    return true
  })
}
