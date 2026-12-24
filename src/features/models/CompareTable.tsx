import { Link } from 'react-router'
import type { ModelEntry } from '../../data/models'
import { formatClp } from '../../lib/formatClp'
import { betterHint, bestIndexes, cheapestIndexes, presentKeys } from '../../lib/specValue'
import { GUIDE_PROFILE_LABELS, MODEL_SPEC_GROUPS, MODEL_SPEC_LABELS, MODEL_TIER_LABELS } from '../../types/guide'

type CompareTableProps = {
  entries: ModelEntry[]
}

type Row = {
  label: string
  values: (string | undefined)[]
  /** Indexes of the best cells */
  best: number[]
  hint?: string | null
}

type Group = {
  label: string
  rows: Row[]
}

const MISSING = '—'

/** Models from different guides aren't comparable cell by cell */
function isMixed(entries: ModelEntry[]): boolean {
  return new Set(entries.map((entry) => entry.guide.slug)).size > 1
}

function buildGroups(entries: ModelEntry[], mixed: boolean): Group[] {
  const models = entries.map((entry) => entry.model)
  const best = (indexes: number[]) => (mixed ? [] : indexes)
  const general: Group = {
    label: 'General',
    rows: [
      { label: 'Tipo', values: entries.map((entry) => entry.guide.name), best: [] },
      { label: 'Gama', values: models.map((model) => MODEL_TIER_LABELS[model.tier]), best: [] },
      {
        label: 'Precio referencial',
        values: models.map(({ priceRangeCLP: [min, max] }) => `${formatClp(min)} – ${formatClp(max)}`),
        best: best(cheapestIndexes(models.map((model) => model.priceRangeCLP))),
        hint: 'Menos es mejor',
      },
      {
        label: 'Ideal para',
        values: models.map((model) => model.bestFor.map((id) => GUIDE_PROFILE_LABELS[id]).join(', ')),
        best: [],
      },
    ],
  }

  const specs = models.map((model) => model.specs)
  const specGroups = MODEL_SPEC_GROUPS.map((group) => ({
    label: group.label,
    rows: presentKeys(group.keys, specs).map((key) => {
      const values = specs.map((spec) => spec[key])
      return { label: MODEL_SPEC_LABELS[key], values, best: best(bestIndexes(key, values)), hint: betterHint(key) }
    }),
  })).filter((group) => group.rows.length > 0)

  return [general, ...specGroups]
}

/** Side-by-side specs; best cell per comparable row is highlighted */
export function CompareTable({ entries }: CompareTableProps) {
  const mixed = isMixed(entries)
  const groups = buildGroups(entries, mixed)
  const names = entries.map(({ model }) => `${model.brand} ${model.model}`)

  return (
    <>
      {mixed && (
        <p className="mb-4 rounded-card border border-red/40 bg-red/10 p-4 text-sm text-bone/85">
          Son equipos de distinto tipo, compáralos solo como referencia
        </p>
      )}
      {/* Desktop: table */}
      <div className="hidden overflow-x-auto rounded-card border border-bone/10 glass md:block">
        <table className="w-full table-fixed border-collapse text-sm">
          <caption className="sr-only">Comparación de especificaciones</caption>
          <colgroup>
            <col className="w-48" />
            {entries.map(({ model }) => (
              <col key={model.id} />
            ))}
          </colgroup>
          <thead>
            <tr className="border-b border-bone/10">
              <td />
              {entries.map(({ model }) => (
                <th key={model.id} scope="col" className="p-4 text-left align-bottom">
                  <span className="block text-xs font-mono tracking-[0.15em] text-red-soft uppercase">{model.brand}</span>
                  <Link
                    to={`/modelos/${model.id}`}
                    className="block font-semibold text-bone transition-colors duration-300 hover:text-red-soft"
                  >
                    {model.model}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          {groups.map((group) => (
            <tbody key={group.label}>
              <tr>
                <th
                  scope="colgroup"
                  colSpan={entries.length + 1}
                  className="bg-charcoal-600/60 px-4 pt-5 pb-2 text-left text-xs font-semibold font-mono tracking-[0.2em] text-red-soft uppercase"
                >
                  {group.label}
                </th>
              </tr>
              {group.rows.map((row) => (
                <tr key={row.label} className="border-t border-bone/10">
                  <th scope="row" className="p-4 text-left align-top font-normal text-bone/60">
                    {row.label}
                    {row.hint && row.best.length > 0 && (
                      <span className="mt-0.5 block text-xs text-bone/35">{row.hint}</span>
                    )}
                  </th>
                  {row.values.map((value, index) => (
                    <Cell key={entries[index].model.id} value={value} best={row.best.includes(index)} />
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>

      {/* Mobile: one card per row */}
      <div className="flex flex-col gap-8 md:hidden">
        {groups.map((group) => (
          <section key={group.label} aria-label={group.label}>
            <h3 className="mb-3 text-xs font-semibold font-mono tracking-[0.2em] text-red-soft uppercase">{group.label}</h3>
            <div className="flex flex-col gap-3">
              {group.rows.map((row) => (
                <div key={row.label} className="rounded-card border border-bone/10 glass p-4">
                  <p className="mb-2 text-sm text-bone/60">
                    {row.label}
                    {row.hint && row.best.length > 0 && <span className="ml-2 text-xs text-bone/35">({row.hint.toLowerCase()})</span>}
                  </p>
                  <dl className="flex flex-col gap-2">
                    {row.values.map((value, index) => {
                      const best = row.best.includes(index)
                      return (
                        <div
                          key={entries[index].model.id}
                          className={`rounded-lg border px-3 py-2 ${best ? 'border-red/60 bg-red/10' : 'border-bone/10'}`}
                        >
                          <dt className="text-xs text-bone/50">{names[index]}</dt>
                          <dd className={`text-sm ${value ? 'text-bone' : 'text-bone/35'}`}>
                            {value ?? MISSING}
                            {best && <BestBadge />}
                          </dd>
                        </div>
                      )
                    })}
                  </dl>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  )
}

type CellProps = {
  value: string | undefined
  best: boolean
}

function Cell({ value, best }: CellProps) {
  return (
    <td
      className={`p-4 align-top transition-colors duration-300 ${
        best ? 'bg-red/10 text-bone shadow-[inset_2px_0_0_0_var(--color-red)]' : value ? 'text-bone/85' : 'text-bone/35'
      }`}
    >
      {value ?? <span aria-label="Sin dato">{MISSING}</span>}
      {best && <BestBadge />}
    </td>
  )
}

function BestBadge() {
  return (
    <span className="ml-2 inline-block rounded-full bg-red px-2 py-0.5 align-middle text-[0.65rem] font-semibold font-mono tracking-[0.1em] text-bone uppercase">
      Mejor
    </span>
  )
}
