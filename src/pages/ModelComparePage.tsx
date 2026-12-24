import { useEffect, useState, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { FallbackImage } from '../components/ui/FallbackImage'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeader } from '../components/ui/SectionHeader'
import { TextLink } from '../components/ui/TextLink'
import { whereToBuyUrl } from '../features/models/WhereToBuy'
import { compareUrl, findModel, MAX_COMPARE, type ModelEntry } from '../data/models'
import { ChooseSummary } from '../features/models/ChooseSummary'
import { CompareTable } from '../features/models/CompareTable'
import { ModelPicker } from '../features/models/ModelPicker'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { formatClp } from '../lib/formatClp'
import { KEEP_SCROLL_STATE } from '../lib/keepScroll'
import { placeholderImage } from '../lib/placeholderImage'
import { MODEL_TIER_LABELS } from '../types/guide'

const EASE = [0.22, 1, 0.36, 1] as const

/** Valid, unique ids from `?ids=a,b,c`, capped at MAX_COMPARE */
function parseIds(raw: string | null): ModelEntry[] {
  const ids = [...new Set((raw ?? '').split(',').map((id) => id.trim()))]
  return ids.flatMap((id) => findModel(id) ?? []).slice(0, MAX_COMPARE)
}

export function ModelComparePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const reduceMotion = useReducedMotion()
  const [copied, setCopied] = useState(false)
  const entries = parseIds(searchParams.get('ids'))
  const ids = entries.map((entry) => entry.model.id)
  const canCompare = entries.length >= 2
  useDocumentTitle(
    canCompare ? `Comparar: ${entries.map((entry) => entry.model.model).join(' vs ')}` : 'Comparar modelos',
  )

  const setIds = (next: string[]) => {
    setCopied(false)
    setSearchParams(next.length ? { ids: next.join(',') } : {}, { replace: true, state: KEEP_SCROLL_STATE })
  }

  // Rewrite duplicated, unknown or extra ids so the URL matches what is shown
  const rawIds = searchParams.get('ids')
  const cleanIds = ids.join(',')
  useEffect(() => {
    if (rawIds !== null && rawIds !== cleanIds) {
      setSearchParams(cleanIds ? { ids: cleanIds } : {}, { replace: true, state: KEEP_SCROLL_STATE })
    }
  }, [rawIds, cleanIds, setSearchParams])

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${compareUrl(ids)}`)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Inicio', href: '/' }, { label: 'Comparar modelos' }]}
        title={
          <>
            Comparar <span className="text-red-soft">modelos</span>
          </>
        }
        intro={`Elige hasta ${MAX_COMPARE} modelos recomendados y míralos lado a lado: specs verificadas, precio referencial y cuál conviene según tu uso.`}
      />

      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-6 pb-24 md:gap-24">
        <section aria-labelledby="elegidos-title">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h2 id="elegidos-title" className="font-display text-3xl leading-none text-bone uppercase md:text-5xl">
              Tus modelos <span className="font-mono text-xl text-bone/40 md:text-2xl">{entries.length}/{MAX_COMPARE}</span>
            </h2>
            {entries.length > 0 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={copyLink}
                  className="min-h-11 px-2 text-sm font-semibold text-bone/80 transition-colors duration-300 hover:text-bone"
                >
                  {copied ? '✓ Enlace copiado' : 'Copiar enlace'}
                </button>
                <button
                  type="button"
                  onClick={() => setIds([])}
                  className="min-h-11 px-2 text-sm font-semibold text-bone/60 transition-colors duration-300 hover:text-bone"
                >
                  Limpiar
                </button>
              </div>
            )}
          </div>

          <ul className="grid gap-4 sm:grid-cols-3">
            <AnimatePresence initial={false} mode="popLayout">
              {entries.map((entry) => (
                <motion.li
                  key={entry.model.id}
                  layout={!reduceMotion}
                  initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.95 }}
                  animate={{ opacity: 1, scale: 1, transition: { duration: 0.35, ease: EASE } }}
                  exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.95, transition: { duration: 0.2, ease: EASE } }}
                >
                  <SelectedCard entry={entry} onRemove={() => setIds(ids.filter((id) => id !== entry.model.id))} />
                </motion.li>
              ))}
              {Array.from({ length: MAX_COMPARE - entries.length }, (_, index) => (
                <motion.li
                  key={`empty-${entries.length + index}`}
                  layout={!reduceMotion}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="hidden min-h-40 place-items-center rounded-card border border-dashed border-bone/15 p-6 text-center text-sm text-bone/40 sm:grid"
                >
                  {index === 0 ? 'Agrega un modelo abajo' : 'Espacio libre'}
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </section>

        {entries.length < MAX_COMPARE && (
          <ComparePageBlock id="agregar" title="Agregar modelos">
            <ModelPicker
              selectedIds={ids}
              initialType={entries[0]?.guide.slug ?? null}
              onAdd={(id) => setIds([...ids, id])}
            />
          </ComparePageBlock>
        )}

        {canCompare ? (
          <>
            <ComparePageBlock id="comparacion" title="Comparación">
              <CompareTable entries={entries} />
              <p className="mt-4 text-sm text-bone/50">
                Resaltamos la mejor celda solo cuando el dato es comparable (más RAM, más batería, menos peso, menor precio).
                “—” significa que no pudimos verificar ese dato.
              </p>
            </ComparePageBlock>

            <ComparePageBlock id="cual-elegir" title="Cuál elegir">
              <ChooseSummary entries={entries} />
            </ComparePageBlock>
          </>
        ) : (
          <p className="rounded-card border border-bone/10 glass p-6 text-bone/70">
            Elige al menos 2 modelos para ver la comparación. También puedes partir desde una guía con el botón “Comparar”.
          </p>
        )}
      </div>
    </>
  )
}

type SelectedCardProps = {
  entry: ModelEntry
  onRemove: () => void
}

function SelectedCard({ entry, onRemove }: SelectedCardProps) {
  const { model, guide } = entry
  return (
    <article className="relative flex h-full gap-4 rounded-card border border-bone/10 glass p-3 sm:flex-col sm:p-0">
      <div className="size-24 shrink-0 overflow-hidden rounded-lg bg-charcoal-600 sm:aspect-[4/3] sm:size-auto sm:rounded-none sm:rounded-t-card">
        <FallbackImage
          src={model.image}
          fallbackSrc={placeholderImage(guide.icon)}
          alt={`${model.brand} ${model.model}`}
          className="size-full object-cover"
          fallbackClassName="size-full object-contain p-4 opacity-80 sm:p-10"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1 pr-12 sm:p-4 sm:pt-0 sm:pr-4">
        <p className="text-xs font-mono tracking-[0.15em] text-bone/50 uppercase">
          {guide.name} · {MODEL_TIER_LABELS[model.tier]}
        </p>
        <Link
          to={`/modelos/${model.id}`}
          className="font-semibold leading-tight text-bone transition-colors duration-300 hover:text-red-soft"
        >
          {model.brand} {model.model}
        </Link>
        <p className="font-mono text-sm text-bone/70">
          {formatClp(model.priceRangeCLP[0])} – {formatClp(model.priceRangeCLP[1])}
        </p>
        <TextLink href={whereToBuyUrl(model.id)} className="self-start text-sm">
          Dónde comprar
        </TextLink>
      </div>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Quitar ${model.model}`}
        className="absolute top-2 right-2 grid size-11 place-items-center rounded-full border border-bone/20 bg-charcoal/80 text-bone/70 backdrop-blur-sm transition-[background-color,color,border-color] duration-300 hover:border-red hover:bg-red hover:text-bone"
      >
        ×
      </button>
    </article>
  )
}

type ComparePageBlockProps = {
  id: string
  title: string
  children: ReactNode
}

function ComparePageBlock({ id, title, children }: ComparePageBlockProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20">
      <SectionHeader id={`${id}-title`} title={title} size="md" />
      {children}
    </section>
  )
}
