import { Link } from 'react-router'
import { comparisonTitle } from '../../data/comparisons'
import { COMPARISON_USE_LABELS, type Comparison } from '../../types/comparison'
import { CardShell } from './CardShell'

type ComparisonCardProps = {
  comparison: Comparison
}

export function ComparisonCard({ comparison }: ComparisonCardProps) {
  return (
    <CardShell
      title={
        <Link to={`/comparar/${comparison.slug}`} className="after:absolute after:inset-0 after:z-30 focus-visible:outline-none">
          {COMPARISON_USE_LABELS[comparison.use]}
        </Link>
      }
      line={comparisonTitle(comparison)}
      action="Ver comparativa"
    />
  )
}
