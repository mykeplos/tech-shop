import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { comparisonTitle } from '../../data/comparisons'
import { findGuide } from '../../data/guides'
import type { Comparison, ComparisonOption } from '../../types/comparison'
import { ComparisonPhoto } from './ComparisonPhoto'
import { ScoreMeter } from './ScoreMeter'

type ComparisonTableProps = {
  comparison: Comparison
}

type Row = {
  label: string
  render: (option: ComparisonOption, recommended: boolean) => ReactNode
}

const ROWS: Row[] = [
  { label: 'Para quién es', render: (option) => <p className="text-bone/80">{option.forWho}</p> },
  {
    label: 'Puntaje',
    render: (option, recommended) => <ScoreMeter scores={option.scores} highlight={recommended} />,
  },
  { label: 'Pros', render: (option) => <PointList items={option.pros} kind="pro" /> },
  { label: 'Contras', render: (option) => <PointList items={option.cons} kind="con" /> },
  { label: 'Perfil ideal', render: (option) => <p className="text-bone">{option.idealProfile}</p> },
  { label: 'Guía', render: (option) => <GuideLink option={option} /> },
]

/** Table on md+, stacked cards on mobile. The recommended option is highlighted. */
export function ComparisonTable({ comparison }: ComparisonTableProps) {
  const { options, recommendedId } = comparison
  const lastRow = ROWS.length - 1

  return (
    <>
      <div className="hidden md:block">
        <table className="w-full table-fixed border-separate border-spacing-0 text-left text-sm">
          <caption className="sr-only">Comparativa: {comparisonTitle(comparison)}</caption>
          <thead>
            <tr>
              <td className="w-36 lg:w-44" />
              {options.map((option) => {
                const recommended = option.id === recommendedId
                return (
                  <th
                    key={option.id}
                    scope="col"
                    className={`p-5 align-top font-normal ${
                      recommended ? 'rounded-t-card border-x border-t border-red/50 bg-red/[0.07]' : ''
                    }`}
                  >
                    <ComparisonPhoto option={option} />
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <span className="font-display text-2xl leading-none tracking-wide text-bone uppercase lg:text-3xl">
                        {option.name}
                      </span>
                      {recommended && <RecommendedBadge />}
                    </div>
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row, rowIndex) => (
              <tr key={row.label}>
                <th
                  scope="row"
                  className="border-t border-bone/10 py-5 pr-4 align-top font-mono text-xs font-semibold tracking-[0.15em] text-bone/60 uppercase"
                >
                  {row.label}
                </th>
                {options.map((option) => {
                  const recommended = option.id === recommendedId
                  return (
                    <td
                      key={option.id}
                      className={`border-t border-t-bone/10 px-5 py-5 align-top ${
                        recommended
                          ? `border-x border-x-red/50 bg-red/[0.07] ${
                              rowIndex === lastRow ? 'rounded-b-card border-b border-b-red/50' : ''
                            }`
                          : ''
                      }`}
                    >
                      {row.render(option, recommended)}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="grid gap-6 md:hidden">
        {options.map((option) => {
          const recommended = option.id === recommendedId
          return (
            <li
              key={option.id}
              className={`rounded-card border p-5 ${
                recommended
                  ? 'border-red/60 bg-red/[0.07] shadow-[0_0_32px_-12px_rgba(179,38,30,0.6)]'
                  : 'border-bone/10 glass'
              }`}
            >
              <ComparisonPhoto option={option} />
              <div className="mt-4 mb-5 flex flex-wrap items-center gap-2">
                <h3 className="font-display text-3xl leading-none tracking-wide text-bone uppercase">{option.name}</h3>
                {recommended && <RecommendedBadge />}
              </div>
              <dl className="grid gap-5 text-sm">
                {ROWS.map((row) => (
                  <div key={row.label}>
                    <dt className="mb-2 font-mono text-xs font-semibold tracking-[0.15em] text-bone/60 uppercase">
                      {row.label}
                    </dt>
                    <dd>{row.render(option, recommended)}</dd>
                  </div>
                ))}
              </dl>
            </li>
          )
        })}
      </ul>
    </>
  )
}

function RecommendedBadge() {
  return (
    <span className="rounded-full bg-red px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.15em] text-bone uppercase shadow-[0_0_16px_-4px_rgba(179,38,30,0.8)]">
      Recomendado
    </span>
  )
}

type PointListProps = {
  items: string[]
  kind: 'pro' | 'con'
}

function PointList({ items, kind }: PointListProps) {
  return (
    <ul className="grid gap-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2 text-bone/80">
          <span aria-hidden="true" className={`font-bold ${kind === 'pro' ? 'text-red-soft' : 'text-bone/40'}`}>
            {kind === 'pro' ? '+' : '−'}
          </span>
          {item}
        </li>
      ))}
    </ul>
  )
}

type GuideLinkProps = {
  option: ComparisonOption
}

function GuideLink({ option }: GuideLinkProps) {
  const guide = findGuide(option.guideSlug)
  if (!guide) return <span className="text-bone/40">—</span>

  return (
    <Link
      to={`/guias/${guide.slug}`}
      className="group inline-flex items-center gap-2 font-semibold text-bone transition-colors hover:text-red-soft"
    >
      Guía de {guide.name.toLowerCase()}
      <svg
        viewBox="0 0 20 20"
        aria-hidden="true"
        className="size-4 fill-none stroke-red stroke-2 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1"
      >
        <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  )
}
