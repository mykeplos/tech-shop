import { Link } from 'react-router'
import { Reveal } from '../../components/ui/Reveal'
import { comparisonTitle, recommendedOption } from '../../data/comparisons'
import { findGuide } from '../../data/guides'
import type { Comparison } from '../../types/comparison'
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
        <h2 className="font-display text-4xl leading-none text-bone uppercase md:text-6xl">
          {comparisonTitle(comparison)}
        </h2>
        <p className="mt-4 max-w-2xl text-bone/70">{comparison.summary}</p>
      </header>

      <ComparisonTable comparison={comparison} />

      <Reveal amount={0.3}>
        <section
          aria-labelledby="veredicto-title"
          className="rounded-card border border-red/40 bg-red/[0.06] p-6 shadow-[0_0_48px_-16px_rgba(179,38,30,0.6)] md:p-10"
        >
          <h3 id="veredicto-title" className="font-display text-3xl leading-none text-bone uppercase md:text-5xl">
            Veredicto: {recommended?.name}
          </h3>
          <p className="mt-5 max-w-3xl text-bone/80 md:text-lg">{comparison.verdict}</p>
          {guide && (
            <Link
              to={`/guias/${guide.slug}`}
              className="mt-8 inline-flex min-h-11 items-center rounded-full bg-red px-6 py-3 text-base font-semibold text-bone shadow-[0_0_24px_-4px_rgba(179,38,30,0.6)] transition-colors duration-300 hover:bg-red-600"
            >
              Leer guía de {guide.name.toLowerCase()}
            </Link>
          )}
        </section>
      </Reveal>
    </div>
  )
}
