import { storeQuery, storesFor } from '../../data/stores'
import type { ModelEntry } from '../../data/models'

/** Section id on the model page, for "Dónde comprar" links */
export const WHERE_TO_BUY_ID = 'donde-comprar'

export function whereToBuyUrl(modelId: string): string {
  return `/modelos/${modelId}#${WHERE_TO_BUY_ID}`
}

type WhereToBuyProps = {
  entry: ModelEntry
}

/** Links to each store's search for the model; no prices or stock */
export function WhereToBuy({ entry }: WhereToBuyProps) {
  const query = storeQuery(entry.model)
  const stores = storesFor(entry.guideSlugs)

  return (
    <div>
      <ul className="flex flex-wrap gap-3">
        {stores.map((store) => (
          <li key={store.name} className="flex">
            <a
              href={store.searchUrl(query)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center gap-2 rounded-full border border-bone/15 px-5 py-2 text-sm font-semibold text-bone/80 transition-[border-color,color,box-shadow] duration-300 hover:border-red hover:text-bone hover:shadow-[0_0_16px_-4px_rgba(179,38,30,0.7)]"
            >
              Buscar en {store.name}
              <span aria-hidden="true" className="text-red-soft">
                ↗
              </span>
              <span className="sr-only">(se abre en una pestaña nueva)</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-bone/50">Te llevamos a la búsqueda de cada tienda; precio y stock dependen de ellas.</p>
    </div>
  )
}
