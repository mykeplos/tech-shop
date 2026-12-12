import { COMPARISON_CRITERIA, type ComparisonCriterion } from '../../types/comparison'

type ScoreMeterProps = {
  scores: Record<ComparisonCriterion, number>
  highlight?: boolean
}

const STEPS = [1, 2, 3, 4, 5]

export function ScoreMeter({ scores, highlight = false }: ScoreMeterProps) {
  return (
    <dl className="grid gap-2">
      {COMPARISON_CRITERIA.map(({ id, label }) => (
        <div key={id} className="flex items-center justify-between gap-3">
          <dt className="text-xs text-bone/60">{label}</dt>
          <dd className="flex gap-1">
            <span className="sr-only">
              {scores[id]} de {STEPS.length}
            </span>
            {STEPS.map((step) => (
              <span
                key={step}
                aria-hidden="true"
                className={`h-1.5 w-3.5 rounded-full ${
                  step <= scores[id] ? (highlight ? 'bg-red-soft' : 'bg-bone/70') : 'bg-bone/15'
                }`}
              />
            ))}
          </dd>
        </div>
      ))}
    </dl>
  )
}
