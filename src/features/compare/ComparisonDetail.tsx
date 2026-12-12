import { Link } from 'react-router'
import { Reveal } from '../../components/ui/Reveal'
import { comparisonTitle, recommendedOption } from '../../data/comparisons'
import { findGuide } from '../../data/guides'
import { COMPARISON_USE_LABELS, type Comparison } from '../../types/comparison'
import { ComparisonTable } from './ComparisonTable'

type ComparisonDetailProps = {
  comparison: Comparison
}

export function ComparisonDetail({ comparison }: ComparisonDetailProps) {
  const recommended = recommendedOption(comparison)
  const guide = findGuide(recommended?.guideSlug)

  return (
    <div className="flex flex-col gap-12">
      <header>
        <p className="mb-3 font-mono text-xs font-semibold tracking-[0.2em] text-red-soft uppercase">
          Para {COMPARISON_USE_LABELS[comparison.use].toLowerCase()}
        </p>
        <h2 className="font-display text-4xl leading-none text-bone uppercase md:text-6xl">
          {comparisonTitle(comparison)}
        </h2>
        <p className="mt-4 max-w-2xl text-bone/70">{comparison.summary}</p>
      </header>

      <ComparisonTable comparison={comparison} />

      <Reveal amount={0.3}>
        <section
          aria-labelledby="veredicto-title"
          className="relative overflow-hidden rounded-card border border-red/40 bg-red/[0.06] p-6 shadow-[0_0_48px_-16px_rgba(179,38,30,0.6)] md:p-10"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 -bottom-6 font-display text-[9rem] leading-none text-bone/[0.04] uppercase select-none"
          >
            Veredicto
          </span>
          <p className="mb-3 font-mono text-xs font-semibold tracking-[0.2em] text-red-soft uppercase">
            Nuestra recomendación
          </p>
          <h3 id="veredicto-title" className="font-display text-3xl leading-none text-bone uppercase md:text-5xl">
            Veredicto: {recommended?.name}
          </h3>
          <p className="mt-5 max-w-3xl text-bone/80 md:text-lg">{comparison.verdict}</p>
          {guide && (
            <Link
              to={`/guias/${guide.slug}`}
              className="mt-8 inline-block rounded-full bg-red px-6 py-3 text-sm font-semibold tracking-wide text-bone uppercase shadow-[0_0_24px_-4px_rgba(179,38,30,0.6)] transition-colors duration-300 hover:bg-red-600"
            >
              Leer guía de {guide.name.toLowerCase()}
            </Link>
          )}
        </section>
      </Reveal>
    </div>
  )
}
