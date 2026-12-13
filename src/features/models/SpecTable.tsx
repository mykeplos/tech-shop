import { MODEL_SPEC_GROUPS, MODEL_SPEC_LABELS, type ModelSpecs } from '../../types/guide'

type SpecTableProps = {
  specs: ModelSpecs
}

/** Specs of one model, grouped; groups without data are hidden */
export function SpecTable({ specs }: SpecTableProps) {
  const groups = MODEL_SPEC_GROUPS.map((group) => ({
    label: group.label,
    keys: group.keys.filter((key) => specs[key] !== undefined),
  })).filter((group) => group.keys.length > 0)

  if (groups.length === 0) {
    return <p className="text-bone/60">Aún no tenemos specs verificadas para este modelo.</p>
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {groups.map((group) => (
        <section key={group.label} className="rounded-card border border-bone/10 glass p-5">
          <h3 className="mb-3 text-xs font-semibold font-mono tracking-[0.2em] text-red-soft uppercase">{group.label}</h3>
          <dl className="flex flex-col divide-y divide-bone/10">
            {group.keys.map((key) => (
              <div key={key} className="grid grid-cols-[8.5rem_minmax(0,1fr)] gap-3 py-2.5 text-sm">
                <dt className="text-bone/55">{MODEL_SPEC_LABELS[key]}</dt>
                <dd className="text-bone">{specs[key]}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  )
}
