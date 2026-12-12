import { FallbackImage } from '../../components/ui/FallbackImage'
import { comparisonPhotoSrc } from '../../data/comparisons'
import { placeholderImage } from '../../lib/placeholderImage'
import type { ComparisonOption } from '../../types/comparison'

type ComparisonPhotoProps = {
  option: ComparisonOption
  className?: string
}

/** Real photo of the device kind with its credit; falls back to an illustration. */
export function ComparisonPhoto({ option, className }: ComparisonPhotoProps) {
  const { credit } = option

  return (
    <figure className={className}>
      <div className="aspect-[4/3] overflow-hidden rounded-xl border border-bone/10 bg-charcoal-700/60">
        <FallbackImage
          src={comparisonPhotoSrc(option)}
          fallbackSrc={placeholderImage(option.icon)}
          alt={option.name}
          loading="lazy"
          className="size-full object-cover"
        />
      </div>
      {credit && (
        <figcaption className="mt-2 text-[11px] leading-snug text-bone/50">
          Foto:{' '}
          <a
            href={credit.url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-bone/30 underline-offset-2 transition-colors hover:text-bone"
          >
            {credit.author}
          </a>{' '}
          · {credit.source}
        </figcaption>
      )}
    </figure>
  )
}
